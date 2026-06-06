/**
 * DOBERTO-FLIX — auto-push-new-movies
 * Supabase Edge Function (Deno)
 *
 * Deplwaman:
 *   supabase functions deploy auto-push-new-movies
 *

 *   Chak jou 10h UTC  →  cron: "0 10 * * *"
 *
 * Responsabilite:
 *   1. Chèche top 20 nouvo fim/seri TMDB jounen an (now_playing + on_the_air)
 *   2. Konpare ak dènye ID yo nan `push_log` (evite double notif)
 *   3. Voye yon push pou chak nouvo tit (max 3 pa jou)
 *   4. Sove ID yo nan `push_log`
 *
 * Tabèl Supabase obligatwa:
 *   CREATE TABLE IF NOT EXISTS push_log (
 *     id          bigserial PRIMARY KEY,
 *     movie_id    text NOT NULL,
 *     pushed_at   timestamptz DEFAULT now(),
 *     UNIQUE(movie_id)
 *   );
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';

// ── ENV VARS (Supabase Dashboard → Settings → Edge Functions → Secrets) ──
const SUPABASE_URL     = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_KEY     = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const VAPID_PUBLIC_KEY = Deno.env.get('VAPID_PUBLIC_KEY')!;
const VAPID_PRIVATE_KEY= Deno.env.get('VAPID_PRIVATE_KEY')!;
const VAPID_EMAIL      = Deno.env.get('VAPID_EMAIL') || 'mailto:admin@doberto-flix.com';
const TMDB_PROXY       = Deno.env.get('TMDB_PROXY_URL') || 'https://sviymzflfhyvqlyxkabq.supabase.co/functions/v1/tmdb-proxy';
const SITE_URL         = Deno.env.get('SITE_URL') || 'https://doberto-flix.com';

const MAX_PUSH_PER_RUN = 3; // Pa inonde abònen yo

webpush.setVapidDetails(VAPID_EMAIL, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ── Chèche nouvo fim/seri nan TMDB ──
async function fetchNewTitles(): Promise<Array<{id: string; type: 'movie'|'tv'; title: string; poster: string; overview: string; date: string}>> {
  const endpoints = [
    { url: '/movie/now_playing?language=fr-FR&page=1', type: 'movie' as const },
    { url: '/tv/on_the_air?language=fr-FR&page=1',     type: 'tv'    as const },
  ];

  const titles: Array<{id: string; type: 'movie'|'tv'; title: string; poster: string; overview: string; date: string}> = [];

  for (const ep of endpoints) {
    try {
      const res  = await fetch(`${TMDB_PROXY}?endpoint=${encodeURIComponent(ep.url.split('?')[0])}&language=fr-FR`);
      if (!res.ok) continue;
      const data = await res.json();
      (data.results || []).slice(0, 10).forEach((m: Record<string, unknown>) => {
        const title = (m.title || m.name || '') as string;
        if (!m.id || !title) return;
        titles.push({
          id      : String(m.id),
          type    : ep.type,
          title,
          poster  : (m.poster_path as string) || '',
          overview: ((m.overview as string) || '').slice(0, 120),
          date    : ((m.release_date || m.first_air_date) as string || '').slice(0, 10),
        });
      });
    } catch (_) { /* kontinye */ }
  }
  return titles;
}

// ── Filtre tit ki deja notifye ──
async function filterAlreadyPushed(titles: Array<{id: string; type: string; title: string; poster: string; overview: string; date: string}>) {
  const ids = titles.map(t => t.id);
  const { data } = await supabase
    .from('push_log')
    .select('movie_id')
    .in('movie_id', ids);

  const pushed = new Set((data || []).map((r: {movie_id: string}) => r.movie_id));
  return titles.filter(t => !pushed.has(t.id));
}

// ── Mak tit kòm notifye ──
async function markAsPushed(ids: string[]) {
  await supabase.from('push_log').upsert(
    ids.map(movie_id => ({ movie_id })),
    { onConflict: 'movie_id', ignoreDuplicates: true }
  );
}

// ── Chèche tout subscription aktif ──
async function getSubscriptions(): Promise<Array<{endpoint: string; p256dh: string; auth: string}>> {
  const { data } = await supabase
    .from('push_subscriptions')
    .select('endpoint, p256dh, auth')
    .limit(5000);
  return (data || []) as Array<{endpoint: string; p256dh: string; auth: string}>;
}

// ── Voye yon push ak retrait otomatik si subscription expirye ──
async function sendOnePush(sub: {endpoint: string; p256dh: string; auth: string}, payload: string) {
  try {
    await webpush.sendNotification(
      { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
      payload,
      { TTL: 86400 } // 24h TTL
    );
    return 'ok';
  } catch (err: unknown) {
    const status = (err as {statusCode?: number}).statusCode;
    if (status === 410 || status === 404) {
      // Subscription ekspire — retire l nan DB
      await supabase.from('push_subscriptions').delete().eq('endpoint', sub.endpoint);
      return 'expired';
    }
    return 'error';
  }
}

// ── HANDLER PRENSIPAL ──
Deno.serve(async (req) => {
  // Sijere yon sekrè pou evite apèl enstabil (opsyonèl)
  const authHeader = req.headers.get('Authorization');
  const cronSecret = Deno.env.get('CRON_SECRET');
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  try {
    // 1. Nouvo tit
    const allTitles  = await fetchNewTitles();
    if (allTitles.length === 0) {
      return new Response(JSON.stringify({ pushed: 0, reason: 'no TMDB results' }), { status: 200 });
    }

    // 2. Filtre doublons
    const newTitles = (await filterAlreadyPushed(allTitles)).slice(0, MAX_PUSH_PER_RUN);
    if (newTitles.length === 0) {
      return new Response(JSON.stringify({ pushed: 0, reason: 'all already pushed' }), { status: 200 });
    }

    // 3. Subscriptions
    const subs = await getSubscriptions();
    if (subs.length === 0) {
      return new Response(JSON.stringify({ pushed: 0, reason: 'no subscribers' }), { status: 200 });
    }

    // 4. Push chak nouvo tit
    let totalOk = 0;
    const pushedIds: string[] = [];

    for (const title of newTitles) {
      const imageUrl = title.poster
        ? `https://image.tmdb.org/t/p/w500${title.poster}`
        : `${SITE_URL}/og-image.jpg`;

      const label    = title.type === 'tv' ? '📺 Nouvelle série' : '🎬 Nouveau film';
      const deepLink = `${SITE_URL}/?movie=${title.id}&type=${title.type}`;

      const payload  = JSON.stringify({
        title: `${label} — ${title.title}`,
        body : title.overview || `Maintenant disponible sur DOBERTO-FLIX !`,
        icon : imageUrl,
        image: imageUrl,
        tag  : `new-title-${title.id}`,
        url  : deepLink,
      });

      // Voye a tout abònen (batch paralèl pa 100)
      let ok = 0;
      for (let i = 0; i < subs.length; i += 100) {
        const batch   = subs.slice(i, i + 100);
        const results = await Promise.allSettled(batch.map(s => sendOnePush(s, payload)));
        ok += results.filter(r => r.status === 'fulfilled' && r.value === 'ok').length;
      }

      pushedIds.push(title.id);
      totalOk += ok;
      console.log(`Push "${title.title}": ${ok}/${subs.length} livré`);
    }

    // 5. Mak kòm notifye
    await markAsPushed(pushedIds);

    return new Response(JSON.stringify({
      pushed : pushedIds.length,
      titles : newTitles.map(t => t.title),
      subs   : subs.length,
      sent   : totalOk,
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });

  } catch (err) {
    console.error('auto-push-new-movies error:', err);
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
});
