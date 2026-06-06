/**
 * DOBERTO-FLIX — push-continue-watching
 * Supabase Edge Function (Deno)
 *
 * Deplwaman:
 *   supabase functions deploy push-continue-watching
 *
 * Cron (chak 6h):

 *
 * Responsabilite:
 *   Chèche itilizatè ki:
 *     - Gade yon fim ant 10% ak 85% (pa fini)
 *     - Pa touche l depi plis ke 20h (men mwens ke 7 jou)
 *     - Pa te deja resevwa yon rapèl pou menm fim sa a
 *   Voye yon notif "Kontinye ap gade…" ak deep link dirèk
 *
 * Tabèl Supabase obligatwa:
 *   watch_history (user_email, movie_id, movie_type, movie_title,
 *                  poster_path, watch_percent, watched_at)
 *
 *   push_subscriptions (endpoint, p256dh, auth, user_email?)
 *
 *   continue_push_log (
 *     id          bigserial PRIMARY KEY,
 *     user_email  text NOT NULL,
 *     movie_id    text NOT NULL,
 *     pushed_at   timestamptz DEFAULT now(),
 *     UNIQUE(user_email, movie_id)
 *   );
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';

const SUPABASE_URL      = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_KEY      = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const VAPID_PUBLIC_KEY  = Deno.env.get('VAPID_PUBLIC_KEY')!;
const VAPID_PRIVATE_KEY = Deno.env.get('VAPID_PRIVATE_KEY')!;
const VAPID_EMAIL       = Deno.env.get('VAPID_EMAIL') || 'mailto:admin@doberto-flix.com';
const SITE_URL          = Deno.env.get('SITE_URL') || 'https://doberto-flix.com';

webpush.setVapidDetails(VAPID_EMAIL, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ── Paramèt ──
const MIN_PERCENT    = 10;   // Pa kòmanse notif anvan 10%
const MAX_PERCENT    = 85;   // Si >85% — konsidere fini
const MIN_HOURS_AGO  = 20;   // Pa rapèl si gade depi mwens ke 20h
const MAX_DAYS_AGO   = 7;    // Pa rapèl si abandone plis ke 7 jou
const MAX_NOTIF_RUN  = 200;  // Limit notif pa ekzekisyon

type WatchRow = {
  user_email  : string;
  movie_id    : string;
  movie_type  : string;
  movie_title : string;
  poster_path : string;
  watch_percent: number;
  watched_at  : string;
};

type SubRow = {
  endpoint   : string;
  p256dh     : string;
  auth       : string;
  user_email : string | null;
};

// ── Chèche gade inkonplè ki elijah pou notif ──
async function fetchIncompleteWatches(): Promise<WatchRow[]> {
  const minAgo = new Date(Date.now() - MIN_HOURS_AGO * 3600_000).toISOString();
  const maxAgo = new Date(Date.now() - MAX_DAYS_AGO  * 86400_000).toISOString();

  const { data, error } = await supabase
    .from('watch_history')
    .select('user_email, movie_id, movie_type, movie_title, poster_path, watch_percent, watched_at')
    .gte('watch_percent', MIN_PERCENT)
    .lte('watch_percent', MAX_PERCENT)
    .lte('watched_at', minAgo)    // min 20h depi
    .gte('watched_at', maxAgo)    // max 7 jou depi
    .order('watched_at', { ascending: false })
    .limit(MAX_NOTIF_RUN);

  if (error) throw new Error('watch_history query: ' + error.message);
  return (data || []) as WatchRow[];
}

// ── Filtre tit/itilizatè ki deja notifye ──
async function filterAlreadyNotified(rows: WatchRow[]): Promise<WatchRow[]> {
  if (rows.length === 0) return [];
  const keys = rows.map(r => `${r.user_email}__${r.movie_id}`);

  const { data } = await supabase
    .from('continue_push_log')
    .select('user_email, movie_id')
    .limit(5000);

  const done = new Set(((data || []) as {user_email: string; movie_id: string}[]).map(r => `${r.user_email}__${r.movie_id}`));
  return rows.filter(r => !done.has(`${r.user_email}__${r.movie_id}`));
}

// ── Jwenn subscription(s) yon itilizatè ──
async function getSubsForUser(email: string): Promise<SubRow[]> {
  const { data } = await supabase
    .from('push_subscriptions')
    .select('endpoint, p256dh, auth, user_email')
    .eq('user_email', email)
    .limit(5);
  return (data || []) as SubRow[];
}

// ── Sove notif nan log ──
async function markNotified(email: string, movieId: string) {
  await supabase.from('continue_push_log').upsert(
    { user_email: email, movie_id: movieId },
    { onConflict: 'user_email, movie_id', ignoreDuplicates: true }
  );
}

// ── Voye push ──
async function sendPush(sub: SubRow, payload: string): Promise<'ok'|'expired'|'error'> {
  try {
    await webpush.sendNotification(
      { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
      payload,
      { TTL: 43200 } // 12h TTL pou notif "kontinye"
    );
    return 'ok';
  } catch (err: unknown) {
    const status = (err as {statusCode?: number}).statusCode;
    if (status === 410 || status === 404) {
      await supabase.from('push_subscriptions').delete().eq('endpoint', sub.endpoint);
      return 'expired';
    }
    return 'error';
  }
}

// ── Mesaj motivan entèlijan selon % gade ──
function buildBody(title: string, pct: number): string {
  if (pct < 25) return `Ou te kòmanse "${title}" — pa rate sa ki vin apre !`;
  if (pct < 50) return `Ou rive nan mitan "${title}" — kontinye !`;
  if (pct < 75) return `"${title}" ap tann ou — ou prèske fini !`;
  return `Ou te kase "${title}" jis anvan fen an — retounen !`;
}

// ── HANDLER PRENSIPAL ──
Deno.serve(async (req) => {
  const cronSecret = Deno.env.get('CRON_SECRET');
  const auth       = req.headers.get('Authorization');
  if (cronSecret && auth !== `Bearer ${cronSecret}`) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  try {
    // 1. Gade inkonplè
    const allRows     = await fetchIncompleteWatches();
    if (allRows.length === 0) {
      return new Response(JSON.stringify({ sent: 0, reason: 'no incomplete watches' }), { status: 200 });
    }

    // 2. Filtre deja notifye
    const toNotify = await filterAlreadyNotified(allRows);
    if (toNotify.length === 0) {
      return new Response(JSON.stringify({ sent: 0, reason: 'all already notified' }), { status: 200 });
    }

    let sent = 0;
    let skipped = 0;

    for (const row of toNotify) {
      // 3. Jwenn subscription(s) itilizatè a
      const subs = await getSubsForUser(row.user_email);
      if (subs.length === 0) { skipped++; continue; }

      const pct      = Math.round(row.watch_percent);
      const imageUrl = row.poster_path
        ? `https://image.tmdb.org/t/p/w500${row.poster_path}`
        : `${SITE_URL}/og-image.jpg`;
      const deepLink = `${SITE_URL}/?movie=${row.movie_id}&type=${row.movie_type || 'movie'}`;

      const payload = JSON.stringify({
        title  : `⏯ Kontinye ap gade — ${row.movie_title}`,
        body   : buildBody(row.movie_title, pct),
        icon   : imageUrl,
        image  : imageUrl,
        tag    : `continue-${row.movie_id}`,
        url    : deepLink,
        // Pèmèt notif ranplase notif "same tag" ki gentan la
        renotify: false,
      });

      // 4. Voye a tout aparèy itilizatè a
      let ok = false;
      for (const sub of subs) {
        const result = await sendPush(sub, payload);
        if (result === 'ok') ok = true;
      }

      // 5. Sove nan log
      if (ok) {
        await markNotified(row.user_email, row.movie_id);
        sent++;
        console.log(`Continue-push: "${row.movie_title}" → ${row.user_email} (${pct}%)`);
      }
    }

    return new Response(JSON.stringify({
      checked: allRows.length,
      eligible: toNotify.length,
      sent,
      skipped_no_sub: skipped,
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });

  } catch (err) {
    console.error('push-continue-watching error:', err);
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
});
