    // ════════════════════════════════════════════════════════════════
    //  DOBERTO-FLIX — Main Application Script
    //  Developed & maintained by Andy Mrlit
    //  Creator of Handyflix
    //  © 2026 Andy Mrlit — All rights reserved
    // ════════════════════════════════════════════════════════════════

    // ─── KONFIG API ───
    // API #1: Homepage (MovieBox v3) — sèlman /v3/mainpage ak "Popular Movie".
    // API #2 (stream-proxy): search, info, sources, streams + subtitles.
    const API_BASE          = 'https://apkapi.freehandyflix.online';
    const API_HOME_URL      = API_BASE + '/v3/mainpage';
    const STREAM_API_BASE   = 'https://api.apkapi.freehandyflix.online';
    const STREAM_API_KEY    = 'andyshizzy6916';
    const IMG_BASE          = 'https://image.tmdb.org/t/p';
    let   DEMO_MODE         = false; // Otomatikman pase true si API a echwe

    // ─── GENRE MAP ───
    const GENRE_MAP = {
      28:'Action', 12:'Aventure', 16:'Animation', 35:'Comédie',
      80:'Crime', 99:'Documentaire', 18:'Drame', 10751:'Famille',
      14:'Fantasy', 36:'Histoire', 27:'Horreur', 10402:'Musique',
      9648:'Mystère', 10749:'Romance', 878:'Sci-Fi', 10770:'Téléfilm',
      53:'Thriller', 10752:'Guerre', 37:'Western'
    };

    function genreNames(ids) {
      return (ids||[]).slice(0,2).map(id => GENRE_MAP[id]||'').filter(Boolean).join(' · ');
    }

    // ─── SVG ICONS (ranplase emoji pou yon rann pi pro) ───
    const ICONS = {
      film: (s=36) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity:.35"><path d="M3 7h18v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7z"/><path d="M3 7l1.5-4h3L6 7M9.5 7l1.5-4h3L12.5 7M16 7l1.5-4h3L19 7"/></svg>`,
      tv: (s=18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M8 21h8M12 18.5V21"/></svg>`,
      drama: (s=18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 10c.5 1 1.5 1 2 0M13 10c.5 1 1.5 1 2 0"/><path d="M4 7c1.5-2 4-3 6-2 1-2 4-2 5 0 2-.5 4 .5 4.5 2.5.5 2-.5 4-2.5 4.5.5 2-1 4-3 4-1-1-3-1-4 0-2 0-3.5-2-3-4-2-.5-3-2.5-2.5-4.5C3.5 6.5 3.8 7 4 7z"/></svg>`,
      fire: (s=14) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
      mute: (s=14) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`,
      unmute: (s=14) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12"/></svg>`,
      play: (s=14) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4.5v15l13-7.5-13-7.5z"/></svg>`,
      star: (s=14) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 16.9 5.9 20.4l1.5-6.8L2.2 9l6.9-.7L12 2z"/></svg>`,
      calendar: (s=12) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
      clock: (s=12) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
      quality: (s=12) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5"/></svg>`,
      clapper: (s=14) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 6.2 3 11l-.9-3.5L19 2.7a1 1 0 0 1 1.2.7l.9 3.5Z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8Z"/><path d="m7.5 7 3 3M12.5 5.5l3 3"/></svg>`
    };
    function iconFallback(size=36){
      return `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.28)">${ICONS.film(size)}</div>`;
    }

    // ── Konstwi liy badj hero a: TYPE · ★ rating · HD/4K · ane, tankou HandyFlix ──
    function buildHeroBadgeRow({ isSeries=false, rating=null, year=null, quality='HD', ratingSource=null } = {}) {
      const parts = [];
      parts.push(`<span class="hero-badge-pill">${isSeries ? 'SÉRIE' : 'FILM'}</span>`);
      if (rating && rating !== '—') {
        const rtTag = ratingSource === 'rt' ? '<span style="font-size:9px;font-weight:800;opacity:0.75;margin-right:3px;">RT</span>' : '';
        parts.push(`<span class="hero-badge-pill rating">${rtTag}${ratingSource === 'rt' ? '' : ICONS.star(12)} ${rating}</span>`);
      }
      parts.push(`<span class="hero-badge-pill quality">${quality}</span>`);
      if (year && year !== '—') {
        parts.push(`<span class="hero-badge-dot">•</span><span class="hero-badge-pill" style="background:transparent;border:none;padding:0">${year}</span>`);
      }
      return parts.join('');
    }
    function heroQualityFromItem(item) {
      const year = parseInt((item.release_date||item.first_air_date||'').slice(0,4)) || 0;
      const voteCount = item.vote_count || 0;
      const popularity = item.popularity || 0;
      if (year >= 2019 && popularity > 50 && voteCount > 500) return '4K';
      if (year >= 2016 && popularity > 20 && voteCount > 100) return 'HDR';
      return 'HD';
    }

    // ─── API PATAJ (v1) — Homepage MovieBox ───
    // Se sèlman 2 endpoints yo itilize: /v3/mainpage (homepage) ak ranje
    // "Popular Movie" (hero). Lè API #2 a pare n ap ajoute detail/playback.
    const API_CACHE_KEY = 'api_home_cache_v1';
    const API_CACHE_TTL = 6 * 60 * 60 * 1000;
    let _apiHomePromise = null;

    async function fetchApiHome() {
      if (_apiHomePromise) return _apiHomePromise;
      _apiHomePromise = fetch(API_HOME_URL)
        .then(r => { if (!r.ok) throw new Error('API ' + r.status); return r.json(); })
        .then(data => {
          try { localStorage.setItem(API_CACHE_KEY, JSON.stringify({ ts: Date.now(), data })); } catch(e) {}
          return data;
        })
        .catch(err => {
          _apiHomePromise = null;
          try {
            const c = JSON.parse(localStorage.getItem(API_CACHE_KEY) || 'null');
            if (c && c.data && Date.now() - c.ts < 48 * 60 * 60 * 1000) return c.data;
          } catch(e) {}
          throw err;
        });
      return _apiHomePromise;
    }

    async function apiRows() {
      const home = await fetchApiHome();
      return (home && Array.isArray(home.operatingList)) ? home.operatingList : [];
    }

    // Tout sujet ki nan homepage a (pou rechèch, similar, détails)
    async function apiAllSubjects() {
      const rows = await apiRows();
      const seen = new Set();
      const out  = [];
      rows.forEach(row => {
        (row.subjects || []).forEach(s => {
          const key = String(s.subjectId || '');
          if (key && !seen.has(key)) { seen.add(key); out.push(apiSubjectToItem(s)); }
        });
      });
      return out;
    }

    // Ranje ki gen tit la ki matche youn nan mo-klé yo
    // Preferans pou ranje ki gen kontni (subjects), sinon premye tit ki matche a
    function apiFindRow(rows, keywords) {
      const kw = keywords.map(k => k.toLowerCase());
      let anyMatch = null;
      for (const row of rows) {
        const t = (row.title || '').toLowerCase();
        if (kw.some(k => t.includes(k))) {
          if ((row.subjects || []).length) return row;
          if (!anyMatch) anyMatch = row;
        }
      }
      return anyMatch;
    }

    // API subject -> atik nan fòma sit la (tankou TMDB men ak kouvèti dirèk)
    function apiSubjectToItem(s) {
      const type = s.subjectType === 2 ? 'tv' : 'movie';
      const cover = (s.cover && s.cover.url) || '';
      const votes = parseInt(s.imdbRatingCount) || 0;
      return {
        id: String(s.subjectId),
        title: s.title,
        name: s.title,
        poster_path: cover,
        backdrop_path: cover,
        blur_hash: (s.cover && s.cover.blurHash) || '',
        vote_average: parseFloat(s.imdbRatingValue) || 0,
        vote_count: votes,
        popularity: votes,
        release_date: s.releaseDate || '',
        first_air_date: s.releaseDate || '',
        overview: s.description || '',
        _genre: s.genre || '',
        _countryName: s.countryName || '',
        genre_ids: [],
        media_type: type,
        subjectType: s.subjectType,
        hasResource: s.hasResource === true,
        trailer: s.trailer || null,
        detailPath: s.detailPath || ''
      };
    }

    // Endpoint TMDB-style -> mo-klé ranje ki pi pre nan homepage a
    const API_ENDPOINT_ROWS = [
      { re: /query=WWE/i,                  kw: ['netflix wwe live & replay'] },
      { re: /query=wrest/i,                kw: ['girl power wrestling', 'fighters on screen'] },
      { re: /with_origin_country=KR/,      kw: ['k-drama'] },
      { re: /with_origin_country=CN/,      kw: ['c-drama'] },
      { re: /with_genres=16,35/,           kw: ['kids movies and cartoons'] },
      { re: /with_genres=16/,              kw: ['classic anime', 'adult animation'] },
      { re: /with_genres=10749/,           kw: ['romance'] },
      { re: /with_genres=27/,              kw: ['horror movies'] },
      { re: /with_genres=28/,              kw: ['action movies'] },
      { re: /with_genres=80,18/,           kw: ['must-watch black shows'] },
      { re: /with_type=2/,                 kw: ['hot short tv', 'movies in minutes'] },
      { re: /search\/(multi|movie)/,       kw: ['popular movie'] },
      { re: /search\/tv/,                  kw: ['popular series'] },
      { re: /discover\/tv/,                kw: ['popular series'] },
      { re: /tv\/(popular|top_rated)/,     kw: ['popular series'] },
      { re: /trending\/tv/,                kw: ['popular series'] },
      { re: /discover\/movie/,             kw: ['popular movie'] },
      { re: /movie\/(popular|now_playing|upcoming)/, kw: ['popular movie'] },
      { re: /trending\/movie/,             kw: ['popular movie'] },
      { re: /trending\/all/,               kw: ['popular movie', 'popular series'] },
    ];

    // Rechèch vre (API #2) — menm fòma atik ak homepage a
    async function streamApi(path) {
      const res = await fetch(STREAM_API_BASE + path, { headers: { 'X-Api-Key': STREAM_API_KEY } });
      const json = await res.json().catch(() => ({}));
      if (json && json.status === 'success') return json.data;
      throw new Error((json && json.message) || 'Stream API error ' + res.status);
    }

    // /api/info/:id ak yon sèl in-flight pou chak id (evite 4 apèl paralèl)
    const _streamInfoCache = {};
    function streamInfoCached(id) {
      if (!_streamInfoCache[id]) {
        _streamInfoCache[id] = streamApi('/api/info/' + encodeURIComponent(id)).catch(e => { delete _streamInfoCache[id]; throw e; });
      }
      return _streamInfoCache[id];
    }

    // /api/sources/:id — sous MP4 + captions (kach in-flight, evite 2 apèl)
    const _apiSourcesCache = {};
    function fetchApiSources(subjectId) {
      if (!_apiSourcesCache[subjectId]) {
        _apiSourcesCache[subjectId] = streamApi('/api/sources/' + encodeURIComponent(subjectId)).catch(e => { delete _apiSourcesCache[subjectId]; throw e; });
      }
      return _apiSourcesCache[subjectId];
    }

    async function tmdb(endpoint, params='') {
      const full = (endpoint || '') + (params || '');

      // API subject -> fòma fim TMDB-style (avèk done bonis API #2)
      function apiDetailMovie(raw, found, originalId) {
        const s = raw.subject || {};
        const cover = (s.cover && s.cover.url) || (found && found.poster_path) || '';
        const still = (s.stills && s.stills.url) || cover;
        const seasons = (raw.resource && raw.resource.seasons) || [];
        const tv = s.subjectType === 2 || (seasons.length && seasons.every(x => x.se > 0));
        return {
          ...(found || {}),
          id: originalId || String(s.subjectId),
          title: s.title || s.name || (found && found.title) || '',
          name: s.title || s.name || (found && found.name) || '',
          poster_path: cover,
          backdrop_path: still,
          overview: s.description || (found && found.overview) || "Une expérience à ne pas manquer.",
          release_date: s.releaseDate || (found && found.release_date) || '',
          first_air_date: s.releaseDate || (found && found.first_air_date) || '',
          vote_average: parseFloat(s.imdbRatingValue) || 0,
          vote_count: parseInt(s.imdbRatingCount) || 0,
          popularity: parseInt(s.imdbRatingCount) || 0,
          genres: (s.genre || '').split(',').map(n => ({ name: n.trim() })).filter(g => g.name),
          genre_ids: (s.genre || '').split(',').map(n => n.trim()).filter(Boolean),
          runtime: Math.floor((s.duration || 0) / 60),
          status: s.status || 'Released',
          tagline: s.tagline || '',
          media_type: tv ? 'tv' : 'movie',
          subjectType: s.subjectType,
          hasResource: s.hasResource === true,
          number_of_seasons: Math.max(...seasons.map(x => x.se || 0), tv ? 1 : 0),
          number_of_episodes: seasons.reduce((n, x) => n + (x.maxEp || x.epCount || 0), 0),
          seasons: seasons.map(x => ({
            season_number: x.se || 0,
            episode_count: x.maxEp || x.epCount || 0,
            _resolutions: x.resolutions || [],
            _epCount: x.maxEp || x.epCount || 0
          })),
          _api: raw
        };
      }

      // Détail / sous-routes — done soti API #2 (/api/info) avèk kach in-flight
      const detail = full.match(/^\/(movie|tv)\/(\d+)\/?([^&]*)/);
      if (detail) {
        const id  = detail[2], sub = (detail[3] || '').replace(/\/+$/, '');
        if (sub === 'videos') {
          const raw = await streamInfoCached(id).catch(() => null);
          const tr = raw && raw.subject && raw.subject.trailer;
          if (tr && tr.videoAddress && tr.videoAddress.url) {
            return { results: [{ id: 'trailer', type: 'Trailer', site: 'MP4', key: tr.videoAddress.url }] };
          }
          return { results: [] };
        }
        if (sub === 'external_ids')  return { imdb_id: null };
        if (sub === 'images')        return { backdrops: [], posters: [] };
        if (sub.startsWith('season')) return { episodes: [] };
        if (sub === 'credits') {
          const raw = await streamInfoCached(id).catch(() => null);
          if (raw && Array.isArray(raw.stars)) {
            return {
              cast: raw.stars.map(st => ({
                id: st.staffId,
                name: st.name || '',
                character: st.character || '',
                profile_path: (st.avatarUrl || '').replace(/\.[a-z]+$/i, '.webp')
              })),
              crew: []
            };
          }
          return { cast: [{ name: 'Acteur Principal', character: 'Héros' }, { name: 'Actrice Secondaire', character: 'Partenaire' }], crew: [] };
        }
        if (sub === 'similar') {
          try {
            const data = await streamApi('/api/recommend/' + encodeURIComponent(id));
            const items = (data.items || []).map(apiSubjectToItem);
            if (items.length) return { results: items.slice(0, 6) };
          } catch (e) { /* tonbe sou pano a */ }
          const all = await apiAllSubjects();
          return { results: all.filter(x => String(x.id) !== id).slice(0, 6) };
        }
        // Detay prensipal
        const all = await apiAllSubjects();
        const found = all.find(x => String(x.id) === id);
        try {
          const raw = await streamInfoCached(id);
          return apiDetailMovie(raw, found, id);
        } catch (e) {
          if (found) {
            return {
              ...found,
              overview: found.overview || "Une expérience à ne pas manquer.",
              runtime: 120, status: 'Released', tagline: '',
              genres: (found._genre || '').split(',').map(n => ({ name: n.trim() })).filter(g => g.name)
            };
          }
          throw new Error('sujet pa jwenn');
        }
      }
      if (/^\/person\/\d+/.test(full)) {
        if (full.includes('combined_credits')) {
          const all = await apiAllSubjects();
          return { cast: all.slice(0, 8), crew: [] };
        }
        return { name: '', profile_path: null, biography: '', birthday: '', place_of_birth: '' };
      }
      if (full.includes('/person/popular')) return { results: [] };

      const rows = await apiRows();
      if (!rows.length) throw new Error('API home vid');

      // Rechèch — API #2 (tout katalòg la), tonbe sou home cache si li echwe
      if (full.includes('/search/')) {
        const qm = full.match(/query=([^&]*)/i);
        const q  = qm ? decodeURIComponent(qm[1]).toLowerCase() : '';
        if (q) {
          try {
            const data = await streamApi('/api/search/' + encodeURIComponent(q));
            const items = (data.items || []).map(apiSubjectToItem);
            if (items.length) return { results: items.slice(0, 36) };
          } catch(e) {}
        }
        const all = await apiAllSubjects();
        const filtered = q ? all.filter(m => (m.title || '').toLowerCase().includes(q)) : all;
        return { results: filtered.slice(0, 36) };
      }

      // Liste — ranje ki pi pre a, sinon tout sujet yo
      let row = null;
      for (const rule of API_ENDPOINT_ROWS) {
        if (rule.re.test(full)) { row = apiFindRow(rows, rule.kw); if (row) break; }
      }
      if (row) {
        return { results: (row.subjects || []).map(apiSubjectToItem) };
      }
      const all = await apiAllSubjects();
      return { results: all };
    }

    // ─── AKÈY: ranje dinamik soti nan API a (operatingList) sèlman ───
    // Pa gen okenn ranje fiks — chak ranje ki gen subjects se yon seksyon.
    // Ranje "Popular Movie" a pa repete (li se hero a).
    function _apiEscape(s) {
      return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    function _apiRowHtml(row) {
      const items = (row.subjects || []).map(apiSubjectToItem);
      const cards = items.map(m => createMovieCard(m, m.subjectType === 2 ? 'tv' : 'movie')).join('');
      return `
      <div class="content-section">
        <div class="section-header">
          <div class="section-title" style="font-family:var(--brand-font, 'Bebas Neue', Impact, sans-serif);font-weight:800;letter-spacing:.5px;font-size:19px;color:#fff;">
            ${_apiEscape(row.title || '')}
            <span class="section-badge-count" style="font-size:11px;color:rgba(255,255,255,0.35);font-weight:600;letter-spacing:.5px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.08);padding:2px 8px;border-radius:20px;margin-left:2px;">${items.length}</span>
          </div>
        </div>
        <div class="movies-row">${cards}</div>
      </div>`;
    }

    async function renderApiHomeRows() {
      const container = document.getElementById('apiHomeRows');
      if (!container) return;
      const rows = await apiRows();
      const withContent = rows.filter(r =>
        (r.subjects || []).length &&
        !/^popular movie$/i.test((r.title || '').trim())
      );
      if (!withContent.length) throw new Error('api rows vid');
      container.innerHTML = withContent.map(_apiRowHtml).join('');
    }

    function renderDemoHomeRows() {
      const container = document.getElementById('apiHomeRows');
      if (!container) return;
      const demo = (t, list, type) => `
      <div class="content-section">
        <div class="section-header">
          <div class="section-title" style="font-family:var(--brand-font, 'Bebas Neue', Impact, sans-serif);font-weight:800;letter-spacing:.5px;font-size:19px;color:#fff;">${t}</div>
        </div>
        <div class="movies-row">${list.map(m => createMovieCard(m, type)).join('')}</div>
      </div>`;
      container.innerHTML =
        demo('Films <span style="color:var(--red)">Populaires</span>', DEMO_MOVIES, 'movie') +
        demo('Séries <span style="color:var(--red)">Populaires</span>', DEMO_SERIES, 'tv');
    }

    // ─── DEMO DATA (si pas de clé API) ───
    const DEMO_MOVIES = [
      { id:550,   title:"Fight Club",         poster_path:"/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg", vote_average:8.4, release_date:"1999-10-15", genre_ids:[18,53] },
      { id:680,   title:"Pulp Fiction",        poster_path:"/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg", vote_average:8.5, release_date:"1994-09-10", genre_ids:[53,80] },
      { id:155,   title:"The Dark Knight",     poster_path:"/qJ2tW6WMUDux911r6m7haRef0WH.jpg", vote_average:9.0, release_date:"2008-07-14", genre_ids:[28,80,18] },
      { id:13,    title:"Forrest Gump",        poster_path:"/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg", vote_average:8.5, release_date:"1994-06-23", genre_ids:[35,18] },
      { id:120,   title:"Lord of the Rings",   poster_path:"/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg", vote_average:8.8, release_date:"2001-12-10", genre_ids:[14,28] },
      { id:11,    title:"Star Wars",           poster_path:"/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg", vote_average:8.6, release_date:"1977-05-25", genre_ids:[878,28] },
      { id:238,   title:"The Godfather",       poster_path:"/3bhkrj58Vtu7enYsLLeHjXOo7Xp.jpg", vote_average:9.2, release_date:"1972-03-14", genre_ids:[18,80] },
      { id:278,   title:"The Shawshank Redemption", poster_path:"/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg", vote_average:8.7, release_date:"1994-09-23", genre_ids:[18] },
      // ── Ajoute pou divèsite genre nan mòd demo ──
      { id:9800,  title:"The Conjuring",       poster_path:"/wVYREutTvI2tmxr6ujrHT704wGF.jpg", vote_average:7.5, release_date:"2013-07-15", genre_ids:[27,9648,53] },
      { id:419430,title:"Get Out",             poster_path:"/1SHNbTdIfyLPfCT0zRlgxJalMqE.jpg", vote_average:7.7, release_date:"2017-02-24", genre_ids:[27,9648,53] },
      { id:11036, title:"The Notebook",        poster_path:"/rNzQyW4f8B8cQeg7Dgj3n6eT5k9.jpg", vote_average:7.8, release_date:"2004-06-25", genre_ids:[10749,18] },
      { id:313369,title:"La La Land",          poster_path:"/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg", vote_average:8.0, release_date:"2016-11-29", genre_ids:[10749,18,10402] },
      { id:671,   title:"Harry Potter à l'école des sorciers", poster_path:"/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg", vote_average:7.9, release_date:"2001-11-16", genre_ids:[14,12] },
      { id:527,   title:"Le Labyrinthe de Pan",poster_path:"/orCAVjvZoJUcU2apkE9RHmgLmZL.jpg", vote_average:8.2, release_date:"2006-10-11", genre_ids:[14,18,27] },
      { id:85,    title:"Les Aventuriers de l'Arche Perdue", poster_path:"/ceG9VzoRAVGwivFU403Wc3AHRys.jpg", vote_average:7.9, release_date:"1981-06-12", genre_ids:[12,28] },
      { id:329,   title:"Jurassic Park",       poster_path:"/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg", vote_average:8.0, release_date:"1993-06-11", genre_ids:[12,878,28] },
      { id:354912,title:"Coco",                poster_path:"/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg", vote_average:8.2, release_date:"2017-10-27", genre_ids:[16,10751,10402] },
      { id:862,   title:"Toy Story",           poster_path:"/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg", vote_average:7.9, release_date:"1995-11-22", genre_ids:[16,10751,35] },
      { id:157336,title:"Interstellar",        poster_path:"/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", vote_average:8.4, release_date:"2014-11-05", genre_ids:[878,18] },
      { id:603,   title:"The Matrix",          poster_path:"/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", vote_average:8.2, release_date:"1999-03-31", genre_ids:[878,28] },
      { id:299534,title:"Avengers: Endgame",   poster_path:"/or06FN3Dka5tukK1e9sl16pB3iy.jpg", vote_average:8.3, release_date:"2019-04-24", genre_ids:[12,878,28], _company:420 },
      { id:118340,title:"Les Gardiens de la Galaxie", poster_path:"/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg", vote_average:7.9, release_date:"2014-07-30", genre_ids:[12,878,28,35], _company:420 },
      { id:297762,title:"Wonder Woman",        poster_path:"/gfJGlDaHuWimErCr5Ql0I8x9QSy.jpg", vote_average:7.4, release_date:"2017-05-30", genre_ids:[28,12,14], _company:9993 },
      { id:297802,title:"Aquaman",             poster_path:"/xLPfcfnDitTGGpBFmXKtoyK9L0G.jpg", vote_average:6.9, release_date:"2018-12-21", genre_ids:[28,12,14], _company:9993 },
      { id:349910,title:"The Wedding Party",   poster_path:"/9zM70n18gAk60OAAB2sAScoOhbe.jpg", vote_average:6.5, release_date:"2016-12-09", genre_ids:[35,10749], _country:"NG" },
      { id:508883,title:"King of Boys",        poster_path:"/eA71IShTKKPweKAsjkfyOTQVrCU.jpg", vote_average:6.9, release_date:"2018-10-19", genre_ids:[80,18], _country:"NG" },
      { id:771,   title:"Maman, j'ai raté l'avion !", poster_path:"/onTSipZ8R3bliBdKfPtsDuHTdlL.jpg", vote_average:7.4, release_date:"1990-11-16", genre_ids:[10751,35], _keywords:["christmas"] },
      { id:5255,  title:"Le Pôle Express",     poster_path:"/lRUFhdCplykQEouu2fVIhLTSs4v.jpg", vote_average:6.6, release_date:"2004-11-10", genre_ids:[16,10751], _keywords:["christmas"] },
      { id:72190, title:"World War Z",         poster_path:"/aRw4TafZAAhLTPFqZo0MyQK7Sx4.jpg", vote_average:7.0, release_date:"2013-06-20", genre_ids:[28,27,878], _keywords:["zombie"] },
      { id:19908, title:"Bienvenue à Zombieland", poster_path:"/9dCwGRVWSTFDVDwbeI4egIeKuw3.jpg", vote_average:7.3, release_date:"2009-10-02", genre_ids:[35,27], _keywords:["zombie"] },
      { id:693134,title:"Dune : Deuxième Partie", poster_path:"/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg", vote_average:8.4, release_date:"2024-02-27", genre_ids:[878,12] },
      { id:533535,title:"Deadpool & Wolverine",poster_path:"/rV2TBTAdE3zwQmxJd93QwvebSJT.jpg", vote_average:7.8, release_date:"2024-07-24", genre_ids:[28,35,878] },
      { id:76341, title:"Mad Max: Fury Road",  poster_path:"/hA2ple9q4qnwxp3hKVNhroipsir.jpg", vote_average:8.1, release_date:"2015-05-13", genre_ids:[28,878] },
    ];
    const DEMO_SERIES = [
      { id:1396,  name:"Breaking Bad",   poster_path:"/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",   vote_average:9.5, first_air_date:"2008-01-20", genre_ids:[18,80,53] },
      { id:1399,  name:"Game of Thrones",poster_path:"/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",  vote_average:9.3, first_air_date:"2011-04-17", genre_ids:[18,14,28] },
      { id:66732, name:"Stranger Things",poster_path:"/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",   vote_average:8.7, first_air_date:"2016-07-15", genre_ids:[18,9648,878] },
      { id:63174, name:"Lucifer",         poster_path:"/4EYPN5mVIhKLfxGruy7Dy41dTVn.jpg", vote_average:8.1, first_air_date:"2016-01-25", genre_ids:[18,9648,35] },
      { id:60625, name:"Rick and Morty",  poster_path:"/gdIrmf2DdY5mgN6ycVP0XlzKzbE.jpg", vote_average:9.2, first_air_date:"2013-12-02", genre_ids:[16,35,878] },
      { id:1418,  name:"The Big Bang Theory", poster_path:"/ooBGRQBdbGzBV6ZZ70rsFHjivkk.jpg", vote_average:8.1, first_air_date:"2007-09-24", genre_ids:[35] },
      // ── Ajoute pou divèsite ──
      { id:1429,  name:"Attack on Titan", poster_path:"/hTP1DtLGFamjfu8WqjnuYDP2n5N.jpg", vote_average:8.9, first_air_date:"2013-04-07", genre_ids:[16,10759,10765], _country:"JP" },
      { id:85937, name:"Demon Slayer",    poster_path:"/xUfRZu2mi8jH5itc5uMFqLp1CTA.jpg", vote_average:8.7, first_air_date:"2019-04-06", genre_ids:[16,10759], _country:"JP" },
      { id:87108, name:"Chernobyl",       poster_path:"/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg", vote_average:9.4, first_air_date:"2019-05-06", genre_ids:[18,36], _miniseries:true },
      { id:87739, name:"The Queen's Gambit", poster_path:"/34OGjFEbHj0E3lE7WwoI7HcBWDA.jpg", vote_average:8.6, first_air_date:"2020-10-23", genre_ids:[18], _miniseries:true },
      { id:81356, name:"Crash Landing on You", poster_path:"/lgwd0AWuz3lVsWCLtVaSXTv4bhH.jpg", vote_average:8.7, first_air_date:"2019-12-14", genre_ids:[18,10749,35], _country:"KR" },
      { id:93405, name:"Squid Game",      poster_path:"/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg", vote_average:7.8, first_air_date:"2021-09-17", genre_ids:[18,9648,10759], _country:"KR" },
      { id:69050, name:"Nirvana in Fire", poster_path:"/2Nt1MzjZbXNPqVW7g2ZQnGRUAj7.jpg", vote_average:8.9, first_air_date:"2015-09-19", genre_ids:[18,10759], _country:"CN" },
    ];

    // ── Filtraj demo pa genre/konpayi/peyi/mo kle — pou seksyon yo pa gen menm kontni ──
    function _hasAny(arr, ids) { return Array.isArray(arr) && ids.some(id => arr.includes(id)); }
    function demoByGenre(genreIds, pool) {
      pool = pool || DEMO_MOVIES;
      const list = pool.filter(m => _hasAny(m.genre_ids || [], genreIds));
      return list.length >= 3 ? list : pool;
    }
    function demoByCompany(companyId, pool) {
      pool = pool || DEMO_MOVIES;
      const list = pool.filter(m => m._company === companyId);
      return list.length ? list : pool;
    }
    function demoByCountry(cc, pool) {
      pool = pool || DEMO_MOVIES;
      const list = pool.filter(m => m._country === cc);
      return list.length ? list : pool;
    }
    function demoByKeyword(kw, pool) {
      pool = pool || DEMO_MOVIES;
      const list = pool.filter(m => Array.isArray(m._keywords) && m._keywords.includes(kw));
      return list.length ? list : pool;
    }
    function demoByYear(year, pool) {
      pool = pool || DEMO_MOVIES;
      const list = pool.filter(m => (m.release_date||'').startsWith(String(year)));
      return list.length ? list : pool;
    }

    // ─── LOAD MORE (Tout voir) ───
    const pageTracker = {};
    async function loadMore(elId, type, endpoint) {
      const el = document.getElementById(elId);
      if (!el) return;
      const currentPage = pageTracker[elId] || 1;
      const nextPage = currentPage + 1;
      try {
        const data = DEMO_MODE
          ? { results: type==='tv' ? DEMO_SERIES : DEMO_MOVIES }
          : await tmdb(`/${type}/${endpoint}`, `&page=${nextPage}`);
        const newCards = data.results.slice(0,12).map(m =>
          elId==='top10Movies'
            ? createTop10Card(m, el.children.length, type)
            : createMovieCard(m, type)
        ).join('');
        el.insertAdjacentHTML('beforeend', newCards);
        pageTracker[elId] = nextPage;
      } catch(e) {
        console.error('loadMore error:', e);
      }
    }

    async function expandContinueWatching() {
      // Chaje seksyon rekòmandasyon pèsonalize (async, pa bloke)
      setTimeout(loadForYouSection, 800);

      const el = document.getElementById('continueWatching');
      if (!el) return;
      try {
        const [p1, p2] = await Promise.all([
          DEMO_MODE ? {results: DEMO_MOVIES} : tmdb('/movie/now_playing', '&page=2'),
          DEMO_MODE ? {results: DEMO_SERIES} : tmdb('/tv/popular', '&page=2'),
        ]);
        const extra = [...p1.results.slice(0,8), ...p2.results.slice(0,4)].map(m =>
          createMovieCard(m, m.title ? 'movie' : 'tv')
        ).join('');
        el.insertAdjacentHTML('beforeend', extra);
        el.style.flexWrap = 'wrap';
      } catch(e) {
        console.error('expandContinueWatching error:', e);
      }
    }

    // ─── VIDEYO LOKAL — Rende HTML dirèkteman ───
    var _activeGenreFilter = null; // null = tout

    // Konte vi (👁) chak tit — chaje YON fwa, itilize sou TOUT kat lokal yo
    let LOCAL_VIEW_COUNTS = {};
    async function loadViewCounts() {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/trending_titles?select=id,view_count`,
          { headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY } }
        );
        if (!res.ok) return;
        const rows = await res.json();
        LOCAL_VIEW_COUNTS = {};
        rows.forEach(r => { if (r.view_count > 0) LOCAL_VIEW_COUNTS[String(r.id)] = r.view_count; });
      } catch (e) { console.warn('loadViewCounts error:', e); }
    }

    // Kat rejenerab pou yon videyo lokal (menm estil ak renderLocalVideos,
    // men reyitilizab pou lòt seksyon: Pi Gade, Rekòmande pou ou)
    // Badge vi a parèt otomatikman si nou gen yon konte pou tit sa a.
    function createLocalCard(v, forceBadgeHtml) {
      const isSeries = v.type === 'tv' && v.seasons;
      const onclick = `openMovieDetail('${v.id}','${v.type||'movie'}')`;
      const vc = LOCAL_VIEW_COUNTS[String(v.id)];
      const badgeHtml = forceBadgeHtml !== undefined
        ? forceBadgeHtml
        : (vc ? `<span style="position:absolute;bottom:8px;left:8px;background:rgba(0,0,0,0.75);backdrop-filter:blur(4px);color:#f5c518;font-size:11px;font-weight:700;padding:3px 8px;border-radius:6px;display:flex;align-items:center;gap:4px;">👁 ${formatViewCount(vc)}</span>` : '');
      return `
      <div class="movie-card" onclick="${onclick}">
        <div class="card-thumb" style="background:linear-gradient(135deg,#1a0008,#3d0010);position:relative;overflow:hidden">
          ${v.poster
            ? `<img src="${v.poster}" style="width:100%;height:270px;object-fit:cover" alt="${v.title}">`
            : `<div style="width:100%;height:270px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px">
                 ${iconFallback(52)}
                 <span style="font-size:11px;color:rgba(255,255,255,0.4);text-align:center;padding:0 12px">${v.title}</span>
               </div>`}
          <span class="card-hd" style="background:#e50914;color:white;border:none;font-size:9px">EXCLUSIF</span>
          ${isSeries ? '<span class="card-genre-tag" style="background:#1a1aff">SÉRIE</span>' : `<span class="card-genre-tag">${v.genre||''}</span>`}
          ${badgeHtml || ''}
          <div class="card-overlay"><div class="play-circle">${isSeries ? '▶ EP' : '▶'}</div></div>
        </div>
        <div class="card-info">
          <h4 title="${v.title}">${v.title}</h4>
          <div class="card-meta">
            <span class="rating"> ${v.rating||''}</span>
            <span class="dot">•</span>
            <span>${v.year||''}</span>
            <span class="dot">•</span>
            <span style="color:#e50914;font-size:10px;font-weight:700">${isSeries ? `${v.seasons.length > 1 ? v.seasons.length + ' S · ' : ''}${v.seasons.reduce((a,s)=>a+s.episodes.length,0)} EP` : '▶ DISPO'}</span>
          </div>
        </div>
      </div>`;
    }

    // Fòma nimewo vi (1200 → 1.2K, 15000 → 15K)
    function formatViewCount(n) {
      if (n >= 1000000) return (n/1000000).toFixed(1).replace('.0','') + 'M';
      if (n >= 1000) return (n/1000).toFixed(1).replace('.0','') + 'K';
      return String(n);
    }

    // ═══ PI GADE — vues reyèl (soti nan konbyen moun distenk ki fin gade chak tit) ═══
    async function loadTrendingLocal() {
      const section = document.getElementById('trendingLocalSection');
      const row     = document.getElementById('trendingLocalRow');
      if (!section || !row) return;
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/trending_titles?select=id,data,view_count&order=view_count.desc&limit=18`,
          { headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY } }
        );
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const rows = await res.json();
        const withViews = rows.filter(r => r.data && r.view_count > 0);
        if (!withViews.length) { section.style.display = 'none'; return; }

        row.innerHTML = withViews.map(r => createLocalCard(r.data)).join('');
        section.style.display = 'block';
      } catch (e) {
        console.warn('loadTrendingLocal error:', e);
        section.style.display = 'none';
      }
    }

    // ═══ REKÒMANDE POU OU — sèlman soti nan katalòg pwòp DOBERTO-FLIX ═══
    // Algorithm: gade istwa gade (localStorage dob_history), jwenn genre yo
    // pi frekan pami tit ki reyèlman nan katalòg la, epi rekòmande lòt tit
    // ki pataje pi plis genre yo, klase pa (kantite genre matche) → rating.
    function computeCatalogRecommendations() {
      const hist = JSON.parse(localStorage.getItem('dob_history') || '[]');
      if (!hist.length || !LOCAL_VIDEOS.length) return { recs: [], refTitle: '', topGenre: '' };

      const catalogById = new Map(LOCAL_VIDEOS.map(v => [String(v.id), v]));
      const watchedIds   = new Set();
      const genreCounts  = {};
      let refTitle = '';

      hist.forEach((h, i) => {
        const cv = catalogById.get(String(h.id));
        if (!cv) return; // te gade sou TMDB, pa nan katalòg pwòp nou an — inyore pou algorithm sa a
        watchedIds.add(String(h.id));
        if (i === 0 || !refTitle) refTitle = cv.title || refTitle;
        (cv.genre || '').split(',').map(g => g.trim()).filter(Boolean).forEach(g => {
          genreCounts[g] = (genreCounts[g] || 0) + 1;
        });
      });

      const topGenres = Object.entries(genreCounts).sort((a,b) => b[1]-a[1]).map(e => e[0]);
      if (!topGenres.length) return { recs: [], refTitle: '', topGenre: '' };

      // Score chak tit ki poko gade a: +1 pou chak genre pataje ak preferans lan
      const scored = LOCAL_VIDEOS
        .filter(v => !watchedIds.has(String(v.id)))
        .map(v => {
          const vGenres = (v.genre || '').split(',').map(g => g.trim()).filter(Boolean);
          const score   = vGenres.reduce((s,g) => s + (topGenres.includes(g) ? 1 : 0), 0);
          return { v, score, rating: parseFloat(v.rating) || 0 };
        })
        .filter(x => x.score > 0)
        .sort((a,b) => (b.score - a.score) || (b.rating - a.rating));

      return { recs: scored.slice(0, 18).map(x => x.v), refTitle, topGenre: topGenres[0] };
    }

    function loadCatalogRecommendations() {
      const section  = document.getElementById('catalogRecoSection');
      const row      = document.getElementById('catalogRecoRow');
      const subtitle = document.getElementById('catalogRecoSubtitle');
      if (!section || !row) return;

      const { recs, refTitle, topGenre } = computeCatalogRecommendations();
      if (!recs.length) { section.style.display = 'none'; return; }

      if (subtitle) {
        subtitle.textContent = refTitle ? `· paske ou te gade "${refTitle.slice(0,26)}"` : (topGenre ? `· baze sou ${topGenre}` : '');
      }
      row.innerHTML = recs.map(v => createLocalCard(v)).join('');
      section.style.display = 'block';
    }

    function renderLocalVideos() {
      const localEl = document.getElementById('localVideos');
      if (!localEl || LOCAL_VIDEOS.length === 0) return;
      const filtered = _activeGenreFilter
        ? LOCAL_VIDEOS.filter(v => (v.genre || '').toLowerCase().includes(_activeGenreFilter.toLowerCase()))
        : LOCAL_VIDEOS;
      if (filtered.length === 0) {
        localEl.innerHTML = '<div style="color:rgba(255,255,255,0.3);text-align:center;padding:30px;grid-column:1/-1">' + (currentLang==='en' ? 'No titles for this category right now.' : 'Aucun titre pour cette catégorie pour le moment.') + '</div>';
        return;
      }
      localEl.innerHTML = filtered.map(v => createLocalCard(v)).join('');
    }
    function filterHomeByGenre(genre, el) {
      _activeGenreFilter = genre; // null pou "Tout"
      document.querySelectorAll('.home-genre-pill').forEach(p => p.classList.remove('active'));
      if (el) el.classList.add('active');
      renderLocalVideos();
      const localEl = document.getElementById('localVideos');
      if (localEl) localEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function skeletonCards(n=8) {
      return Array(n).fill(`
        <div class="movie-card" style="pointer-events:none">
          <div class="card-thumb" style="background:linear-gradient(90deg,#1a1a1a 25%,#222 50%,#1a1a1a 75%);background-size:200%;animation:shimmer 1.5s infinite"></div>
          <div class="card-info">
            <div style="height:12px;background:#1a1a1a;border-radius:4px;margin-bottom:8px;animation:shimmer 1.5s infinite"></div>
            <div style="height:10px;background:#1a1a1a;border-radius:4px;width:60%;animation:shimmer 1.5s infinite"></div>
          </div>
        </div>`).join('');
    }

    // ─── Rappel (reminder) toggle for upcoming releases ───
    window.toggleRappel = function(el) {
      const id = el.getAttribute('data-id');
      const title = el.getAttribute('data-title');
      let saved = JSON.parse(localStorage.getItem('dob_rappels')||'[]');
      const idx = saved.indexOf(id);
      if (idx === -1) {
        saved.push(id);
        el.innerHTML = '✓ Rappel activé';
        el.style.color = '#4caf50';
        if (typeof showToast === 'function') showToast(`🔔 Rappel activé pour "${title}"`);
      } else {
        saved.splice(idx,1);
        el.innerHTML = '☰+ Rappel!';
        el.style.color = '#00c6ff';
        if (typeof showToast === 'function') showToast(`🔕 Rappel retiré pour "${title}"`);
      }
      localStorage.setItem('dob_rappels', JSON.stringify(saved));
    };

    // Chaje yon seksyon endividyèlman ak animasyon
    function revealSection(elId, html) {
      const el = document.getElementById(elId);
      if (!el) return;
      el.style.opacity = '0';
      el.innerHTML = html;
      requestAnimationFrame(() => {
        el.style.transition = 'opacity 0.4s ease';
        el.style.opacity = '1';
        setTimeout(() => { el.style.transition = ''; }, 420);
      });
    }

    // ─── CARD BUILDERS ───
    function posterUrl(path, size='w342') {
      if (!path) return '';
      if (/^https?:\/\//i.test(path)) return path; // kouvèti dirèk API (pa bezwen IMG_BASE)
      return `${IMG_BASE}/${size}${path}`;
    }

    // ── BlurHash → petit dataURL (placeholder kouvèti pandan imaj ap chaje) ──
    const _blurCache = {};
    function blurDataUrl(hash, width=16, height=20) {
      if (!hash || _blurCache[hash]) return _blurCache[hash] || '';
      const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%*+,-.:;=?@[]^_{|}~';
      const decode83 = (s, off, len) => { let v = 0; for (let i = off; i < off + len; i++) v = v * 83 + chars.indexOf(s[i]); return v; };
      const srgbToLinear = v => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
      const linearToSrgb = v => { const c = Math.max(0, Math.min(1, v)); return c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055; };
      try {
        const numX = decode83(hash, 0, 1), numY = decode83(hash, 1, 1);
        const maxAc = decode83(hash, 2, 1) + 1;
        const sizeFlag = numX * numY;
        let hashIndex = 4;
        const dctColors = [];
        for (let i = 0; i < sizeFlag; i++) {
          if (i === 0) {
            const v = decode83(hash, 4, 4);
            dctColors.push([srgbToLinear(v >> 16), srgbToLinear((v >> 8) & 255), srgbToLinear(v & 255)]);
            hashIndex = 8;
          } else {
            dctColors.push([
              (decode83(hash, hashIndex, 2) / maxAc) - 0.5,
              (decode83(hash, hashIndex + 2, 2) / maxAc) - 0.5,
              (decode83(hash, hashIndex + 4, 2) / maxAc) - 0.5
            ]);
            hashIndex += 6;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        const img = ctx.createImageData(width, height);
        const bytesPerRow = width * 4;
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            let r = 0, g = 0, b = 0;
            for (let j = 0; j < numY; j++) {
              for (let i = 0; i < numX; i++) {
                const basis = Math.cos((Math.PI * x * i) / width) * Math.cos((Math.PI * y * j) / height);
                const c = dctColors[j * numX + i];
                r += c[0] * basis; g += c[1] * basis; b += c[2] * basis;
              }
            }
            const off = y * bytesPerRow + x * 4;
            img.data[off] = linearToSrgb(r) * 255;
            img.data[off + 1] = linearToSrgb(g) * 255;
            img.data[off + 2] = linearToSrgb(b) * 255;
            img.data[off + 3] = 255;
          }
        }
        ctx.putImageData(img, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        _blurCache[hash] = dataUrl;
        return dataUrl;
      } catch(e) { _blurCache[hash] = ''; return ''; }
    }

    function createMovieCard(item, type='movie') {
      const title   = item.title || item.name || 'Inconnu';
      const date    = item.release_date || item.first_air_date || '';
      const year    = date ? date.slice(0,4) : '—';
      const rating  = item.vote_average ? item.vote_average.toFixed(1) : '—';
      const genre   = item._genre || genreNames(item.genre_ids);
      const poster  = posterUrl(item.poster_path);
      const safeTitle = title.replace(/'/g,"&apos;").replace(/"/g,"&quot;");
      const blur = blurDataUrl(item.blur_hash || '');

      const thumb = poster
        ? `${blur ? `<div style="position:absolute;inset:0;background-image:url('${blur}');background-size:cover;background-position:center;filter:blur(16px) saturate(1.3);transform:scale(1.2);"></div>` : ''}<img src="${poster}" alt="${safeTitle}" style="width:100%;height:270px;object-fit:cover;display:block;position:relative;opacity:0;transition:opacity .45s ease;" loading="lazy" onload="this.style.opacity='1'" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
        : '';
      const fallback = `<div style="width:100%;height:270px;background:linear-gradient(160deg,#111827 0%,#1c2a3a 100%);display:${poster?'none':'flex'};flex-direction:column;align-items:center;justify-content:center;gap:8px;"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M17 7h5M2 17h5M17 17h5"/></svg><span style="font-size:11px;color:rgba(255,255,255,0.3);padding:0 12px;text-align:center;">${safeTitle}</span></div>`;

      // Verifye si gen fim lokal ki matche ak titre sa a (matche egzak sèlman)
      const normalize = s => (s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
      const localV = LOCAL_VIDEOS.find(v => normalize(v.title) === normalize(title));
      const dispo = localV ? `<span style="color:#e50914;font-size:10px;font-weight:700">▶ DISPO</span>` : '';
      const clickAction = localV
        ? `openMovieDetail('${localV.id}','${localV.type||'movie'}')`
        : `openMovieDetail(${item.id},'${type}')`;

      const dataAttrs = !localV
        ? `data-tmdb-id="${item.id}" data-media-type="${type}" data-title="${safeTitle}" data-year="${year}" data-rating="${rating}"`
        : '';

      // ── Badge 4K / HDR / HD dynam ──
      const hasVideo = item.video === true;
      const voteCount = item.vote_count || 0;
      const releaseYear = parseInt(year) || 0;
      const is4K = (releaseYear >= 2019 && (item.popularity||0) > 50 && voteCount > 500);
      const isHDR = (releaseYear >= 2016 && (item.popularity||0) > 20 && voteCount > 100);
      let qualBadge = '';
      if (is4K) {
        qualBadge = `<span class="card-hd card-4k">4K</span>`;
      } else if (isHDR) {
        qualBadge = `<span class="card-hd card-hdr">HDR</span>`;
      } else {
        qualBadge = `<span class="card-hd">HD</span>`;
      }

      // ── Badge Laj (certification TMDB) ──
      const cert = item.certification || item.release_dates?.results?.[0]?.release_dates?.[0]?.certification || '';
      const ageBadge = cert ? `<span class="age-badge ${ageBadgeClass(cert)}">${cert}</span>` : '';

      // ── Klas mature pou mode timoun ──
      const isAdult = item.adult === true || cert === 'NC-17' || cert === '18+';
      const matureClass = isAdult ? ' mature-content' : '';

      return `
        <div class="movie-card${matureClass}" onclick="${clickAction}" ${dataAttrs} data-cert="${cert}">
          <div class="card-thumb" style="position:relative;overflow:hidden">
            ${thumb}${fallback}
            ${qualBadge}
            ${ageBadge}
            ${genre ? `<span class="card-genre-tag">${genre}</span>` : ''}
            ${localV ? `<span style="position:absolute;top:6px;left:6px;background:#e50914;color:white;font-size:9px;font-weight:700;padding:2px 6px;border-radius:3px;letter-spacing:0.5px">DISPO</span>` : ''}
          </div>
          <div class="card-info">
            <h4 title="${safeTitle}">${title}</h4>
            <div class="card-meta">
              <span class="rating"> ${rating}</span>
              <span class="dot">•</span>
              <span>${year}</span>
              ${dispo ? `<span class="dot">•</span>${dispo}` : ''}
            </div>
          </div>
          <div class="card-overlay"><div class="play-circle">▶</div></div>
        </div>`;
    }

    function createTop10Card(item, index, type='movie') {
      const title  = item.title || item.name || '';
      const poster = posterUrl(item.poster_path);
      const safeTitle = title.replace(/'/g,"&apos;");
      const thumb = poster
        ? `<img src="${poster}" alt="${safeTitle}" style="width:100%;height:100%;object-fit:cover;" loading="lazy">`
        : `${iconFallback(36)}`;
      return `
        <div class="top10-card" onclick="openMovieDetail(${item.id},'${type}')">
          <div class="top10-num">${index+1}</div>
          <div class="top10-thumb">${thumb}</div>
        </div>`;
    }

    function createProgressCard(item, type='movie') {
      const title  = item.title || item.name || '';
      const poster = item.backdrop_path ? posterUrl(item.backdrop_path, 'w500') : posterUrl(item.poster_path,'w342');
      const prog   = item._progress || 0;
      const safeTitle = title.replace(/'/g,"&apos;");
      const thumb = poster
        ? `<img src="${poster}" alt="${safeTitle}" style="width:100%;height:100%;object-fit:cover;" loading="lazy">`
        : `${iconFallback(36)}`;

      // Verifye si gen videyo lokal ki koresponn (matche egzak sèlman)
      const normalize = s => (s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
      const localV = LOCAL_VIDEOS.find(v => normalize(v.title) === normalize(title));
      const clickAction = localV
        ? (localV.type==='tv' && localV.seasons
            ? `openSeriesPage('${localV.id}')`
            : `openPlayer('${localV.archiveId||localV.driveId||localV.id}','${localV.title.replace(/'/g,"\\'")}','${localV.poster||''}','${localV.year}','${localV.rating}')`)
        : `openMovieDetail(${item.id},'${type}')`;

      return `
        <div class="progress-card" onclick="${clickAction}">
          <div class="progress-thumb">
            ${thumb}
            <div class="progress-bar-container">
              ${prog > 0 ? `<div class="progress-bar" style="width:${prog}%"></div>` : ""}
            </div>
          </div>
          <div class="progress-info">
            <div>
              <h4>${title}</h4>
              <span>${ICONS.clock(11)} ${prog > 0 ? prog + '% regardé' : 'Non démarré'}</span>
            </div>
            <span class="progress-resume-btn">${ICONS.play(11)} Reprendre</span>
          </div>
        </div>`;
    }


    // 
    // ── MOTÈ REKÒMANDASYON PÈSONALIZE — DOBERTO-FLIX ──
    // 

    // Map genre_ids → nom (TMDB standard)
    const GENRE_NAMES_MAP = {
      28:'Action',12:'Aventure',16:'Animation',35:'Comédie',80:'Crime',
      99:'Documentaire',18:'Drame',10751:'Famille',14:'Fantasy',36:'Histoire',
      27:'Horreur',10402:'Musique',9648:'Mystère',10749:'Romance',878:'Sci-Fi',
      10770:'Téléfilm',53:'Thriller',10752:'Guerre',37:'Western',
      10759:'Action & Adventure',10762:'Kids',10763:'News',10764:'Reality',
      10765:'Sci-Fi & Fantasy',10766:'Soap',10767:'Talk',10768:'War & Politics',
      10770:'Movies'
    };

    // Ekstrè preferans depi istwa ou
    function buildUserProfile() {
      const hist = JSON.parse(localStorage.getItem('dob_history') || '[]');
      const wl   = JSON.parse(localStorage.getItem('dob_watchlist') || '[]');
      const all  = [...hist, ...wl].slice(0, 40);
      if (!all.length) return null;

      // Konte genre frekilans
      const genreCounts  = {};
      const typeCounts   = { movie: 0, tv: 0 };
      const seenIds      = new Set(all.map(i => String(i.id)));

      all.forEach(item => {
        typeCounts[item.type || 'movie']++;
        (item.genre_ids || []).forEach(g => {
          genreCounts[g] = (genreCounts[g] || 0) + 1;
        });
      });

      // Tri genre pa frekilans — pran top 3
      const topGenres = Object.entries(genreCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(e => parseInt(e[0]));

      // Detèmine tip preferé
      const prefType = typeCounts.tv > typeCounts.movie ? 'tv' : 'movie';

      // Pran 2 dènye fim gade pou "similar"
      const recentIds = hist.slice(0, 2).map(h => ({ id: h.id, type: h.type || 'movie' }));

      return { topGenres, prefType, seenIds, recentIds, totalWatched: all.length };
    }

    // Fè query TMDB discover pou yon genre + tip
    async function fetchByGenre(genreId, type, page=1) {
      try {
        const endpoint = type === 'tv' ? '/discover/tv' : '/discover/movie';
        const params   = `&with_genres=${genreId}&sort_by=popularity.desc&vote_count.gte=50&page=${page}`;
        const data     = await tmdb(endpoint, params);
        return (data.results || []).map(m => ({ ...m, _reco_reason: genreId }));
      } catch(e) { return []; }
    }

    // Fè query TMDB similar pou yon fim/seri
    async function fetchSimilar(id, type) {
      try {
        const data = await tmdb(`/${type}/${id}/similar`);
        return (data.results || []).map(m => ({ ...m, _reco_similar: true }));
      } catch(e) { return []; }
    }

    // Limit ak dedoublemann
    function dedupe(arr, seenIds) {
      const seen = new Set(seenIds);
      const out  = [];
      for (const m of arr) {
        const k = String(m.id);
        if (!seen.has(k) && m.poster_path) {
          seen.add(k);
          out.push(m);
        }
      }
      return out;
    }

    // Fonksyon prensipal — chaje seksyon "Pou Ou"
    async function loadForYouSection() {
      const section  = document.getElementById('forYouSection');
      const row      = document.getElementById('forYouRow');
      const subtitle = document.getElementById('forYouSubtitle');
      if (!section || !row) return;

      const profile = buildUserProfile();
      if (!profile) {
        // Pa gen istwa — kache seksyon nan
        section.style.display = 'none';
        return;
      }

      // Montre seksyon ak skeleton
      section.style.display = 'block';
      row.innerHTML = Array(8).fill(0).map(() => `
        <div style="min-width:185px;max-width:185px;border-radius:8px;overflow:hidden;background:#1a1a1a;flex-shrink:0;">
          <div style="height:270px;background:linear-gradient(90deg,#1a1a1a 25%,#222 50%,#1a1a1a 75%);background-size:200%;animation:shimmer 1.5s infinite;"></div>
          <div style="padding:12px 14px;">
            <div style="height:12px;background:#222;border-radius:4px;margin-bottom:6px;animation:shimmer 1.5s infinite;"></div>
            <div style="height:10px;background:#1a1a1a;border-radius:4px;width:70%;animation:shimmer 1.5s infinite;"></div>
          </div>
        </div>`).join('');

      try {
        // Bati soutit — "Parce que vous avez regardé X, Y"
        const hist = JSON.parse(localStorage.getItem('dob_history') || '[]');
        const ref1 = hist[0]?.title || '';
        const ref2 = hist[1]?.title || '';
        if (subtitle) {
          if (ref1 && ref2) subtitle.textContent = `· parce que vous avez regardé "${ref1.slice(0,20)}" et "${ref2.slice(0,18)}"`;
          else if (ref1)    subtitle.textContent = `· parce que vous avez regardé "${ref1.slice(0,24)}"`;
          else              subtitle.textContent = '· basé sur vos préférences';
        }

        // Lanse appèl paralèl
        const calls = [];

        // 1) Similar pou 2 dènye fim gade
        profile.recentIds.forEach(r => calls.push(fetchSimilar(r.id, r.type)));

        // 2) Discover pou top 3 genre yo — melanje film ak seri selon preferans
        profile.topGenres.forEach((g, i) => {
          const t = i === 0 ? profile.prefType : (i === 1 ? 'movie' : 'tv');
          calls.push(fetchByGenre(g, t));
        });

        const results   = await Promise.all(calls);
        const flatAll   = results.flat();

        // Dedoublayaj + retire sa yo deja gade
        let recs = dedupe(flatAll, profile.seenIds);

        // Si pa ase — ajoute top rated menm genre
        if (recs.length < 8 && profile.topGenres[0]) {
          const bonus = await fetchByGenre(profile.topGenres[0], profile.prefType, 2);
          recs = dedupe([...recs, ...bonus], profile.seenIds);
        }

        // Limite a 18 kart + mel melanje
        recs = recs.slice(0, 18);

        if (!recs.length) {
          section.style.display = 'none';
          return;
        }

        // Ajoute label rezon sou kart yo
        row.innerHTML = recs.map(m => {
          const type = m.media_type || (m.title ? 'movie' : 'tv');
          const card = createMovieCard(m, type);
          return card;
        }).join('');

        // Cache genre tip nan subtitle si yo disponib
        if (profile.topGenres.length && subtitle && !ref1) {
          const gName = GENRE_NAMES_MAP[profile.topGenres[0]] || '';
          if (gName) subtitle.textContent = `· baze sou ${gName}`;
        }

      } catch(e) {
        console.warn('forYou load error:', e);
        section.style.display = 'none';
      }
    }

    // Pou bouton "Voir plus"
    async function loadForYouPage(page=1) {
      const profile = buildUserProfile();
      if (!profile || !profile.topGenres[0]) return '';
      try {
        const endpoint = profile.prefType === 'tv' ? '/discover/tv' : '/discover/movie';
        const data = await tmdb(endpoint, `&with_genres=${profile.topGenres[0]}&sort_by=popularity.desc&vote_count.gte=50&page=${page}`);
        return (data.results || [])
          .filter(m => m.poster_path && !profile.seenIds.has(String(m.id)))
          .map(m => createMovieCard(m, profile.prefType))
          .join('');
      } catch(e) { return ''; }
    }

    // 

    // ─── LOAD SECTIONS ───
    async function loadSection(elId, data, type='movie', builder=createMovieCard) {
      const el = document.getElementById(elId);
      if (!el) return;
      el.innerHTML = skeletonCards();
      await new Promise(r => setTimeout(r, 300)); // laisser skeleton apparaître
      el.innerHTML = data.map(m => builder(m, type)).join('');
    }

    let _moviesLoading = false;
    async function loadMovies() {
      if (_moviesLoading) return;
      _moviesLoading = true;
      // Static TMDB genre map for hero pills
      window._tmdbGenres = window._tmdbGenres || {
        28:'Action',12:'Adventure',16:'Animation',35:'Comedy',80:'Crime',
        99:'Documentary',18:'Drama',10751:'Family',14:'Fantasy',36:'History',
        27:'Horror',10402:'Music',9648:'Mystery',10749:'Romance',878:'Sci-Fi',
        53:'Thriller',10752:'War',37:'Western',10759:'Action & Adventure',
        10765:'Sci-Fi & Fantasy',10768:'War & Politics',10766:'Soap',
        10767:'Talk',10763:'News',10764:'Reality'
      };
      // Skeleton pou akèy dinamik (API) la
      const apiHomeEl = document.getElementById('apiHomeRows');
      if (apiHomeEl) {
        apiHomeEl.innerHTML = Array(4).fill(
          `<div class="content-section"><div class="movies-row">${skeletonCards(8)}</div></div>`
        ).join('');
      }

      try {
        if (!DEMO_MODE) {
          // Race contre timeout 10s - si API lent, bascule DEMO_MODE
          const apiTimeout = new Promise((_, rej) => setTimeout(() => rej(new Error('api_timeout')), 10000));
          await Promise.race([
            renderApiHomeRows(),
            apiTimeout.then(() => { throw new Error('api_timeout'); })
          ]);
        } else {
          renderDemoHomeRows();
        }
      } catch(err) {
        console.error('API Error (premye chajman):', err);
        DEMO_MODE = true;
        renderDemoHomeRows();
      }

      hideSplash(); // Sèlman lè akèy la rann — splash la rete pandan API a ap chaje
      _moviesLoading = false; // reset pou kite rechaje si nesesè
    }

    // ─── TENDANCES ROW (TMDB) ───
    let _fhfTrendingPage = 1;
    let _fhfTrendingItems = [];

    async function loadFhfTrendingRow(reset) {
      const el = document.getElementById('fhfTrendingRow');
      if (!el) return;
      if (reset) { _fhfTrendingPage = 1; _fhfTrendingItems = []; el.innerHTML = skeletonCards ? skeletonCards() : ''; }
      else if (_fhfTrendingPage === 1) { el.innerHTML = skeletonCards ? skeletonCards() : ''; }

      try {
        const data = DEMO_MODE
          ? { results: DEMO_MOVIES }
          : await tmdb('/trending/all/week');
        const items = (data && data.results) ? data.results : [];
        if (!items.length) {
          const sec = document.getElementById('fhfTrendingSection');
          if (sec) sec.style.display = 'none';
          return;
        }
        _fhfTrendingItems = items;
        const html = items.slice(0, 12).map(m => createMovieCard(m, m.media_type || 'movie')).join('');
        revealSection('fhfTrendingRow', html);
      } catch(e) {
        console.warn('Tendances row error:', e);
        const sec = document.getElementById('fhfTrendingSection');
        if (sec) sec.style.display = 'none';
      }
    }

    // Bouton "Voir plus" — chaje 12 item swivan depi cache
    async function loadFhfTrendingMore() {
      const el = document.getElementById('fhfTrendingRow');
      if (!el) return;
      if (!_fhfTrendingItems.length) {
        showMorePage('Tendances', 'Tendances', async (p) => {
          const d = DEMO_MODE ? { results: DEMO_MOVIES } : await tmdb('/trending/all/week', '&page=' + p);
          return (d.results || []).map(m => createMovieCard(m, m.media_type || 'movie')).join('');
        });
        return;
      }
      _fhfTrendingPage++;
      const start = (_fhfTrendingPage - 1) * 12;
      const slice = _fhfTrendingItems.slice(start, start + 12);
      if (!slice.length) { _fhfTrendingPage = 1; loadFhfTrendingRow(true); return; }
      const html = slice.map(m => createMovieCard(m, m.media_type || 'movie')).join('');
      el.insertAdjacentHTML('beforeend', html);
    }

    // ─── ANIME SECTION ───
    // ─── CONTINUER À REGARDER — VRÈ DONE ───
    async function loadContinueWatchingSection() {
      const el = document.getElementById('continueWatching');
      if (!el) return;

      // 1) Eseye chaje depi Supabase si itilizatè konekte
      const token = getToken();
      const user  = JSON.parse(localStorage.getItem('currentUser') || '{}');

      if (token && user.email) {
        try {
          const rows = await fetch(
            `${SUPABASE_URL}/rest/v1/watch_history?user_email=eq.${encodeURIComponent(user.email)}&order=watched_at.desc&limit=10`,
            { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + token } }
          ).then(r => r.json());

          if (Array.isArray(rows) && rows.length > 0) {
            const cards = rows.map(d => {
              const m = {
                id: d.movie_id,
                title: d.movie_title,
                name: d.movie_title,
                poster_path: d.poster_path || '',
                _progress: d.watch_percent || 0,
              };
              return createProgressCard(m, d.movie_type || 'movie');
            });
            revealSection('continueWatching', cards.join(''));
            return;
          }
        } catch(e) {}
      }

      // 2) Fallback: localStorage
      const hist = JSON.parse(localStorage.getItem('dob_history') || '[]');
      if (hist.length > 0) {
        const cards = hist.slice(0, 8).map(d => {
          const m = {
            id: d.id,
            title: d.title,
            name: d.title,
            poster_path: d.posterPath || '',
            _progress: d.watchPercent || 0,
          };
          return createProgressCard(m, d.type || 'movie');
        });
        revealSection('continueWatching', cards.join(''));
        return;
      }

      // 3) Pa gen istwa — kache seksyon an
      // Hide the full content-section block (including title)
      const section = el.closest('.content-section') || el.closest('section') || el.parentElement;
      if (section) section.style.display = 'none';
    }
    // ─── FIN CONTINUER À REGARDER ───

    async function loadAnimeSection() {
      const el = document.getElementById('animeRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: DEMO_SERIES.filter(m => m.genre_ids && m.genre_ids.includes(16)) }
          : await tmdb('/discover/tv', '&with_genres=16&with_origin_country=JP&sort_by=popularity.desc');
        const list = data.results.length ? data.results : DEMO_SERIES;
        revealSection('animeRow', list.slice(0, 12).map(m => createMovieCard(m, 'tv')).join(''));
      } catch(e) {
        revealSection('animeRow', DEMO_SERIES.map(m => createMovieCard(m, 'tv')).join(''));
      }
    }

    var _animePage = 1;
    async function loadMoreAnime() {
      const el = document.getElementById('animeRow');
      if (!el) return;
      _animePage++;
      try {
        const data = DEMO_MODE
          ? { results: demoByGenre([16], DEMO_SERIES) }
          : await tmdb('/discover/tv', '&with_genres=16&with_origin_country=JP&sort_by=popularity.desc&page=' + _animePage);
        const list = data.results.length ? data.results : DEMO_SERIES;
        el.insertAdjacentHTML('beforeend', list.slice(0, 12).map(m => createMovieCard(m, 'tv')).join(''));
      } catch(e) {}
    }

    // ─── DRAMA SECTION — K-Drama apa, C-Drama apa ───
    async function loadDramaSection() {
      var kEl = document.getElementById('kDramaRow');
      var cEl = document.getElementById('cDramaRow');
      if (kEl) kEl.innerHTML = skeletonCards();
      if (cEl) cEl.innerHTML = skeletonCards();
      try {
        const [kDrama, cDrama] = DEMO_MODE
          ? [{ results: demoByCountry('KR', DEMO_SERIES) }, { results: demoByCountry('CN', DEMO_SERIES) }]
          : await Promise.all([
              tmdb('/discover/tv', '&with_genres=18&with_origin_country=KR&sort_by=popularity.desc'),
              tmdb('/discover/tv', '&with_genres=18&with_origin_country=CN&sort_by=popularity.desc')
            ]);
        const kr = (kDrama.results||[]).filter(m=>m.poster_path).slice(0,12);
        const cn = (cDrama.results||[]).filter(m=>m.poster_path).slice(0,12);
        revealSection('kDramaRow', kr.length ? kr.map(m=>createMovieCard(m,'tv')).join('') : DEMO_SERIES.map(m=>createMovieCard(m,'tv')).join(''));
        setTimeout(()=>revealSection('cDramaRow', cn.length ? cn.map(m=>createMovieCard(m,'tv')).join('') : DEMO_SERIES.map(m=>createMovieCard(m,'tv')).join('')), 200);
      } catch(e) {
        if(kEl) revealSection('kDramaRow', demoByCountry('KR', DEMO_SERIES).map(m=>createMovieCard(m,'tv')).join(''));
        if(cEl) revealSection('cDramaRow', demoByCountry('CN', DEMO_SERIES).map(m=>createMovieCard(m,'tv')).join(''));
      }
    }

    // ─── POPULAR NOLLYWOOD SECTION ───
    async function loadNollywoodSection() {
      const el = document.getElementById('nollywoodRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: demoByCountry('NG') }
          : await tmdb('/discover/movie', '&with_origin_country=NG&sort_by=popularity.desc&vote_count.gte=5');
        const movies = (data.results || DEMO_MOVIES).filter(m => m.poster_path).slice(0, 14);
        revealSection('nollywoodRow', (movies.length ? movies : DEMO_MOVIES).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {
        revealSection('nollywoodRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }

    // ─── TRENDING MOVIE SECTION ───
    async function loadTrendingMovieSection() {
      const el = document.getElementById('trendingMovieRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: DEMO_MOVIES }
          : await tmdb('/trending/movie/week', '');
        const movies = (data.results || DEMO_MOVIES).filter(m => m.poster_path).slice(0, 14);
        revealSection('trendingMovieRow', (movies.length ? movies : DEMO_MOVIES).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {
        revealSection('trendingMovieRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }

    // ─── 2026 NOLLYWOOD MOVIE SECTION ───
    async function loadNollywood2026Section() {
      const el = document.getElementById('nollywood2026Row');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: demoByCountry('NG') }
          : await tmdb('/discover/movie', '&with_origin_country=NG&primary_release_year=2026&sort_by=popularity.desc');
        const movies = (data.results || []).filter(m => m.poster_path).slice(0, 14);
        if (movies.length) {
          revealSection('nollywood2026Row', movies.map(m => createMovieCard(m, 'movie')).join(''));
        } else {
          const sec = document.getElementById('nollywood2026Section');
          if (sec) sec.style.display = 'none';
        }
      } catch(e) {
        const sec = document.getElementById('nollywood2026Section');
        if (sec) sec.style.display = 'none';
      }
    }

    var _dramaPage = 1;
    async function loadMoreDrama() {
      const el = document.getElementById('dramaRow');
      if (!el) return;
      _dramaPage++;
      try {
        const [cDrama, kDrama] = await Promise.all([
          tmdb('/discover/tv', '&with_genres=18&with_origin_country=CN&sort_by=popularity.desc&page=' + _dramaPage),
          tmdb('/discover/tv', '&with_genres=18&with_origin_country=KR&sort_by=popularity.desc&page=' + _dramaPage)
        ]);
        const cn = (cDrama.results || []).slice(0, 8);
        const kr = (kDrama.results || []).slice(0, 8);
        const merged = [];
        const maxLen = Math.max(cn.length, kr.length);
        for (let i = 0; i < maxLen; i++) {
          if (cn[i]) merged.push(cn[i]);
          if (kr[i]) merged.push(kr[i]);
        }
        if (merged.length) el.insertAdjacentHTML('beforeend', merged.map(m => createMovieCard(m, 'tv')).join(''));
      } catch(e) {}
    }

    // ─── HORROR SECTION ───
    async function initHorrorSection() {
      try {
        const data = DEMO_MODE
          ? { results: demoByGenre([27]) }
          : await tmdb('/discover/movie', '&with_genres=27&sort_by=popularity.desc&vote_count.gte=100');
        revealSection('horrorRow', (data.results || []).slice(0, 14).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {
        revealSection('horrorRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }

    var _horrorPage = 1;
    async function loadMoreHorror() {
      const el = document.getElementById('horrorRow');
      if (!el) return;
      _horrorPage++;
      try {
        const data = await tmdb('/discover/movie', '&with_genres=27&sort_by=popularity.desc&vote_count.gte=100&page=' + _horrorPage);
        if (data.results && data.results.length) {
          el.insertAdjacentHTML('beforeend', data.results.slice(0, 14).map(m => createMovieCard(m, 'movie')).join(''));
        }
      } catch(e) {}
    }

    // ─── FIGHTERS ON SCREEN ───
    async function initFightersSection() {
      const el = document.getElementById('fightersRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: demoByGenre([28]) }
          : await tmdb('/discover/movie', '&with_genres=28&sort_by=popularity.desc&vote_count.gte=200');
        revealSection('fightersRow', (data.results || DEMO_MOVIES).slice(0, 14).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {
        revealSection('fightersRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }

    var _fightersPage = 1;
    async function loadMoreFighters() {
      const el = document.getElementById('fightersRow');
      if (!el) return;
      _fightersPage++;
      try {
        const data = await tmdb('/discover/movie', '&with_genres=28&sort_by=popularity.desc&vote_count.gte=200&page=' + _fightersPage);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0, 14).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {}
    }

    // ─── SÉRIES COURTES (mini-séries) ───
    async function initShortSeriesSection() {
      const el = document.getElementById('shortSeriesRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: DEMO_SERIES.filter(m => m._miniseries) }
          : await tmdb('/discover/tv', '&sort_by=popularity.desc&with_type=2&vote_count.gte=50');
        const list = (data.results || DEMO_SERIES).filter(m => m.poster_path).slice(0, 14);
        revealSection('shortSeriesRow', (list.length ? list : DEMO_SERIES).map(m => createMovieCard(m, 'tv')).join(''));
      } catch(e) {
        revealSection('shortSeriesRow', DEMO_SERIES.map(m => createMovieCard(m, 'tv')).join(''));
      }
    }

    var _shortSeriesPage = 1;
    async function loadMoreShortSeries() {
      const el = document.getElementById('shortSeriesRow');
      if (!el) return;
      _shortSeriesPage++;
      try {
        const data = await tmdb('/discover/tv', '&sort_by=popularity.desc&with_type=2&vote_count.gte=50&page=' + _shortSeriesPage);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0, 14).map(m => createMovieCard(m, 'tv')).join(''));
      } catch(e) {}
    }

    // ─── FUNNY CARTOONS & KIDS COMEDY ───
    async function initKidsSection() {
      const el = document.getElementById('kidsRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const [movies, series] = DEMO_MODE
          ? [{ results: demoByGenre([16,35]) }, { results: demoByGenre([16], DEMO_SERIES) }]
          : await Promise.all([
              tmdb('/discover/movie', '&with_genres=16,35&sort_by=popularity.desc&certification_country=US&certification.lte=G'),
              tmdb('/discover/tv', '&with_genres=16,35&sort_by=popularity.desc&with_origin_country=US')
            ]);
        const combined = [
          ...(movies.results || []).slice(0, 7).map(m => ({...m, _mediaType: 'movie'})),
          ...(series.results || []).slice(0, 7).map(m => ({...m, _mediaType: 'tv'}))
        ].filter(m => m.poster_path);
        revealSection('kidsRow', (combined.length ? combined : DEMO_MOVIES).map(m => createMovieCard(m, m._mediaType || 'movie')).join(''));
      } catch(e) {
        revealSection('kidsRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }

    var _kidsPage = 1;
    async function loadMoreKids() {
      const el = document.getElementById('kidsRow');
      if (!el) return;
      _kidsPage++;
      try {
        const data = await tmdb('/discover/movie', '&with_genres=16,35&sort_by=popularity.desc&page=' + _kidsPage);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0, 14).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {}
    }

    // ─── Build a single upcoming card (shared by home row + full calendar) ───
    function buildUpcomingCard(m) {
      const raw   = m.release_date || m.first_air_date || '';
      let dateTag = '';
      if (raw) {
        const d = new Date(raw + 'T00:00:00');
        const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        dateTag = `<div data-full-date="${raw}" style="position:absolute;top:8px;left:8px;background:linear-gradient(135deg,#00c6ff,#0072ff);color:white;font-size:11px;font-weight:800;padding:4px 8px;border-radius:8px;line-height:1.2;text-align:center;z-index:2">
          <div>${months[d.getMonth()]}</div><div style="font-size:15px">${d.getDate()}</div>
        </div>`;
      }
      const title = m.title||m.name||'';
      const year   = raw ? raw.slice(0,4) : '—';
      const rating = m.vote_average ? m.vote_average.toFixed(1) : '—';
      const mediaType = m._type === 'tv' ? 'tv' : 'movie';
      const poster = m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : '';
      const typeBadge = m._type === 'tv' ? `<span style="position:absolute;top:8px;right:8px;background:rgba(0,0,0,0.65);color:#aaa;font-size:9px;font-weight:700;padding:3px 7px;border-radius:6px;z-index:2;letter-spacing:.5px">SÉRIE</span>` : '';
      // Deterministic "booked" count based on TMDB id, so it doesn't change on every render
      const seed = (m.id||0) % 15000 + 3000;
      // data-tmdb-id/data-media-type/etc. tou pèmèt hover-preview trailer (desktop) travay otomatikman sou kart sa yo
      return `<div class="movie-card" data-tmdb-id="${m.id}" data-media-type="${mediaType}" data-title="${title.replace(/"/g,'&quot;')}" data-year="${year}" data-rating="${rating}" style="flex-shrink:0;width:140px">
        <div class="card-thumb" onclick="playUpcomingTrailer(this)" style="position:relative;overflow:hidden;cursor:pointer">
          <img src="${poster}" alt="${title}" style="width:100%;height:210px;object-fit:cover;display:block" onerror="this.style.display='none'">
          ${dateTag}
          ${typeBadge}
          <div class="card-overlay"><div class="play-circle">▶</div></div>
          <div style="position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,rgba(0,0,0,0.85));padding:20px 8px 8px">
            <div style="color:rgba(255,100,100,0.9);font-size:11px;font-weight:700">🔥 ${seed.toLocaleString()} booked</div>
          </div>
        </div>
        <div class="card-info">
          <h4 style="font-size:12px">${title}</h4>
          <div class="rappel-btn" data-id="${m.id}" data-title="${title.replace(/"/g,'&quot;')}" onclick="toggleRappel(this)" style="color:#00c6ff;font-size:11px;font-weight:600;margin-top:4px;cursor:pointer">☰+ Rappel!</div>
          <div onclick="playUpcomingTrailer(this)" style="color:#e50914;font-size:11px;font-weight:600;margin-top:4px;cursor:pointer">🎬 Trailer</div>
        </div>
      </div>`;
    }

    // Chèche trailer/teaser YouTube TMDB pou yon tit k ap vini epi ouvè l nan modal trailer ki deja egziste a
    window.playUpcomingTrailer = async function(el) {
      const card = el.closest ? el.closest('.movie-card') : null;
      if (!card) return;
      const id    = card.dataset.tmdbId;
      const type  = card.dataset.mediaType || 'movie';
      const title = card.dataset.title || '';
      if (!id) return;
      try {
        const videos = DEMO_MODE ? { results: [] } : await tmdb(`/${type}/${id}/videos`);
        const vids = videos.results || [];
        const clip = vids.find(v => v.site === 'YouTube' && v.type === 'Trailer' && (v.official === true || v.official === undefined))
                  || vids.find(v => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser'))
                  || vids.find(v => v.site === 'YouTube');
        if (clip) {
          openTrailerModal(clip.key, title);
        } else if (typeof showToast === 'function') {
          showToast(`Trailer pas encore disponible pour "${title}"`);
        }
      } catch(e) {
        if (typeof showToast === 'function') showToast('Erreur réseau — réessayez');
      }
    };

    // ─── UPCOMING CALENDAR ───
    async function initUpcomingSection() {
      const el = document.getElementById('upcomingRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth()+1).padStart(2,'0');
        const dd = String(today.getDate()).padStart(2,'0');
        const dateFrom = `${yyyy}-${mm}-${dd}`;
        const dateTo   = `${yyyy}-12-31`;
        const [movies, series] = DEMO_MODE
          ? [{ results: DEMO_MOVIES }, { results: DEMO_SERIES }]
          : await Promise.all([
              tmdb('/discover/movie', `&primary_release_date.gte=${dateFrom}&primary_release_date.lte=${dateTo}&sort_by=primary_release_date.asc&vote_count.gte=0`),
              tmdb('/discover/tv',    `&first_air_date.gte=${dateFrom}&first_air_date.lte=${dateTo}&sort_by=first_air_date.asc`)
            ]);
        const seen = new Set();
        const combined = [
          ...(movies.results||[]).map(m=>({...m,_type:'movie'})),
          ...(series.results||[]).map(m=>({...m,_type:'tv'}))
        ].filter(m=>{
          if (!m.poster_path) return false;
          const key = m._type + '_' + m.id;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
         .sort((a,b)=>{
           const da=a.release_date||a.first_air_date||'9999';
           const db=b.release_date||b.first_air_date||'9999';
           return da.localeCompare(db);
         })
         .slice(0,14);

        const html = (combined.length ? combined : DEMO_MOVIES).map(buildUpcomingCard).join('');
        revealSection('upcomingRow', html);
      } catch(e) {
        revealSection('upcomingRow', DEMO_MOVIES.map(m => createMovieCard(m,'movie')).join(''));
      }
    }

    // ─── Full Upcoming Calendar page (Voir tout) ───
    window.showUpcomingCalendar = async function() {
      const page = document.createElement('div');
      page.id = 'upcomingCalendarPage';
      page.style.cssText = `position:fixed;inset:0;z-index:99999;background:#0a0a0a;overflow-y:auto;-webkit-overflow-scrolling:touch;`;
      page.innerHTML = `
        <div style="padding:0 0 60px">
          <div style="position:sticky;top:0;z-index:10;background:rgba(10,10,10,0.95);backdrop-filter:blur(12px);
            border-bottom:1px solid rgba(255,255,255,0.07);padding:14px 16px;
            display:flex;align-items:center;gap:14px;">
            <button onclick="document.getElementById('upcomingCalendarPage').remove()"
              style="width:36px;height:36px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);
              border-radius:8px;color:white;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            </button>
            <h2 style="color:white;font-family:'Bebas Neue',sans-serif;font-size:24px;letter-spacing:2px;margin:0;flex:1">Upcoming Calendar</h2>
          </div>
          <div id="upcomingCalendarGrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:16px"></div>
          <div style="padding:0 16px 20px;text-align:center">
            <button id="upcomingCalendarLoadBtn" onclick="loadMoreUpcomingCalendar()"
              style="background:rgba(229,9,20,0.12);border:1px solid rgba(229,9,20,0.35);color:#e50914;
              padding:12px 32px;border-radius:8px;font-family:'DM Sans',sans-serif;font-size:13px;
              font-weight:700;cursor:pointer;letter-spacing:0.5px;width:100%;max-width:300px;">
              Charger plus
            </button>
          </div>
        </div>`;
      document.body.appendChild(page);

      window._upcomingCalSeen = new Set();
      window._upcomingCalPage = 1;
      await loadMoreUpcomingCalendar();
    };

    window.loadMoreUpcomingCalendar = async function() {
      const grid = document.getElementById('upcomingCalendarGrid');
      const btn  = document.getElementById('upcomingCalendarLoadBtn');
      if (!grid) return;
      if (btn) { btn.textContent = 'Chargement…'; btn.disabled = true; }
      try {
        const p = window._upcomingCalPage || 1;
        const today = new Date().toISOString().slice(0,10);
        const [movies, series] = await Promise.all([
          tmdb('/discover/movie', `&primary_release_date.gte=${today}&sort_by=primary_release_date.asc&page=${p}`),
          tmdb('/discover/tv', `&first_air_date.gte=${today}&sort_by=first_air_date.asc&page=${p}`)
        ]);
        const seen = window._upcomingCalSeen;
        const combined = [
          ...(movies.results||[]).map(m=>({...m,_type:'movie'})),
          ...(series.results||[]).map(m=>({...m,_type:'tv'}))
        ].filter(m=>{
          if (!m.poster_path) return false;
          const key = m._type + '_' + m.id;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
         .sort((a,b)=>{
           const da=a.release_date||a.first_air_date||'9999';
           const db=b.release_date||b.first_air_date||'9999';
           return da.localeCompare(db);
         });

        if (!combined.length && p > 1) {
          if (btn) { btn.textContent = 'Plus rien à charger'; btn.disabled = true; }
          return;
        }
        const html = combined.map(buildUpcomingCard).join('');
        grid.insertAdjacentHTML('beforeend', html);
        grid.querySelectorAll('.movie-card').forEach(c => {
          c.style.width = ''; c.style.minWidth = ''; c.style.flexShrink = '';
        });
        window._upcomingCalPage = p + 1;
        if (btn) { btn.textContent = 'Charger plus'; btn.disabled = false; }
      } catch(e) {
        if (btn) { btn.textContent = 'Charger plus'; btn.disabled = false; }
      }
    };

    var _upcomingPage = 1;
    async function loadMoreUpcoming() {
      const el = document.getElementById('upcomingRow');
      if (!el) return;
      _upcomingPage++;
      try {
        const today = new Date().toISOString().slice(0,10);
        const data = await tmdb('/discover/movie', `&primary_release_date.gte=${today}&sort_by=primary_release_date.asc&page=${_upcomingPage}`);
        if (data.results && data.results.length) {
          const html = data.results.slice(0,14).map(m => createMovieCard(m,'movie')).join('');
          el.insertAdjacentHTML('beforeend', html);
        }
      } catch(e) {}
    }

    // ─── ZONE DE COMBAT · SHORTS ───
    async function initCombatShortsSection() {
      const el = document.getElementById('combatShortsRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: demoByGenre([28]) }
          : await tmdb('/discover/movie', '&with_genres=28&sort_by=popularity.desc&vote_count.gte=50&with_runtime.lte=60');
        const list = (data.results||DEMO_MOVIES).filter(m=>m.poster_path).slice(0,14);
        revealSection('combatShortsRow', (list.length?list:DEMO_MOVIES).map(m=>{
          const title = m.title||m.name||'';
          const poster = m.poster_path?`https://image.tmdb.org/t/p/w342${m.poster_path}`:'';
          return `<div class="movie-card" onclick="openMovieDetail(${m.id},'movie')" style="flex-shrink:0;width:140px">
            <div class="card-thumb" style="position:relative;overflow:hidden">
              <img src="${poster}" alt="${title}" style="width:100%;height:210px;object-fit:cover;display:block" onerror="this.style.display='none'">
              <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.25)">
                <div style="width:44px;height:44px;background:rgba(0,0,0,0.65);border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid rgba(255,255,255,0.7)">
                  <span style="color:white;font-size:18px;margin-left:3px">▶</span>
                </div>
              </div>
              <span class="card-hd">HD</span>
            </div>
            <div class="card-info"><h4 style="font-size:12px">${title}</h4></div>
          </div>`;
        }).join(''));
      } catch(e) {
        revealSection('combatShortsRow', DEMO_MOVIES.map(m=>createMovieCard(m,'movie')).join(''));
      }
    }

    var _combatPage = 1;
    async function loadMoreCombatShorts() {
      const el = document.getElementById('combatShortsRow');
      if (!el) return;
      _combatPage++;
      try {
        const data = await tmdb('/discover/movie', `&with_genres=28&sort_by=popularity.desc&vote_count.gte=50&page=${_combatPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── ANIME [ENGLISH DUBBED] ───
    async function initAnimeDubbedSection() {
      const el = document.getElementById('animeDubbedRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        // Anime popilè ki gen done angle — itilize with_original_language=ja + trie pa popilè
        const data = DEMO_MODE
          ? { results: DEMO_SERIES.filter(m => m.genre_ids && m.genre_ids.includes(16)) }
          : await tmdb('/discover/tv', '&with_genres=16&with_original_language=ja&sort_by=popularity.desc&vote_count.gte=100');
        const list = (data.results || []).filter(m => m.poster_path).slice(0, 14);
        const html = (list.length ? list : DEMO_SERIES).map(m => {
          const title = m.title || m.name || '';
          const poster = m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : '';
          const safeTitle = title.replace(/'/g,"&apos;");
          return `<div class="movie-card" onclick="openMovieDetail(${m.id},'tv')" style="flex-shrink:0">
            <div class="card-thumb" style="position:relative;overflow:hidden">
              ${poster ? `<img src="${poster}" alt="${safeTitle}" style="width:100%;height:270px;object-fit:cover;display:block" loading="lazy" onerror="this.style.display='none'">` : ''}
              <span class="card-hd" style="background:#1a6fff;color:white;border:none;font-size:9px;letter-spacing:0.5px">English</span>
              <span class="card-genre-tag">Anime</span>
              <div class="card-overlay"><div class="play-circle">▶</div></div>
            </div>
            <div class="card-info">
              <h4 title="${safeTitle}">${title}</h4>
              <div class="card-meta"><span class="rating"> ${m.vote_average ? m.vote_average.toFixed(1) : '—'}</span></div>
            </div>
          </div>`;
        }).join('');
        revealSection('animeDubbedRow', html);
      } catch(e) {
        revealSection('animeDubbedRow', DEMO_SERIES.map(m => createMovieCard(m,'tv')).join(''));
      }
    }

    var _animeDubbedPage = 1;
    async function loadMoreAnimeDubbed() {
      const el = document.getElementById('animeDubbedRow');
      if (!el) return;
      _animeDubbedPage++;
      try {
        const data = await tmdb('/discover/tv', `&with_genres=16&with_original_language=ja&sort_by=popularity.desc&vote_count.gte=100&page=${_animeDubbedPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'tv')).join(''));
      } catch(e) {}
    }

    // ─── ROMANCE SECTION ───
    async function initRomanceSection() {
      const el = document.getElementById('romanceRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: demoByGenre([10749]) }
          : await tmdb('/discover/movie', '&with_genres=10749&sort_by=popularity.desc&vote_count.gte=100');
        const list = (data.results || []).filter(m => m.poster_path).slice(0, 14);
        const html = (list.length ? list : DEMO_MOVIES).map(m => {
          const title = m.title || m.name || '';
          const poster = m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : '';
          const safeTitle = title.replace(/'/g,"&apos;");
          const year = (m.release_date || '').slice(0, 4) || '—';
          const rating = m.vote_average ? m.vote_average.toFixed(1) : '—';
          return `<div class="movie-card" onclick="openMovieDetail(${m.id},'movie')" style="flex-shrink:0">
            <div class="card-thumb" style="position:relative;overflow:hidden;border-radius:10px">
              ${poster ? `<img src="${poster}" alt="${safeTitle}" style="width:100%;height:270px;object-fit:cover;display:block;border-radius:10px" loading="lazy" onerror="this.style.display='none'">` : '<div style="width:100%;height:270px;background:linear-gradient(135deg,#3d1530,#7a1040);display:flex;align-items:center;justify-content:center;font-size:44px">💕</div>'}
              <span class="card-hd" style="background:rgba(229,9,20,0.85)">HD</span>
              <span class="card-genre-tag">Romance</span>
              <div class="card-overlay"><div class="play-circle">▶</div></div>
            </div>
            <div class="card-info">
              <h4 title="${safeTitle}">${title}</h4>
              <div class="card-meta"><span class="rating"> ${rating}</span><span class="dot">•</span><span>${year}</span></div>
            </div>
          </div>`;
        }).join('');
        revealSection('romanceRow', html);
      } catch(e) {
        revealSection('romanceRow', DEMO_MOVIES.map(m => createMovieCard(m,'movie')).join(''));
      }
    }

    var _romancePage = 1;
    async function loadMoreRomance() {
      const el = document.getElementById('romanceRow');
      if (!el) return;
      _romancePage++;
      try {
        const data = await tmdb('/discover/movie', `&with_genres=10749&sort_by=popularity.desc&vote_count.gte=100&page=${_romancePage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── HOT SHORT TV ───
    async function initHotShortTVSection() {
      const el = document.getElementById('hotShortTVRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: demoByCountry('KR', DEMO_SERIES) }
          : await tmdb('/discover/tv', '&sort_by=popularity.desc&with_type=2&vote_count.gte=20&with_original_language=en|ko|zh');
        const list = (data.results || DEMO_SERIES).filter(m => m.poster_path).slice(0, 14);
        revealSection('hotShortTVRow', (list.length ? list : DEMO_SERIES).map(m => createMovieCard(m, 'tv')).join(''));
      } catch(e) {
        revealSection('hotShortTVRow', DEMO_SERIES.map(m => createMovieCard(m, 'tv')).join(''));
      }
    }
    var _hotShortTVPage = 1;
    async function loadMoreHotShortTV() {
      const el = document.getElementById('hotShortTVRow');
      if (!el) return;
      _hotShortTVPage++;
      try {
        const data = await tmdb('/discover/tv', `&sort_by=popularity.desc&with_type=2&vote_count.gte=20&page=${_hotShortTVPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'tv')).join(''));
      } catch(e) {}
    }

    // ─── FANTASY WORLD ───
    async function initFantasyWorldSection() {
      const el = document.getElementById('fantasyWorldRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: demoByGenre([14]) }
          : await tmdb('/discover/movie', '&with_genres=14&sort_by=popularity.desc&vote_count.gte=200');
        const list = (data.results || DEMO_MOVIES).filter(m => m.poster_path).slice(0, 14);
        revealSection('fantasyWorldRow', (list.length ? list : DEMO_MOVIES).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {
        revealSection('fantasyWorldRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _fantasyWorldPage = 1;
    async function loadMoreFantasyWorld() {
      const el = document.getElementById('fantasyWorldRow');
      if (!el) return;
      _fantasyWorldPage++;
      try {
        const data = await tmdb('/discover/movie', `&with_genres=14&sort_by=popularity.desc&vote_count.gte=200&page=${_fantasyWorldPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── LIVE-ACTION ANIMATED FANTASY ───
    async function initLiveActionFantasySection() {
      const el = document.getElementById('liveActionFantasyRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const [mov, ser] = DEMO_MODE
          ? [{ results: demoByGenre([14,16]) }, { results: demoByGenre([16], DEMO_SERIES) }]
          : await Promise.all([
              tmdb('/discover/movie', '&with_genres=14,16&sort_by=popularity.desc&vote_count.gte=100'),
              tmdb('/discover/tv', '&with_genres=10765,16&sort_by=popularity.desc&vote_count.gte=50')
            ]);
        const combined = [
          ...(mov.results || []).slice(0, 7).map(m => ({...m, _mediaType: 'movie'})),
          ...(ser.results || []).slice(0, 7).map(m => ({...m, _mediaType: 'tv'}))
        ].filter(m => m.poster_path);
        revealSection('liveActionFantasyRow', (combined.length ? combined : DEMO_MOVIES).map(m => createMovieCard(m, m._mediaType || 'movie')).join(''));
      } catch(e) {
        revealSection('liveActionFantasyRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _liveActionFantasyPage = 1;
    async function loadMoreLiveActionFantasy() {
      const el = document.getElementById('liveActionFantasyRow');
      if (!el) return;
      _liveActionFantasyPage++;
      try {
        const data = await tmdb('/discover/movie', `&with_genres=14,16&sort_by=popularity.desc&vote_count.gte=100&page=${_liveActionFantasyPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── ZOMBIES ATTACKING! ───
    async function initZombiesSection() {
      const el = document.getElementById('zombiesRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const [mov, ser] = DEMO_MODE
          ? [{ results: demoByKeyword('zombie') }, { results: DEMO_SERIES }]
          : await Promise.all([
              tmdb('/discover/movie', '&with_keywords=12377&sort_by=popularity.desc&vote_count.gte=20'),
              tmdb('/discover/tv', '&with_keywords=12377&sort_by=popularity.desc&vote_count.gte=10')
            ]);
        const seen = new Set();
        const combined = [
          ...(mov.results || []).map(m => ({...m, _mediaType: 'movie'})),
          ...(ser.results || []).map(m => ({...m, _mediaType: 'tv'}))
        ].filter(m => {
          if (!m.poster_path) return false;
          const key = m._mediaType + '_' + m.id;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
         .sort((a,b) => (b.popularity||0) - (a.popularity||0))
         .slice(0,14);
        revealSection('zombiesRow', (combined.length ? combined : DEMO_MOVIES).map(m => createMovieCard(m, m._mediaType || 'movie')).join(''));
      } catch(e) {
        revealSection('zombiesRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _zombiesPage = 1;
    async function loadMoreZombies() {
      const el = document.getElementById('zombiesRow');
      if (!el) return;
      _zombiesPage++;
      try {
        const data = await tmdb('/discover/movie', `&with_keywords=12377&sort_by=popularity.desc&vote_count.gte=20&page=${_zombiesPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.filter(m=>m.poster_path).slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── MARVEL MOVIES ───
    async function initMarvelSection() {
      const el = document.getElementById('marvelRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: demoByCompany(420) }
          : await tmdb('/discover/movie', '&with_companies=420&sort_by=popularity.desc&vote_count.gte=200');
        const list = (data.results || DEMO_MOVIES).filter(m => m.poster_path).slice(0, 14);
        revealSection('marvelRow', (list.length ? list : DEMO_MOVIES).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {
        revealSection('marvelRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _marvelPage = 1;
    async function loadMoreMarvel() {
      const el = document.getElementById('marvelRow');
      if (!el) return;
      _marvelPage++;
      try {
        const data = await tmdb('/discover/movie', `&with_companies=420&sort_by=popularity.desc&vote_count.gte=200&page=${_marvelPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── DC MOVIES ───
    async function initDCSection() {
      const el = document.getElementById('dcRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: demoByCompany(9993) }
          : await tmdb('/discover/movie', '&with_companies=9993&sort_by=popularity.desc&vote_count.gte=200');
        const list = (data.results || DEMO_MOVIES).filter(m => m.poster_path).slice(0, 14);
        revealSection('dcRow', (list.length ? list : DEMO_MOVIES).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {
        revealSection('dcRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _dcPage = 1;
    async function loadMoreDC() {
      const el = document.getElementById('dcRow');
      if (!el) return;
      _dcPage++;
      try {
        const data = await tmdb('/discover/movie', `&with_companies=9993&sort_by=popularity.desc&vote_count.gte=200&page=${_dcPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── ADVENTURE ───
    async function initAdventureSection() {
      const el = document.getElementById('adventureRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: demoByGenre([12]) }
          : await tmdb('/discover/movie', '&with_genres=12&sort_by=popularity.desc&vote_count.gte=200');
        const list = (data.results || DEMO_MOVIES).filter(m => m.poster_path).slice(0, 14);
        revealSection('adventureRow', (list.length ? list : DEMO_MOVIES).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {
        revealSection('adventureRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _adventurePage = 1;
    async function loadMoreAdventure() {
      const el = document.getElementById('adventureRow');
      if (!el) return;
      _adventurePage++;
      try {
        const data = await tmdb('/discover/movie', `&with_genres=12&sort_by=popularity.desc&vote_count.gte=200&page=${_adventurePage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── EPIC FANTASY ───
    async function initEpicFantasySection() {
      const el = document.getElementById('epicFantasyRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        // Fantasy = genre 14 (Fantasy), trie pa popularite, vote_count >= 200
        const data = DEMO_MODE
          ? { results: demoByGenre([14]) }
          : await tmdb('/discover/movie', '&with_genres=14&sort_by=popularity.desc&vote_count.gte=200');
        const list = (data.results || DEMO_MOVIES).filter(m => m.poster_path).slice(0, 14);
        revealSection('epicFantasyRow', (list.length ? list : DEMO_MOVIES).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {
        revealSection('epicFantasyRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _epicFantasyPage = 1;
    async function loadMoreEpicFantasy() {
      const el = document.getElementById('epicFantasyRow');
      if (!el) return;
      _epicFantasyPage++;
      try {
        const data = await tmdb('/discover/movie', `&with_genres=14&sort_by=popularity.desc&vote_count.gte=200&page=${_epicFantasyPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── HIGHEST-GROSSING CHRISTMAS FILMS ───
    async function initChristmasSection() {
      const el = document.getElementById('christmasRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        // Rechèch: films Nwèl ak mo kle Christmas/Noël + genre Family/Comedy
        const data = DEMO_MODE
          ? { results: demoByKeyword('christmas') }
          : await tmdb('/search/movie', '&query=christmas&sort_by=revenue.desc&vote_count.gte=100');
        const list = (data.results || DEMO_MOVIES).filter(m => m.poster_path).slice(0, 14);
        const html = (list.length ? list : DEMO_MOVIES).map(m => {
          const title = m.title || m.name || '';
          const poster = m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : '';
          const safeTitle = title.replace(/'/g,"&apos;");
          const year = (m.release_date || '').slice(0, 4) || '—';
          const rating = m.vote_average ? m.vote_average.toFixed(1) : '—';
          return `<div class="movie-card" onclick="openMovieDetail(${m.id},'movie')" style="flex-shrink:0">
            <div class="card-thumb" style="position:relative;overflow:hidden">
              ${poster ? `<img src="${poster}" alt="${safeTitle}" style="width:100%;height:270px;object-fit:cover;display:block" loading="lazy" onerror="this.style.display='none'">` : '<div style="width:100%;height:270px;background:linear-gradient(135deg,#0d3b1a,#1a6b2e);display:flex;align-items:center;justify-content:center;font-size:44px">🎄</div>'}
              <span class="card-hd">HD</span>
              <span class="card-genre-tag" style="background:rgba(0,150,50,0.85)">Noël</span>
              <div class="card-overlay"><div class="play-circle">▶</div></div>
            </div>
            <div class="card-info">
              <h4 title="${safeTitle}">${title}</h4>
              <div class="card-meta"><span class="rating"> ${rating}</span><span class="dot">•</span><span>${year}</span></div>
            </div>
          </div>`;
        }).join('');
        revealSection('christmasRow', html);
      } catch(e) {
        revealSection('christmasRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _christmasPage = 1;
    async function loadMoreChristmas() {
      const el = document.getElementById('christmasRow');
      if (!el) return;
      _christmasPage++;
      try {
        const data = await tmdb('/search/movie', `&query=christmas&sort_by=revenue.desc&page=${_christmasPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── THE END OF THE WORLD ───
    async function initEndOfWorldSection() {
      const el = document.getElementById('endOfWorldRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        // Post-apaklips / apocalypse: genres Sci-Fi (878) + Action (28) + thriller (53)
        const data = DEMO_MODE
          ? { results: demoByKeyword('zombie') }
          : await tmdb('/discover/movie', '&with_genres=878,28&sort_by=popularity.desc&vote_count.gte=200&with_keywords=161168|210024|4292');
        let list = (data.results || []).filter(m => m.poster_path).slice(0, 14);
        if (!list.length) {
          // Fallback: just sci-fi action
          const fb = await tmdb('/discover/movie', '&with_genres=878,28&sort_by=popularity.desc&vote_count.gte=300');
          list = (fb.results || DEMO_MOVIES).filter(m => m.poster_path).slice(0, 14);
        }
        revealSection('endOfWorldRow', (list.length ? list : DEMO_MOVIES).map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {
        revealSection('endOfWorldRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _endOfWorldPage = 1;
    async function loadMoreEndOfWorld() {
      const el = document.getElementById('endOfWorldRow');
      if (!el) return;
      _endOfWorldPage++;
      try {
        const data = await tmdb('/discover/movie', `&with_genres=878,28&sort_by=popularity.desc&vote_count.gte=200&page=${_endOfWorldPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── SEX, LOVE & CRIME ───
    async function initSexLoveCrimeSection() {
      const el = document.getElementById('sexLoveCrimeRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        // Romance (10749) + Thriller (53) + Crime (80)
        const data = DEMO_MODE
          ? { results: demoByGenre([10749,53]) }
          : await tmdb('/discover/movie', '&with_genres=10749,53&sort_by=popularity.desc&vote_count.gte=100');
        const list = (data.results || DEMO_MOVIES).filter(m => m.poster_path).slice(0, 14);
        const html = (list.length ? list : DEMO_MOVIES).map(m => {
          const title = m.title || m.name || '';
          const poster = m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : '';
          const safeTitle = title.replace(/'/g,"&apos;");
          const year = (m.release_date || '').slice(0, 4) || '—';
          const rating = m.vote_average ? m.vote_average.toFixed(1) : '—';
          return `<div class="movie-card" onclick="openMovieDetail(${m.id},'movie')" style="flex-shrink:0">
            <div class="card-thumb" style="position:relative;overflow:hidden">
              ${poster ? `<img src="${poster}" alt="${safeTitle}" style="width:100%;height:270px;object-fit:cover;display:block" loading="lazy" onerror="this.style.display='none'">` : '<div style="width:100%;height:270px;background:linear-gradient(135deg,#2d0a1f,#6b1040);display:flex;align-items:center;justify-content:center;font-size:44px">🔪</div>'}
              <span class="card-hd">HD</span>
              <span class="card-genre-tag" style="background:rgba(150,0,80,0.85)">Crime</span>
              <div class="card-overlay"><div class="play-circle">▶</div></div>
            </div>
            <div class="card-info">
              <h4 title="${safeTitle}">${title}</h4>
              <div class="card-meta"><span class="rating"> ${rating}</span><span class="dot">•</span><span>${year}</span></div>
            </div>
          </div>`;
        }).join('');
        revealSection('sexLoveCrimeRow', html);
      } catch(e) {
        revealSection('sexLoveCrimeRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _sexLoveCrimePage = 1;
    async function loadMoreSexLoveCrime() {
      const el = document.getElementById('sexLoveCrimeRow');
      if (!el) return;
      _sexLoveCrimePage++;
      try {
        const data = await tmdb('/discover/movie', `&with_genres=10749,53&sort_by=popularity.desc&vote_count.gte=100&page=${_sexLoveCrimePage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── LURKING MONSTERS! ───
    async function initLurkingMonstersSection() {
      const el = document.getElementById('lurkingMonstersRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        // Horror (27) + Thriller (53) trie pa popularite
        const [horror, scifi] = DEMO_MODE
          ? [{ results: demoByGenre([27]) }, { results: demoByGenre([27,878]) }]
          : await Promise.all([
              tmdb('/discover/movie', '&with_genres=27&sort_by=popularity.desc&vote_count.gte=100'),
              tmdb('/discover/movie', '&with_genres=27,878&sort_by=vote_average.desc&vote_count.gte=200')
            ]);
        const combined = [
          ...(horror.results || []).slice(0, 8),
          ...(scifi.results || []).slice(0, 6)
        ].filter(m => m.poster_path).slice(0, 14);
        const html = (combined.length ? combined : DEMO_MOVIES).map(m => {
          const title = m.title || m.name || '';
          const poster = m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : '';
          const safeTitle = title.replace(/'/g,"&apos;");
          const year = (m.release_date || '').slice(0, 4) || '—';
          const rating = m.vote_average ? m.vote_average.toFixed(1) : '—';
          return `<div class="movie-card" onclick="openMovieDetail(${m.id},'movie')" style="flex-shrink:0">
            <div class="card-thumb" style="position:relative;overflow:hidden">
              ${poster ? `<img src="${poster}" alt="${safeTitle}" style="width:100%;height:270px;object-fit:cover;display:block" loading="lazy" onerror="this.style.display='none'">` : '<div style="width:100%;height:270px;background:linear-gradient(135deg,#0a0f0a,#0d2010);display:flex;align-items:center;justify-content:center;font-size:44px"></div>'}
              <span class="card-hd">HD</span>
              <span class="card-genre-tag" style="background:rgba(0,80,20,0.85)">Monster</span>
              <div class="card-overlay"><div class="play-circle">▶</div></div>
            </div>
            <div class="card-info">
              <h4 title="${safeTitle}">${title}</h4>
              <div class="card-meta"><span class="rating"> ${rating}</span><span class="dot">•</span><span>${year}</span></div>
            </div>
          </div>`;
        }).join('');
        revealSection('lurkingMonstersRow', html);
      } catch(e) {
        revealSection('lurkingMonstersRow', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _lurkingMonstersPage = 1;
    async function loadMoreLurkingMonsters() {
      const el = document.getElementById('lurkingMonstersRow');
      if (!el) return;
      _lurkingMonstersPage++;
      try {
        const data = await tmdb('/discover/movie', `&with_genres=27&sort_by=popularity.desc&vote_count.gte=100&page=${_lurkingMonstersPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ── DISASTER MOVIES ──
    async function initDisasterSection() {
      const el = document.getElementById('disasterRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: DEMO_MOVIES }
          : await tmdb('/discover/movie', '&with_keywords=10617&sort_by=popularity.desc&vote_count.gte=30');
        const results = (data.results && data.results.length) ? data.results : DEMO_MOVIES;
        revealSection('disasterRow', results.slice(0,14).map(m => createMovieCard(m,'movie')).join(''));
      } catch(e) {
        revealSection('disasterRow', DEMO_MOVIES.map(m => createMovieCard(m,'movie')).join(''));
      }
    }

    // ── IMDB TOP250 ──
    async function initImdbTop250Section() {
      const el = document.getElementById('imdbTop250Row');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: DEMO_MOVIES }
          : await tmdb('/discover/movie', '&sort_by=vote_average.desc&vote_count.gte=5000');
        const results = (data.results && data.results.length) ? data.results : DEMO_MOVIES;
        revealSection('imdbTop250Row', results.slice(0,14).map(m => createMovieCard(m,'movie')).join(''));
      } catch(e) {
        revealSection('imdbTop250Row', DEMO_MOVIES.map(m => createMovieCard(m,'movie')).join(''));
      }
    }

    // ── HOLLYWOOD STARS (kat aktè, pa fim) ──
    function createActorHomeCard(p) {
      const photo = p.profile_path ? posterUrl(p.profile_path, 'w342') : '';
      const safeName = (p.name||'').replace(/'/g,"\\'");
      return `
      <div class="movie-card" onclick="openActorPage(${p.id},'${safeName}')">
        <div class="card-thumb" style="position:relative;overflow:hidden;background:#1a1a1a">
          ${photo
            ? `<img src="${photo}" style="width:100%;height:270px;object-fit:cover" alt="${(p.name||'').replace(/"/g,'&quot;')}">`
            : `<div style="width:100%;height:270px;display:flex;align-items:center;justify-content:center">${iconFallback(52)}</div>`}
          <div class="card-overlay"><div class="play-circle">👤</div></div>
        </div>
        <div class="card-info">
          <h4 title="${(p.name||'').replace(/"/g,'&quot;')}">${p.name||''}</h4>
          <div class="card-meta"><span>${p.known_for_department||'Acting'}</span></div>
        </div>
      </div>`;
    }
    async function initHollywoodStarsSection() {
      const el = document.getElementById('hollywoodStarsRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = await tmdb('/person/popular', '');
        const results = (data.results || []).filter(p => p.profile_path);
        if (!results.length) { const sec = document.getElementById('hollywoodStarsSection'); if (sec) sec.style.display = 'none'; return; }
        revealSection('hollywoodStarsRow', results.slice(0,14).map(p => createActorHomeCard(p)).join(''));
      } catch(e) {
        const sec = document.getElementById('hollywoodStarsSection');
        if (sec) sec.style.display = 'none';
      }
    }

    // ── BLACK WOMEN MOVIE ──
    async function initBlackWomenMovieSection() {
      const el = document.getElementById('blackWomenMovieRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: DEMO_MOVIES }
          : await tmdb('/discover/movie', '&with_keywords=10092&with_genres=18&sort_by=popularity.desc&vote_count.gte=5');
        const results = (data.results && data.results.length) ? data.results : DEMO_MOVIES;
        revealSection('blackWomenMovieRow', results.slice(0,14).map(m => createMovieCard(m,'movie')).join(''));
      } catch(e) {
        revealSection('blackWomenMovieRow', DEMO_MOVIES.map(m => createMovieCard(m,'movie')).join(''));
      }
    }

    // ── MUST-WATCH BLACK SHOWS ──
    async function initBlackShowsSection() {
      const el = document.getElementById('blackShowsRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const [drama, family] = DEMO_MODE
          ? [{ results: DEMO_SERIES }, { results: DEMO_SERIES }]
          : await Promise.all([
              tmdb('/discover/tv', '&with_genres=18&with_origin_country=US&sort_by=popularity.desc&vote_count.gte=50'),
              tmdb('/discover/tv', '&with_genres=10751,18&with_origin_country=US&sort_by=popularity.desc&vote_count.gte=20')
            ]);
        const combined = [
          ...(drama.results || []).slice(0, 8),
          ...(family.results || []).slice(0, 6)
        ].filter(m => m.poster_path).slice(0, 14);
        const html = (combined.length ? combined : DEMO_SERIES).map(m => createMovieCard(m, 'tv')).join('');
        revealSection('blackShowsRow', html);
      } catch(e) {
        revealSection('blackShowsRow', DEMO_SERIES.map(m => createMovieCard(m, 'tv')).join(''));
      }
    }
    var _blackShowsPage = 1;
    async function loadMoreBlackShows() {
      const el = document.getElementById('blackShowsRow');
      if (!el) return;
      _blackShowsPage++;
      try {
        const data = await tmdb('/discover/tv', `&with_genres=18&with_origin_country=US&sort_by=popularity.desc&vote_count.gte=50&page=${_blackShowsPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,12).map(m=>createMovieCard(m,'tv')).join(''));
      } catch(e) {}
    }

    // ── TOP MEILLEURS FILMS DE 2024 ──
    async function initTop2024Section() {
      const el = document.getElementById('top2024Row');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: demoByYear(2024) }
          : await tmdb('/discover/movie', '&primary_release_year=2024&sort_by=vote_average.desc&vote_count.gte=200');
        const movies = (data.results || DEMO_MOVIES).filter(m => m.poster_path).slice(0, 14);
        revealSection('top2024Row', movies.map(m => createMovieCard(m, 'movie')).join(''));
      } catch(e) {
        revealSection('top2024Row', DEMO_MOVIES.map(m => createMovieCard(m, 'movie')).join(''));
      }
    }
    var _top2024Page = 1;
    async function loadMoreTop2024() {
      const el = document.getElementById('top2024Row');
      if (!el) return;
      _top2024Page++;
      try {
        const data = await tmdb('/discover/movie', `&primary_release_year=2024&sort_by=vote_average.desc&vote_count.gte=200&page=${_top2024Page}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,12).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ── CATEGORY PAGE HANDLER ──
    function showCategoryPage(cat) {
      var catMap = {
        'hollywood': { fn: () => showPage('homePage'), label: 'Hollywood' },
        'nollywood': { fn: () => showPage('homePage'), label: 'Nollywood' },
        'bollywood': { fn: () => showPage('homePage'), label: 'Bollywood' },
        'kdrama': { fn: () => openDramaPage('KR'), label: 'K-Drama' },
        'anime': { fn: () => showPage('animePage'), label: 'Anime' },
      };
      var c = catMap[cat];
      if (c && c.fn) c.fn();
    }

    function openTrailerModal(key, title) {
      const modal = document.getElementById('trailerModal');
      const iframe = document.getElementById('trailerIframe');
      const titleEl = document.getElementById('trailerTitleText');
      if (!modal || !iframe) return;
      titleEl.textContent = title || 'Trailer';
      iframe.src = `https://www.youtube.com/embed/${key}?autoplay=1&rel=0&modestbranding=1`;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    // Trailer jwe DIRÈKTEMAN nan plas imaj backdrop modal la
    function playTrailerInModal(key, title) {
      const backdropEl = document.getElementById('modalBackdropArea');
      if (!backdropEl) { openTrailerModal(key, title); return; }
      const origHTML = backdropEl.innerHTML;
      backdropEl.setAttribute('data-orig', encodeURIComponent(origHTML));
      backdropEl.innerHTML = `
        <div style="position:relative;width:100%;height:100%;background:#000;">
          <iframe src="https://www.youtube.com/embed/${key}?autoplay=1&rel=0&modestbranding=1"
            allow="autoplay; fullscreen" allowfullscreen
            style="width:100%;height:100%;border:none;display:block;position:absolute;inset:0;"></iframe>
          <button onclick="restoreModalBackdrop()" style="position:absolute;top:12px;right:12px;
            background:rgba(0,0,0,0.8);border:none;color:white;width:34px;height:34px;
            border-radius:50%;font-size:15px;cursor:pointer;font-weight:700;z-index:10;">✕</button>
        </div>`;
    }

    function restoreModalBackdrop() {
      const backdropEl = document.getElementById('modalBackdropArea');
      if (!backdropEl) return;
      const orig = backdropEl.getAttribute('data-orig');
      if (orig) backdropEl.innerHTML = decodeURIComponent(orig);
    }

    // Trailer API #2 = fichye MP4 dirèk (videoAddress.url) — jwe nan plas backdrop la
    function playApiTrailerInModal(mp4Url, title) {
      const backdropEl = document.getElementById('modalBackdropArea');
      if (!backdropEl) return;
      const origHTML = backdropEl.innerHTML;
      backdropEl.setAttribute('data-orig', encodeURIComponent(origHTML));
      backdropEl.innerHTML = `
        <div style="position:relative;width:100%;height:100%;background:#000;">
          <video src="${mp4Url.replace(/"/g, '&quot;')}" autoplay controls playsinline
            style="width:100%;height:100%;object-fit:contain;display:block;position:absolute;inset:0;background:#000;"></video>
          <button onclick="restoreModalBackdrop()" style="position:absolute;top:12px;right:12px;
            background:rgba(0,0,0,0.8);border:none;color:white;width:34px;height:34px;
            border-radius:50%;font-size:15px;cursor:pointer;font-weight:700;z-index:10;">✕</button>
        </div>`;
    }

    // Jwe soti nan paj detay — pran dab la chwazi (window._apiPlaySubjectId) si genyen
    function playFromDetail(subjectId, type, title, posterPath, year, rating) {
      const target = window._apiPlaySubjectId || subjectId;
      if (type === 'tv') openVidsrcSeries(target, title, posterPath, year, rating);
      else openPlayer(target, title, posterPath, year, rating);
    }

    function closeTrailerModal() {
      const modal = document.getElementById('trailerModal');
      const iframe = document.getElementById('trailerIframe');
      if (modal) modal.classList.remove('open');
      if (iframe) iframe.src = '';
      document.body.style.overflow = '';
    }

    // ESC key closes trailer
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        closeTrailerModal();
        closeInfoPage();
      }
    });

    // ─── DRAMA PAGE ───
    let _dramaPageCountry = 'all';
    let _dramaPageGenre   = 18;
    let _dramaPageNum     = 1;

    async function loadDramaFiltered(country, btn) {
      // Update active filter button
      document.querySelectorAll('.drama-filter-bar .drama-filter-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      _dramaPageCountry = country;
      _dramaPageNum = 1;
      const grid = document.getElementById('dramaPageGrid');
      if (grid) grid.innerHTML = skeletonCards(12);
      await _fetchDramaPage(true);
    }

    async function loadDramaGenre(genre, btn) {
      document.querySelectorAll('#dramaPage > div:nth-child(3) .drama-filter-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      _dramaPageGenre = genre;
      _dramaPageNum = 1;
      const grid = document.getElementById('dramaPageGrid');
      if (grid) grid.innerHTML = skeletonCards(12);
      await _fetchDramaPage(true);
    }

    async function loadDramaShort(btn) {
      // Reset active state on country buttons
      document.querySelectorAll('.drama-filter-bar .drama-filter-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      _dramaPageCountry = 'all';
      _dramaPageNum = 1;
      const grid = document.getElementById('dramaPageGrid');
      if (grid) grid.innerHTML = skeletonCards(12);
      try {
        // Short episodes: runtime <= 30 min, drama genre
        const [ep1, ep2] = await Promise.all([
          tmdb('/discover/tv', '&with_genres=18&with_episode_runtime.lte=30&sort_by=popularity.desc&page=1'),
          tmdb('/discover/tv', '&with_genres=18&with_episode_runtime.lte=30&sort_by=popularity.desc&page=2')
        ]);
        const results = [
          ...(ep1.results || []),
          ...(ep2.results || [])
        ].filter(m => m.poster_path).slice(0, 24);
        if (grid) grid.innerHTML = results.length
          ? results.map(m => createMovieCard(m, 'tv')).join('')
          : '<p style="color:#666;padding:20px;text-align:center">Aucun résultat trouvé.</p>';
      } catch(e) {
        if (grid) grid.innerHTML = '<p style="color:#666;padding:20px;text-align:center">Erè chajman.</p>';
      }
    }

    async function dramaPageLoadMore() {
      _dramaPageNum++;
      await _fetchDramaPage(false);
    }

    async function _fetchDramaPage(replace) {
      const grid = document.getElementById('dramaPageGrid');
      if (!grid) return;
      try {
        let results = [];
        const genre = `&with_genres=${_dramaPageGenre}`;
        const page  = `&page=${_dramaPageNum}`;
        const sort  = `&sort_by=popularity.desc`;
        if (_dramaPageCountry === 'all') {
          const [cn, kr] = await Promise.all([
            tmdb('/discover/tv', `${genre}&with_origin_country=CN${sort}${page}`),
            tmdb('/discover/tv', `${genre}&with_origin_country=KR${sort}${page}`)
          ]);
          const a = cn.results || [], b = kr.results || [];
          const max = Math.max(a.length, b.length);
          for (let i = 0; i < max; i++) { if (a[i]) results.push(a[i]); if (b[i]) results.push(b[i]); }
        } else {
          const data = await tmdb('/discover/tv', `${genre}&with_origin_country=${_dramaPageCountry}${sort}${page}`);
          results = data.results || [];
        }
        const html = results.map(m => createMovieCard(m, 'tv')).join('');
        if (replace) {
          grid.innerHTML = html || '<p style="color:#666;padding:20px;text-align:center">Aucun résultat trouvé.</p>';
        } else {
          grid.insertAdjacentHTML('beforeend', html);
        }
      } catch(e) {
        if (replace) grid.innerHTML = '<p style="color:#666;padding:20px;text-align:center">Erè chajman.</p>';
      }
    }

    // ─── NOTIF TOAST ───
    function showToast(msg, duration = 3200) {
      const t = document.getElementById('notifToast');
      if (!t) return;
      t.textContent = msg;
      t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), duration);
    }

    // ─── HERO DYNAMIK ───
    async function updateHero(movie) {
      // Background hero — soti nan katalòg lokal (Fanart retire)
      let bg = movie.backdrop_path ? posterUrl(movie.backdrop_path, 'w1280') : '';
      const heroBg = document.querySelector('.hero-bg');
      if (heroBg && bg) {
        heroBg.style.background = `
          linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.55) 22%, transparent 48%),
          url('${bg}') center/cover`;
      }
      const titleEl = document.querySelector('.hero-title');
      if (titleEl) titleEl.innerHTML = movie.title || movie.name || 'DOBERTO';
      const descEl = document.querySelector('.hero p');
      if (descEl && movie.overview) descEl.textContent = movie.overview.slice(0,180) + '…';
      const ratingEl = document.querySelector('.hero-rating');
      if (ratingEl) ratingEl.textContent = ` ${movie.vote_average?.toFixed(1)||'—'}`;
      const yearEl = document.querySelectorAll('.hero-meta span')[2];
      if (yearEl) yearEl.textContent = (movie.release_date||'').slice(0,4)||'—';
      // Bouton "Regarder" → ouvre détail
      const playBtn = document.querySelector('.btn-play');
      if (playBtn) playBtn.onclick = () => openMovieDetail(movie.id,'movie');
      const infoBtn = document.querySelector('.btn-info');
      if (infoBtn) infoBtn.onclick = () => openMovieDetail(movie.id,'movie');
    }

    // ─── PAJ DÉTAIL (info) ───
    // Navige nan paj detay la (paj entèn, pa yon modal) + mete URL /info
    function _openInfoPage(title) {
      const titleEl = document.getElementById('infoTitle');
      if (titleEl) titleEl.textContent = title || '';
      // Montre paj la nan sistèm navigasyon (showPage)
      try { showPage('infoPage'); } catch(e) {
        const t = document.getElementById('infoPage');
        if (t) { document.querySelectorAll('.page').forEach(p => p.classList.remove('active')); t.classList.add('active'); }
      }
      // Mete URL /info ak done yo pou deep-link / retour
      try {
        const id   = window._infoNavId   || '';
        const type = window._infoNavType || 'movie';
        history.replaceState({ page: 'infoPage' }, '', '/info?movie=' + encodeURIComponent(id) + '&type=' + encodeURIComponent(type));
      } catch(e) {}
    }

    // ─── Détails pour les films/séries locaux (Vimeo, Drive, Archive) ───
    function openLocalDetail(v) {
      if (isKidsMode()) {
        showToast('Contenu non disponible en Mode Enfants');
        return;
      }
      window._infoNavId   = v.id || v.driveId || '';
      window._infoNavType = v.type || 'movie';
      _openInfoPage(v.title || '');
      const content = document.getElementById('infoContent');

      const title = v.title || '';
      const safeTitle = title.replace(/'/g,"\\'").replace(/"/g,'\\"');
      const isSeries = v.type === 'tv' && v.seasons;
      const watchAction = isSeries
        ? `openSeriesPage('${v.id}')`
        : `openPlayer('${v.archiveId||v.driveId||v.id}','${safeTitle}','${v.poster||''}','${v.year||''}','${v.rating||''}')`;

      content.innerHTML = `
        <!-- Backdrop -->
        <div style="position:relative;height:320px;overflow:hidden">
          ${v.poster ? `<img src="${v.poster}" style="width:100%;height:100%;object-fit:cover;object-position:top" alt="${title}">` : '<div style="height:320px;background:linear-gradient(135deg,#1a1a2e,#16213e)"></div>'}
          <div style="position:absolute;inset:0;background:linear-gradient(to top,#111 0%,transparent 60%)"></div>
        </div>

        <!-- Info principale -->
        <div class="detail-hero-row">
          <div class="detail-hero-poster">
            ${v.poster ? `<img src="${v.poster}" alt="${title}">` : ''}
          </div>
          <div class="detail-hero-info">
            <span class="detail-status-pill">${isSeries ? (v.status || 'Disponible') : 'Disponible Maintenant'}</span>
            <h2 style="font-family:'Bebas Neue',sans-serif;font-size:32px;letter-spacing:1px;margin:10px 0 10px">${title}</h2>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
              ${v.rating ? `<span class="detail-badge-pill rating">${ICONS.star(12)} ${v.rating}</span>` : ''}
              ${v.year ? `<span class="detail-badge-pill">${ICONS.calendar(12)} ${v.year}</span>` : ''}
              ${isSeries ? `<span class="detail-badge-pill">${v.seasons.length} Saison${v.seasons.length>1?'s':''}</span>` : ''}
              <span class="detail-badge-pill">${ICONS.quality(12)} HD</span>
            </div>
            ${v.genre ? `<div style="font-size:12px;color:#e50914;font-weight:600;margin-bottom:12px;letter-spacing:0.5px">${v.genre}</div>` : ''}
          </div>
        </div>

        <!-- Boutons action -->
        <div style="padding:0 28px 24px">
          <button class="detail-play-btn" onclick="${watchAction}">
            <span class="dpb-left">${ICONS.play(15)}<span class="dpb-label">Regarder</span></span>
            <span class="dpb-sub">HD</span>
          </button>
          <div class="detail-icon-row">
            <button class="detail-icon-btn ${isInWatchlist(v.id)?'active':''}" id="wlBtn${v.id}" onclick="toggleWatchlist('${v.id}','${v.type||'movie'}','${safeTitle}')">
              <span class="dib-circle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>
              Ma Liste
            </button>
            <button class="detail-icon-btn ${_downloads&&_downloads.find(d=>d.id===v.id)?'active':''}" id="offlineBtn${v.id}" onclick="saveForOffline('${v.id}','${v.type||'movie'}','${safeTitle}','${v.poster||''}','${v.year||''}')">
              <span class="dib-circle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
              Save
            </button>
            <button class="detail-icon-btn" id="likeBtn${v.id}" onclick="toggleLike('${v.id}','${v.type||'movie'}','like')">
              <span class="dib-circle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 12v8h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg></span>
              <span id="likeCount${v.id}">J'aime</span>
            </button>
            <button class="detail-icon-btn" onclick="shareMovie('${safeTitle}','${v.id}','${v.type||'movie'}')">
              <span class="dib-circle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></span>
              Partager
            </button>
            <button class="detail-icon-btn" id="dislikeBtn${v.id}" onclick="toggleLike('${v.id}','${v.type||'movie'}','dislike')">
              <span class="dib-circle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 15v4a3 3 0 0 0 3 3l4-12V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10z"/><path d="M17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg></span>
              <span id="dislikeCount${v.id}">Non</span>
            </button>
          </div>
        </div>

        <!-- Synopsis -->
        <div style="padding:0 28px 24px">
          <h4 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#888;margin-bottom:10px">Synopsis</h4>
          <p style="font-size:14px;line-height:1.7;color:rgba(255,255,255,0.75)">${v.description || 'Pas de description disponible.'}</p>
        </div>
      `;
    }

    async function openMovieDetail(id, type='movie') {
      // Kèk kat (istwa, rekòmandasyon, elt.) konstwi onclick la ak yon chan
      // ki ka manke (ex: '${h.type}'), sa ki ka bay yon string vid '' oswa
      // literalman "undefined" — pa menm bagay ak yon vrè JS `undefined`,
      // kidonk default paramèt la pa ka ratrape sa. Normalize l isit la.
      if (!type || type === 'undefined' || type === 'null') type = 'movie';
      // ── Gad Kontrol Parantal ──
      if (isKidsMode()) {
        showToast('Contenu non disponible en Mode Enfants');
        return;
      }
      window._currentRatingId = id;
      window._currentRatingType = type;
      window._currentRatingSelected = 0;
      window._apiPlaySubjectId = null;
      window._infoNavId   = id;
      window._infoNavType = type;
      // ── 1. Chèche lokal pa ID (LOCAL_VIDEOS, epi Espas Ayisyen si pa jwenn) ──
      // NÒT: mache tou verifye 'type' a — san sa, yon ID fim/seri TMDB ka
      // matche pa aksidan ak yon lòt antre lokal ki gen menm nimewo ID men
      // ki se yon lòt kalite kontni nèt (sa te fè yon klik sou yon seri TV
      // voye moun nan yon fim/seri lokal ki pa gen anyen pou wè avè l).
      let localMatch = LOCAL_VIDEOS.find(v =>
        (v.type || 'movie') === type && (
          (v.driveId && String(v.driveId) === String(id)) ||
          (v.archiveId && String(v.archiveId) === String(id)) ||
          (v.id && String(v.id) === String(id)) ||
          (v.tmdbId && String(v.tmdbId) === String(id))
        )
      );
      if (!localMatch && typeof _haitiAll === 'function') {
        localMatch = _haitiAll().find(v =>
          (v.type || 'movie') === type && (
            (v.driveId && String(v.driveId) === String(id)) ||
            (v.archiveId && String(v.archiveId) === String(id)) ||
            (v.id && String(v.id) === String(id)) ||
            (v.tmdbId && String(v.tmdbId) === String(id))
          )
        );
      }

      if (localMatch) {
        openLocalDetail(localMatch);
        return;
      }

      // ── ID "local_..." ki pa TMDB — pa gen okenn rezon pou n rele TMDB
      // avè l, sa ap toujou bay "TMDB error". Si katalòg Supabase la poko
      // fin chaje, tann yon ti moman epi eseye ankò yon sèl fwa anvan n
      // rekonèt kontni an pa egziste (efase, oswa kache/pa pibliye).
      if (String(id).startsWith('local_')) {
        if (window._localVideosSyncPromise && !window._localVideosSynced) {
          try { await window._localVideosSyncPromise; } catch(e) {}
          return openMovieDetail(id, type);
        }
        const content = document.getElementById('infoContent');
        _openInfoPage(currentLang==='en' ? 'Unavailable' : 'Indisponible');
        content.innerHTML = `<div style="padding:60px;text-align:center;color:#888">${currentLang==='en' ? 'This title is unavailable or was removed.' : 'Ce titre est indisponible ou a été retiré.'}</div>`;
        return;
      }

      // ── 2. Ouvè modal TMDB — bouton Regarder ap chèche lokal pa titre ──

      const content = document.getElementById('infoContent');
      _openInfoPage('');
      content.innerHTML = `<div style="padding:60px;text-align:center;color:#888">Chargement…</div>`;

      try {
        let movie, credits, videos, similar;
        if (DEMO_MODE) {
          const pool = type==='tv' ? DEMO_SERIES : DEMO_MOVIES;
          movie   = pool.find(m => m.id===id) || pool[0];
          movie   = { ...movie, overview: "Un chef-d'œuvre du cinéma mondial. Une histoire captivante qui vous tiendra en haleine du début à la fin.", runtime: 142, status: "Released", tagline: "Une expérience inoubliable." };
          credits = { cast: [{name:"Acteur Principal", character:"Héros"},{name:"Actrice Secondaire", character:"Partenaire"}] };
          videos  = { results: [] };
          similar = type==='tv' ? { results: DEMO_SERIES.filter(m=>m.id!==id).slice(0,6) } : { results: DEMO_MOVIES.filter(m=>m.id!==id).slice(0,6) };
        } else {
          [movie, credits, videos, similar] = await Promise.all([
            tmdb(`/${type}/${id}`),
            tmdb(`/${type}/${id}/credits`),
            tmdb(`/${type}/${id}/videos`),
            tmdb(`/${type}/${id}/similar`),
          ]);
        }

        const title   = movie.title || movie.name || '';
        // Si API #2 a di se yon seri oswa yon fim, kite kalite a swiv li
        if (movie.media_type && movie.media_type !== type) type = movie.media_type;
        // Cache genre_ids pou rekòmandasyon
        window._lastDetailGenres = { id, genre_ids: movie.genre_ids || [] };
        const year    = (movie.release_date || movie.first_air_date || '').slice(0,4);
        const rating  = movie.vote_average?.toFixed(1) || '—';
        const runtime = movie.runtime ? `${Math.floor(movie.runtime/60)}h ${movie.runtime%60}m` : '';
        const genresArr = (movie.genres||[]).map(g=>g.name).filter(Boolean).slice(0,4);
        if (!genresArr.length) { (genreNames(movie.genre_ids)||'').split(' · ').filter(Boolean).forEach(g=>genresArr.push(g)); }
        const genres  = genresArr.join(' · ');
        const poster  = posterUrl(movie.poster_path,'w500');
        let backdrop  = movie.backdrop_path ? posterUrl(movie.backdrop_path, 'w1280') : '';

        // ── Done bonis API #2: IMDb, dubs, trailer, kalite, peyi ──
        const _api      = movie._api || null;
        const _subj     = (_api && _api.subject) || null;
        let imdbRating  = null;
        if (_subj && (parseFloat(_subj.imdbRatingValue) > 0)) imdbRating = parseFloat(_subj.imdbRatingValue).toFixed(1);
        const dubs      = (_subj && Array.isArray(_subj.dubs)) ? _subj.dubs : [];
        const apiTrailer= _subj && _subj.trailer && _subj.trailer.videoAddress && _subj.trailer.videoAddress.url ? _subj.trailer.videoAddress.url : null;
        const country   = (_subj && _subj.countryName) || movie._countryName || '';
        // Pi gwo rezolisyon ki disponib nan resous la (fim oswa sezon)
        let maxRes = 0;
        if (_api && _api.resource && Array.isArray(_api.resource.seasons)) {
          _api.resource.seasons.forEach(se => (se.resolutions || []).forEach(r => { if ((r.resolution||0) > maxRes) maxRes = r.resolution; }));
        }
        const qualityLabel = maxRes ? `${maxRes}P` : 'HD';
        window._fanartLogo = null;
        const cast    = (credits.cast||[]).slice(0,6);
        const trailer = (videos.results||[]).find(v=>v.type==='Trailer');
        const similarMovies = (similar.results||[]).slice(0,6);

        // Ajoute nan istwa visionnage
        addToHistory(id, type, title, movie.poster_path||'');
        // Aktive bouton sous-titres
        setTimeout(function(){ if(typeof activateSubtitleBtn==='function') activateSubtitleBtn(id); }, 500);

        // ── SEO DINAMIK ── mete ajou OG / Twitter / JSON-LD / canonical
        updateSEOMeta(movie, type, genres);

        content.innerHTML = `
          <!-- Backdrop -->
          <div id="modalBackdropArea" style="position:relative;height:320px;overflow:hidden">
            ${window._fanartLogo ? `<img src="${window._fanartLogo}" style="position:absolute;bottom:60px;left:24px;max-height:60px;max-width:200px;object-fit:contain;z-index:3;filter:drop-shadow(0 2px 8px rgba(0,0,0,0.8));">` : ''}
            ${backdrop ? `<img src="${backdrop}" style="width:100%;height:100%;object-fit:cover;object-position:top" alt="${title}">` : '<div style="height:320px;background:linear-gradient(135deg,#1a1a2e,#16213e)"></div>'}
            <div style="position:absolute;inset:0;background:linear-gradient(to top,#111 0%,transparent 60%)"></div>
          </div>

          <!-- Info principale -->
          <div class="detail-hero-row">
            <div class="detail-hero-poster">
              ${poster ? `<img src="${poster}" alt="${title}">` : ''}
            </div>
            <div class="detail-hero-info">
              <span class="detail-status-pill">${type==='tv' ? (movie.status==='Ended'?'Terminée':'En Cours') : 'Disponible Maintenant'}</span>
              <h2 style="font-family:'Bebas Neue',sans-serif;font-size:32px;letter-spacing:1px;margin:10px 0 10px">${title}</h2>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
                <span class="detail-badge-pill rating">${ICONS.star(12)} ${rating}</span>
                ${imdbRating ? `<span class="detail-badge-pill" style="background:#f5c518;color:#000;border-color:#f5c518;font-weight:800;">IMDb ${imdbRating}</span>` : ''}
                <span id="modalUserRatingBadge" style="display:none"></span>
                ${year ? `<span class="detail-badge-pill">${ICONS.calendar(12)} ${year}</span>` : ''}
                ${runtime ? `<span class="detail-badge-pill">${ICONS.clock(12)} ${runtime}</span>` : ''}
                ${country ? `<span class="detail-badge-pill"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:5px"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>${country}</span>` : ''}
                ${type==='tv' && movie.number_of_seasons ? `<span class="detail-badge-pill">${movie.number_of_seasons} Saison${movie.number_of_seasons>1?'s':''}</span>` : ''}
                ${type==='tv' && movie.number_of_episodes ? `<span class="detail-badge-pill">${movie.number_of_episodes} Ép.</span>` : ''}
                <span class="detail-badge-pill">${ICONS.quality(12)} ${qualityLabel}</span>
              </div>
              ${genresArr.length ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">${genresArr.map(g=>`<span class="detail-genre-chip">${g}</span>`).join('')}</div>` : ''}
              ${movie.tagline ? `<p style="font-style:italic;color:#666;font-size:14px;margin-bottom:12px">"${movie.tagline}"</p>` : ''}
            </div>
          </div>

          <!-- Boutons action -->
          <div style="padding:0 28px 24px">
            <button class="detail-play-btn" onclick="playFromDetail('${id}','${type}','${title.replace(/'/g,"\\'").replace(/"/g,'\\"')}','${movie.poster_path||''}','${year}','${rating}')">
              <span class="dpb-left">${ICONS.play(15)}<span class="dpb-label">${type==='tv' ? (currentLang==='en'?'Watch S1:E1':'Regarder S1:E1') : (currentLang==='en'?'Play Now':'Regarder')}</span></span>
              <span style="display:flex;align-items:center;gap:10px">
                <span class="dpb-sub">${qualityLabel}</span>
                <span class="dpb-arrow"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></span>
              </span>
            </button>
            ${(movie._api || dubs.length) ? `
            <div class="detail-dub-row">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" style="flex-shrink:0"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
              <select id="dubSelect${id}" onchange="window._apiPlaySubjectId=this.value===''?null:this.value"
                aria-label="${currentLang==='en'?'Audio track':'Piste audio'}">
                <option value="">${currentLang==='en'?'Original audio':'Audio original (VO)'}</option>
                ${dubs.filter(d=>d.original !== true).map(d => `<option value="${d.subjectId}">${d.lanName||d.lanCode||'Audio'}${d.type===1?' (sous-titres)':''}</option>`).join('')}
              </select>
            </div>` : ''}
            ${trailer ? `<button onclick="${trailer.site==='MP4' ? `playApiTrailerInModal('${apiTrailer}','${title.replace(/'/g,"\\'").replace(/"/g,'\\"')}')` : `playTrailerInModal('${trailer.key}','${title.replace(/'/g,"\\'").replace(/"/g,'\\"')}')`}"
              style="width:100%;margin-top:10px;background:rgba(229,9,20,0.15);color:#e50914;padding:11px 22px;border-radius:999px;font-weight:700;font-size:14px;border:1px solid rgba(229,9,20,0.4);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:all 0.2s"
              onmouseover="this.style.background='rgba(229,9,20,0.28)'" onmouseout="this.style.background='rgba(229,9,20,0.15)'">
              ${ICONS.clapper(14)} Trailer
            </button>` : ''}
            <div class="detail-icon-row">
              <button class="detail-icon-btn ${isInWatchlist(id)?'active':''}" id="wlBtn${id}" onclick="toggleWatchlist('${id}','${type}','${title.replace(/'/g,"\\'")}')">
                <span class="dib-circle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>
                Ma Liste
              </button>
              <button class="detail-icon-btn ${_downloads&&_downloads.find(d=>d.id===id)?'active':''}" id="offlineBtn${id}" onclick="saveForOffline('${id}','${type}','${title.replace(/'/g,"\\'")}','${movie.poster_path||''}','${year}')">
                <span class="dib-circle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
                Save
              </button>
              <button class="detail-icon-btn" id="likeBtn${id}" onclick="toggleLike('${id}','${type}','like')">
                <span class="dib-circle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 12v8h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg></span>
                <span id="likeCount${id}">J'aime</span>
              </button>
              <button class="detail-icon-btn" onclick="shareMovie('${title.replace(/'/g,"\\'").replace(/"/g,'\\"')}','${id}','${type}')">
                <span class="dib-circle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></span>
                Partager
              </button>
              <button class="detail-icon-btn" id="dislikeBtn${id}" onclick="toggleLike('${id}','${type}','dislike')">
                <span class="dib-circle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 15v4a3 3 0 0 0 3 3l4-12V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10z"/><path d="M17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg></span>
                <span id="dislikeCount${id}">Non</span>
              </button>
            </div>
          </div>

          <!-- Synopsis -->
          <div style="padding:0 28px 24px">
            <h4 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#888;margin-bottom:10px">Synopsis</h4>
            <p style="font-size:14px;line-height:1.7;color:rgba(255,255,255,0.75)">${movie.overview || 'Pas de description disponible.'}</p>
          </div>

          <!-- Saison + Episòd pou Séries TV -->
          ${type === 'tv' && movie.seasons && movie.seasons.filter(s=>s.season_number>0).length ? `
          <div style="padding:0 28px 24px">
            <h4 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#888;margin-bottom:14px">Saisons</h4>
            <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:10px;scrollbar-width:none;-webkit-overflow-scrolling:touch;">
              ${movie.seasons.filter(s=>s.season_number>0).map(s => `
                <div onclick="openVidsrcSeries('${movie.id}','${title.replace(/'/g,"\\'").replace(/"/g,'\\"')}','${movie.poster_path||''}','${year}','${rating}')" style="flex-shrink:0;width:120px;cursor:pointer;transition:transform 0.2s" onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'">
                  <div style="position:relative;height:70px;border-radius:8px;overflow:hidden;background:linear-gradient(135deg,#1a1a2e,#333);margin-bottom:6px;display:flex;align-items:center;justify-content:center;">
                    ${s.poster_path ? `<img src="https://image.tmdb.org/t/p/w185${s.poster_path}" style="width:100%;height:100%;object-fit:cover">` : `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"><rect x="2" y="7" width="20" height="15" rx="2"/><polyline points="17 2 12 7 7 2"/></svg>`}
                    <div style="position:absolute;inset:0;background:rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;">
                      <span style="color:white;font-weight:800;font-size:13px;text-shadow:0 1px 4px rgba(0,0,0,0.8)">S${s.season_number}</span>
                    </div>
                  </div>
                  <p style="font-size:11px;font-weight:700;color:white;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Saison ${s.season_number}</p>
                  <p style="font-size:10px;color:rgba(255,255,255,0.4)">${s.episode_count} épisode${s.episode_count>1?'s':''}</p>
                </div>
              `).join('')}
            </div>
            <button onclick="openVidsrcSeries('${movie.id}','${title.replace(/'/g,"\\'").replace(/"/g,'\\"')}','${movie.poster_path||''}','${year}','${rating}')"
              style="width:100%;margin-top:8px;padding:11px;border-radius:8px;border:1px solid rgba(229,9,20,0.35);background:rgba(229,9,20,0.1);color:#e50914;font-size:13px;font-weight:700;cursor:pointer;transition:all 0.2s;display:flex;align-items:center;justify-content:center;gap:8px"
              onmouseover="this.style.background='rgba(229,9,20,0.22)'" onmouseout="this.style.background='rgba(229,9,20,0.1)'">
              Voir tous les épisodes →
            </button>
          </div>` : ''}

          <!-- Cast -->
          ${cast.length ? `
          <div style="padding:0 28px 24px">
            <h4 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#888;margin-bottom:12px">Casting</h4>
            <div style="display:flex;gap:10px;overflow-x:auto;padding-bottom:8px">
              ${cast.map(a => `
                <div onclick="openActorPage(${a.id},'${(a.name||'').replace(/'/g,"\\'")}')" style="flex-shrink:0;text-align:center;width:80px;cursor:pointer;transition:transform 0.2s" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                  <div style="width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,#1a1a2e,#333);margin:0 auto 6px;overflow:hidden;border:2px solid rgba(229,9,20,0.3)">
                    ${a.profile_path ? `<img src="${posterUrl(a.profile_path,'w185')}" style="width:100%;height:100%;object-fit:cover" alt="${a.name}">` : '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:rgba(255,255,255,0.3)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>'}
                  </div>
                  <p style="font-size:10px;color:#ccc;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${a.name}</p>
                  <p style="font-size:9px;color:#666;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${a.character||''}</p>
                </div>`).join('')}
            </div>
          </div>` : ''}

          <!-- Similaires -->
          ${similarMovies.length ? `
          <div style="padding:0 28px 28px">
            <h4 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#888;margin-bottom:12px">Titres Similaires</h4>
            <div style="display:flex;gap:10px;overflow-x:auto;padding-bottom:8px">
              ${similarMovies.map(m => {
                const p = posterUrl(m.poster_path,'w185');
                const t = (m.title||m.name||'').replace(/'/g,"&apos;");
                return `<div onclick="setTimeout(()=>openMovieDetail('${m.id}','${m.media_type || (m.subjectType===2?'tv':'movie') || type}'),100)" style="flex-shrink:0;width:90px;cursor:pointer">
                  <div style="height:130px;border-radius:6px;overflow:hidden;background:#1a1a1a;margin-bottom:6px">
                    ${p ? `<img src="${p}" alt="${t}" style="width:100%;height:100%;object-fit:cover">` : '<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:28px"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 2v20M17 2v20M2 12h20"/></svg></div>'}
                  </div>
                  <p style="font-size:10px;color:#ccc;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.title||m.name}</p>
                </div>`;
              }).join('')}
            </div>
          </div>` : ''}

          <!-- Rating & Reviews -->
          <div id="ratingSection" style="padding:0 28px 24px">
            <h4 id="ratingSectionTitle" style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#888;margin-bottom:16px">Évaluation de la communauté</h4>
            <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:14px 18px;margin-bottom:16px;display:flex;align-items:center;gap:16px">
              <div style="text-align:center">
                <div id="avgStars" style="font-size:28px;font-weight:900;color:#f5c518;line-height:1">—</div>
                <div style="font-size:10px;color:#666;margin-top:2px">/ 5</div>
              </div>
              <div style="flex:1">
                <div style="height:6px;background:rgba(255,255,255,0.08);border-radius:3px;overflow:hidden;margin-bottom:6px"><div id="ratingBarFill" style="height:100%;background:linear-gradient(90deg,#e50914,#f5c518);width:0%;transition:width 0.6s ease;border-radius:3px"></div></div>
                <div id="ratingCount" style="font-size:12px;color:#555">...</div>
              </div>
            </div>
            <div style="background:rgba(229,9,20,0.06);border:1px solid rgba(229,9,20,0.2);border-radius:10px;padding:16px 18px;margin-bottom:8px">
              <p id="ratingGiveLabel" style="font-size:13px;color:#ccc;margin-bottom:10px;font-weight:600">Donnez votre étoile:</p>
              <div id="starPicker" style="display:flex;gap:8px;margin-bottom:12px">
                <span data-v="1" onclick="pickStar(window._currentRatingId,window._currentRatingType,1)" onmouseover="hoverStar(1)" onmouseout="unhoverStar()" style="font-size:30px;cursor:pointer;filter:grayscale(1);opacity:0.4;transition:transform 0.15s">&#9733;</span>
                <span data-v="2" onclick="pickStar(window._currentRatingId,window._currentRatingType,2)" onmouseover="hoverStar(2)" onmouseout="unhoverStar()" style="font-size:30px;cursor:pointer;filter:grayscale(1);opacity:0.4;transition:transform 0.15s">&#9733;</span>
                <span data-v="3" onclick="pickStar(window._currentRatingId,window._currentRatingType,3)" onmouseover="hoverStar(3)" onmouseout="unhoverStar()" style="font-size:30px;cursor:pointer;filter:grayscale(1);opacity:0.4;transition:transform 0.15s">&#9733;</span>
                <span data-v="4" onclick="pickStar(window._currentRatingId,window._currentRatingType,4)" onmouseover="hoverStar(4)" onmouseout="unhoverStar()" style="font-size:30px;cursor:pointer;filter:grayscale(1);opacity:0.4;transition:transform 0.15s">&#9733;</span>
                <span data-v="5" onclick="pickStar(window._currentRatingId,window._currentRatingType,5)" onmouseover="hoverStar(5)" onmouseout="unhoverStar()" style="font-size:30px;cursor:pointer;filter:grayscale(1);opacity:0.4;transition:transform 0.15s">&#9733;</span>
              </div>
              <div style="display:flex;align-items:center;gap:12px;margin-top:4px">
                <button id="submitRatingBtn" onclick="submitRating()" style="background:#e50914;color:white;border:none;padding:9px 24px;border-radius:5px;font-weight:700;font-size:13px;cursor:pointer">Soumettre</button>
                <span id="ratingMsg" style="font-size:12px;color:#888"></span>
              </div>
            </div>
          </div>

          <!-- ── SECTION KÒMANTÈ ── -->
          <div style="padding:0 28px 32px">
            <h4 id="commentSectionTitle" style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#888;margin-bottom:16px">Commentaires <span id="commentCountBadge" style="background:rgba(229,9,20,0.15);color:#e50914;border-radius:20px;padding:2px 8px;font-size:11px;margin-left:6px">0</span></h4>

            <!-- Bwat ekri kòmantè -->
            <div id="commentBox" style="display:flex;gap:12px;margin-bottom:20px">
              <div id="commentAvatar" style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#e50914,#7b0000);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;color:white;flex-shrink:0">?</div>
              <div style="flex:1">
                <textarea id="commentInput" placeholder="Écrire un commentaire..." rows="2"
                  style="width:100%;background:rgba(255,255,255,0.06);border:none;border-bottom:2px solid rgba(255,255,255,0.15);color:#fff;padding:8px 0;font-size:14px;resize:none;box-sizing:border-box;outline:none;font-family:inherit;transition:border-color 0.2s;line-height:1.5"
                  onfocus="this.style.borderColor='#e50914';document.getElementById('commentActions').style.display='flex'"
                  onblur="if(!this.value.trim())document.getElementById('commentActions').style.display='none'"
                ></textarea>
                <div id="commentActions" style="display:none;justify-content:flex-end;gap:8px;margin-top:8px">
                  <button id="commentCancelBtn" onclick="document.getElementById('commentInput').value='';document.getElementById('commentActions').style.display='none'"
                    style="background:none;color:#888;border:none;padding:8px 16px;border-radius:4px;font-size:13px;cursor:pointer;font-weight:600">Annuler</button>
                  <button id="commentSubmitBtn" onclick="submitComment('${id}','${type}')"
                    style="background:#e50914;color:white;border:none;padding:8px 18px;border-radius:4px;font-size:13px;font-weight:700;cursor:pointer;opacity:1">Commenter</button>
                </div>
              </div>
            </div>

            <!-- Lis kòmantè yo -->
            <div id="commentsList" style="display:flex;flex-direction:column;gap:0"></div>
            <div id="commentsLoading" style="text-align:center;padding:16px;color:#555;font-size:13px">Chargement des commentaires...</div>
          </div>
        `;
        loadRatings(window._currentRatingId, window._currentRatingType);
        loadLikes(window._currentRatingId, window._currentRatingType);
        loadComments(window._currentRatingId, window._currentRatingType);
        // Avatar itilizatè
        const _cu = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const _av = document.getElementById('commentAvatar');
        if (_av && _cu.email) _av.textContent = _cu.email[0].toUpperCase();
        // Aplike tradiksyon aktyèl la nan seksyon modal la
        if (typeof applyLang === 'function') applyLang();
      } catch(err) {
        content.innerHTML = `<div style="padding:40px;text-align:center;color:#888">${currentLang==='en' ? 'Error: unable to load movie details.' : 'Erreur : impossible de charger les détails.'}<br><small>${err.message}</small></div>`;
      }
    }

    // ─── RATING / REVIEW SYSTEM ───

    async function loadRatings(movieId, movieType) {
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/ratings?movie_id=eq.${movieId}&movie_type=eq.${movieType}&order=created_at.desc&limit=20`, {
          headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (getToken() || SUPABASE_KEY) }
        });
        const rows = await res.json();
        const avgEl = document.getElementById('avgStars');
        const countEl = document.getElementById('ratingCount');
        const barEl = document.getElementById('ratingBarFill');
        const listEl = document.getElementById('reviewsList');
        const badgeEl = document.getElementById('modalUserRatingBadge');
        if (!avgEl) return;

        if (!rows || rows.length === 0) {
          avgEl.textContent = '—';
          countEl.textContent = t('rating.none');
          barEl.style.width = '0%';
          if (listEl) listEl.innerHTML = '';
          return;
        }

        const avg = (rows.reduce((s, r) => s + r.stars, 0) / rows.length).toFixed(1);
        avgEl.textContent = avg;
        countEl.textContent = `${rows.length} ${t('rating.count')}`;
        barEl.style.width = `${(avg / 5) * 100}%`;
        if (badgeEl) { badgeEl.textContent = `👥 ${avg}/5`; badgeEl.style.display = 'inline'; }

        // Montre zetwal itilizatè aktyèl la
        const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const myRow = user.email ? rows.find(r => r.user_email === user.email) : null;
        if (myRow) {
          window._currentRatingSelected = myRow.stars;
          updateStarUI(myRow.stars);
          const msg = document.getElementById('ratingMsg');
          if (msg) msg.textContent = t('rating.already');
        }
      } catch(e) {
        const countEl = document.getElementById('ratingCount');
        if (countEl) countEl.textContent = t('rating.error');
      }
    }

    function updateStarUI(selected) {
      const stars = document.querySelectorAll('#starPicker span');
      stars.forEach((s, i) => {
        if (i < selected) {
          s.style.filter = 'none'; s.style.opacity = '1'; s.style.color = '#f5c518';
        } else {
          s.style.filter = 'grayscale(1)'; s.style.opacity = '0.4'; s.style.color = '';
        }
      });
    }

    function hoverStar(n) {
      document.querySelectorAll('#starPicker span').forEach((s, i) => {
        s.style.transform = i < n ? 'scale(1.2)' : 'scale(1)';
        s.style.filter = i < n ? 'none' : 'grayscale(1)';
        s.style.opacity = i < n ? '1' : '0.4';
        s.style.color = i < n ? '#f5c518' : '';
      });
    }

    function unhoverStar() {
      updateStarUI(window._currentRatingSelected || 0);
    }

    function pickStar(movieId, movieType, n) {
      window._currentRatingSelected = n;
      window._currentRatingId = movieId;
      window._currentRatingType = movieType;
      updateStarUI(n);
    }

    async function submitRating() {
      const movieId = window._currentRatingId;
      const movieType = window._currentRatingType;
      const stars = window._currentRatingSelected || 0;
      const msg = document.getElementById('ratingMsg');
      const btn = document.getElementById('submitRatingBtn');

      const token = getToken();
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const authToken = token || SUPABASE_KEY;
      if (!user.email) { if (msg) { msg.style.color='#e50914'; msg.textContent=t('rating.login'); } return; }
      if (stars === 0) { if (msg) { msg.style.color='#e50914'; msg.textContent=t('rating.min'); } return; }

      if (btn) { btn.disabled = true; btn.textContent = t('rating.submitting'); }
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/ratings`, {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_KEY,
            'Authorization': 'Bearer ' + authToken,
            'Content-Type': 'application/json',
            'Prefer': 'resolution=merge-duplicates,return=minimal'
          },
          body: JSON.stringify({
            user_email: user.email,
            movie_id: String(movieId),
            movie_type: movieType,
            stars: stars,
            created_at: new Date().toISOString()
          })
        });
        if (res.ok || res.status === 201) {
          if (msg) { msg.style.color='#00c864'; msg.textContent=t('rating.saved'); }
          loadRatings(movieId, movieType);
        } else {
          const err = await res.json();
          if (msg) { msg.style.color='#e50914'; msg.textContent=(currentLang==='en'?'Error: ':'Erreur : ') + (err.message||res.status); }
        }
      } catch(e) {
        if (msg) { msg.style.color='#e50914'; msg.textContent=t('rating.err.conn'); }
      }
      if (btn) { btn.disabled = false; btn.textContent = t('rating.submit'); }
    }

    // ─── FIN RATING SYSTEM ───

    // ─── SYSTÈM KÒMANTÈ ───

    function _timeAgo(dateStr) {
      const diff = (Date.now() - new Date(dateStr)) / 1000;
      if (diff < 60)    return 'Kounye a';
      if (diff < 3600)  return Math.floor(diff/60)   + ' min';
      if (diff < 86400) return Math.floor(diff/3600)  + ' h';
      if (diff < 604800)return Math.floor(diff/86400) + ' j';
      return Math.floor(diff/604800) + ' sem';
    }

    function _commentAvatar(email) {
      const letter = email ? email[0].toUpperCase() : '?';
      const colors = ['#e50914','#0080ff','#00c864','#f5c518','#9b59b6','#e67e22'];
      const idx = email ? email.charCodeAt(0) % colors.length : 0;
      return `<div style="width:36px;height:36px;border-radius:50%;background:${colors[idx]};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;color:white;flex-shrink:0">${letter}</div>`;
    }

    function _renderComment(c, movieId, movieType, isReply) {
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const isOwn = user.email && user.email === c.user_email;
      const indent = isReply ? 'margin-left:48px;' : '';
      const likeKey = 'cmt_like_' + c.id;
      const liked = localStorage.getItem(likeKey) === '1';
      return `
        <div id="cmt-${c.id}" style="${indent}display:flex;gap:12px;padding:14px 0;border-top:1px solid rgba(255,255,255,0.05)">
          ${_commentAvatar(c.user_email)}
          <div style="flex:1;min-width:0">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap">
              <span style="font-size:13px;font-weight:700;color:#ddd">${c.user_email ? c.user_email.split('@')[0] : 'Anonim'}</span>
              <span style="font-size:11px;color:#555">${_timeAgo(c.created_at)}</span>
              ${isOwn ? `<button onclick="deleteComment('${c.id}','${movieId}','${movieType}')" style="background:none;border:none;color:#555;font-size:11px;cursor:pointer;margin-left:auto;padding:0" title="Efase">🗑</button>` : ''}
            </div>
            <p style="font-size:14px;color:rgba(255,255,255,0.8);line-height:1.6;margin:0 0 8px;word-break:break-word">${c.body.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</p>
            <div style="display:flex;align-items:center;gap:16px">
              <button onclick="likeComment('${c.id}')" id="cmtLikeBtn-${c.id}"
                style="background:none;border:none;color:${liked?'#e50914':'#666'};font-size:12px;cursor:pointer;display:flex;align-items:center;gap:4px;padding:0;transition:color 0.2s">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 12v8h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/></svg> <span id="cmtLikeCount-${c.id}">${c.likes_count||0}</span>
              </button>
              ${!isReply ? `<button onclick="showReplyBox('${c.id}','${movieId}','${movieType}')"
                style="background:none;border:none;color:#666;font-size:12px;font-weight:600;cursor:pointer;padding:0;transition:color 0.2s"
                onmouseover="this.style.color='#ccc'" onmouseout="this.style.color='#666'">↩ Reponn</button>` : ''}
            </div>
            ${!isReply ? `<div id="replyBox-${c.id}" style="display:none;margin-top:10px"></div>
            <div id="replies-${c.id}" style="margin-top:4px"></div>` : ''}
          </div>
        </div>`;
    }

    async function loadComments(movieId, movieType) {
      const listEl    = document.getElementById('commentsList');
      const loadEl    = document.getElementById('commentsLoading');
      const badgeEl   = document.getElementById('commentCountBadge');
      if (!listEl) return;
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/comments?movie_id=eq.${movieId}&movie_type=eq.${movieType}&parent_id=is.null&order=created_at.desc&limit=30`,
          { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (getToken()||SUPABASE_KEY) } }
        );
        if (!res.ok) throw new Error('table');
        const rows = await res.json();
        if (loadEl) loadEl.style.display = 'none';
        if (!Array.isArray(rows) || rows.length === 0) {
          listEl.innerHTML = '<p style="text-align:center;color:#555;font-size:13px;padding:16px 0">' + t('comment.none') + '</p>';
          if (badgeEl) badgeEl.textContent = '0';
          return;
        }
        if (badgeEl) badgeEl.textContent = rows.length;
        listEl.innerHTML = rows.map(c => _renderComment(c, movieId, movieType, false)).join('');
        // Chaje repons pou chak kòmantè
        rows.forEach(c => loadReplies(c.id, movieId, movieType));
      } catch(e) {
        if (loadEl) loadEl.style.display = 'none';
        listEl.innerHTML = '<p style="text-align:center;color:#555;font-size:13px;padding:16px 0">' + (typeof t === 'function' ? t('comment.error') || 'Impossible de charger les commentaires.' : 'Impossible de charger les commentaires.') + '</p>';
      }
    }

    async function loadReplies(parentId, movieId, movieType) {
      const el = document.getElementById('replies-' + parentId);
      if (!el) return;
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/comments?parent_id=eq.${parentId}&order=created_at.asc&limit=20`,
          { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (getToken()||SUPABASE_KEY) } }
        );
        if (!res.ok) return;
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          el.innerHTML = rows.map(c => _renderComment(c, movieId, movieType, true)).join('');
        }
      } catch(e) {}
    }

    async function submitComment(movieId, movieType) {
      const input = document.getElementById('commentInput');
      const body  = (input?.value || '').trim();
      const user  = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (!user.email) { alert(currentLang==='en' ? 'Please sign in before commenting.' : 'Connectez-vous avant de commenter.'); return; }
      if (!body) return;
      input.disabled = true;
      // Itilize token JWT si disponib, sinon anon key (policy permite tous)
      const authToken = getToken() || SUPABASE_KEY;
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_KEY,
            'Authorization': 'Bearer ' + authToken,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
          },
          body: JSON.stringify({
            movie_id: String(movieId),
            movie_type: movieType,
            user_email: user.email,
            body: body,
            parent_id: null,
            likes_count: 0,
            created_at: new Date().toISOString()
          })
        });
        if (res.ok || res.status === 201) {
          input.value = '';
          document.getElementById('commentActions').style.display = 'none';
          loadComments(movieId, movieType);
        } else {
          const errData = await res.text();
          console.error('Comment POST error:', res.status, errData);
          alert((currentLang==='en' ? 'Error ' : 'Erreur ') + res.status + (currentLang==='en' ? ': unable to post comment.' : ' : impossible de publier le commentaire.'));
        }
      } catch(e) { alert(currentLang==='en' ? 'Connection error.' : 'Erreur de connexion.'); }
      input.disabled = false;
    }

    function showReplyBox(parentId, movieId, movieType) {
      const box = document.getElementById('replyBox-' + parentId);
      if (!box) return;
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (box.innerHTML) { box.innerHTML = ''; return; }
      box.innerHTML = `
        <div style="display:flex;gap:10px;align-items:flex-start">
          ${_commentAvatar(user.email)}
          <div style="flex:1">
            <textarea id="replyInput-${parentId}" placeholder="Reponn..." rows="2"
              style="width:100%;background:rgba(255,255,255,0.06);border:none;border-bottom:2px solid #e50914;color:#fff;padding:6px 0;font-size:13px;resize:none;box-sizing:border-box;outline:none;font-family:inherit"></textarea>
            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px">
              <button onclick="document.getElementById('replyBox-${parentId}').innerHTML=''"
                style="background:none;color:#888;border:none;padding:6px 12px;border-radius:4px;font-size:12px;cursor:pointer;font-weight:600">Anile</button>
              <button onclick="submitReply('${parentId}','${movieId}','${movieType}')"
                style="background:#e50914;color:white;border:none;padding:6px 14px;border-radius:4px;font-size:12px;font-weight:700;cursor:pointer">Reponn</button>
            </div>
          </div>
        </div>`;
      document.getElementById('replyInput-' + parentId)?.focus();
    }

    async function submitReply(parentId, movieId, movieType) {
      const input = document.getElementById('replyInput-' + parentId);
      const body  = (input?.value || '').trim();
      const user  = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (!user.email) { alert(currentLang==='en' ? 'Please sign in first.' : 'Connectez-vous d\'abord.'); return; }
      if (!body) return;
      const authToken = getToken() || SUPABASE_KEY;
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_KEY,
            'Authorization': 'Bearer ' + authToken,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
          },
          body: JSON.stringify({
            movie_id: String(movieId),
            movie_type: movieType,
            user_email: user.email,
            body: body,
            parent_id: String(parentId),
            likes_count: 0,
            created_at: new Date().toISOString()
          })
        });
        if (res.ok || res.status === 201) {
          document.getElementById('replyBox-' + parentId).innerHTML = '';
          loadReplies(parentId, movieId, movieType);
          // Aktializasyon kont
          const badge = document.getElementById('commentCountBadge');
          if (badge) badge.textContent = parseInt(badge.textContent||0) + 1;
        }
      } catch(e) {}
    }

    async function deleteComment(commentId, movieId, movieType) {
      const user  = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (!user.email) return;
      if (!confirm(currentLang==='en' ? 'Delete this comment?' : 'Supprimer ce commentaire ?')) return;
      const authToken = getToken() || SUPABASE_KEY;
      try {
        await fetch(`${SUPABASE_URL}/rest/v1/comments?id=eq.${commentId}&user_email=eq.${encodeURIComponent(user.email)}`, {
          method: 'DELETE',
          headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + authToken }
        });
        const el = document.getElementById('cmt-' + commentId);
        if (el) el.remove();
        const badge = document.getElementById('commentCountBadge');
        if (badge) badge.textContent = Math.max(0, parseInt(badge.textContent||1) - 1);
      } catch(e) {}
    }

    async function likeComment(commentId) {
      const key = 'cmt_like_' + commentId;
      const liked = localStorage.getItem(key) === '1';
      const newLiked = !liked;
      const btn = document.getElementById('cmtLikeBtn-' + commentId);
      const countEl = document.getElementById('cmtLikeCount-' + commentId);
      const cur = parseInt(countEl?.textContent || 0);
      if (newLiked) { localStorage.setItem(key, '1'); if(btn) btn.style.color='#e50914'; if(countEl) countEl.textContent = cur + 1; }
      else           { localStorage.removeItem(key);   if(btn) btn.style.color='#666';   if(countEl) countEl.textContent = Math.max(0, cur - 1); }
      // Aktializasyon Supabase
      try {
        await fetch(`${SUPABASE_URL}/rest/v1/comments?id=eq.${commentId}`, {
          method: 'PATCH',
          headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (getToken()||SUPABASE_KEY), 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
          body: JSON.stringify({ likes_count: newLiked ? cur + 1 : Math.max(0, cur - 1) })
        });
      } catch(e) {}
    }

    // ─── FIN SYSTÈM KÒMANTÈ ───

    // ─── LIKE / DISLIKE SYSTEM ───

    function _likeKey(movieId, type) { return `dob_like_${type}_${movieId}`; }

    async function loadLikes(movieId, movieType) {
      const likeEl    = document.getElementById('likeCount' + movieId);
      const dislikeEl = document.getElementById('dislikeCount' + movieId);
      const likeBtn   = document.getElementById('likeBtn' + movieId);
      const dislikeBtn= document.getElementById('dislikeBtn' + movieId);
      if (!likeEl || !dislikeEl) return;

      const myVote = localStorage.getItem(_likeKey(movieId, movieType));
      _applyLikeBtnStyle(likeBtn, myVote === 'like');
      _applyDislikeBtnStyle(dislikeBtn, myVote === 'dislike');

      try {
        const headers = { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (getToken() || SUPABASE_KEY) };
        const res = await fetch(`${SUPABASE_URL}/rest/v1/likes?movie_id=eq.${movieId}&movie_type=eq.${movieType}&select=vote`, { headers });
        if (!res.ok) throw new Error('table_missing');
        const rows = await res.json();
        if (!Array.isArray(rows)) throw new Error('bad_response');
        const likes    = rows.filter(r => r.vote === 'like').length;
        const dislikes = rows.filter(r => r.vote === 'dislike').length;
        likeEl.textContent    = likes    > 0 ? likes    : '';
        dislikeEl.textContent = dislikes > 0 ? dislikes : '';
      } catch(e) {
        // Tablo pa egziste oswa erreur — kache chif yo
        likeEl.textContent    = '';
        dislikeEl.textContent = '';
      }
    }

    function _applyLikeBtnStyle(btn, active) {
      if (!btn) return;
      btn.classList.toggle('active', active);
    }
    function _applyDislikeBtnStyle(btn, active) {
      if (!btn) return;
      btn.classList.toggle('active', active);
      if (active) { btn.style.color = '#e50914'; } else { btn.style.color = ''; }
    }

    async function toggleLike(movieId, movieType, vote) {
      const token = getToken();
      const user  = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const key   = _likeKey(movieId, movieType);
      const myVote = localStorage.getItem(key);
      const newVote = myVote === vote ? null : vote;

      const likeBtn    = document.getElementById('likeBtn'    + movieId);
      const dislikeBtn = document.getElementById('dislikeBtn' + movieId);
      const likeEl     = document.getElementById('likeCount'    + movieId);
      const dislikeEl  = document.getElementById('dislikeCount' + movieId);

      _applyLikeBtnStyle(likeBtn,       newVote === 'like');
      _applyDislikeBtnStyle(dislikeBtn, newVote === 'dislike');

      // Aktializasyon kont lokal imedyatman
      const curLike    = parseInt(likeEl?.textContent)    || 0;
      const curDislike = parseInt(dislikeEl?.textContent) || 0;
      if (newVote === 'like') {
        if (likeEl)    likeEl.textContent    = curLike + 1;
        if (myVote === 'dislike' && dislikeEl) dislikeEl.textContent = Math.max(0, curDislike - 1) || '';
      } else if (newVote === 'dislike') {
        if (dislikeEl) dislikeEl.textContent = curDislike + 1;
        if (myVote === 'like' && likeEl)    likeEl.textContent    = Math.max(0, curLike - 1) || '';
      } else {
        if (myVote === 'like'    && likeEl)    likeEl.textContent    = Math.max(0, curLike - 1)    || '';
        if (myVote === 'dislike' && dislikeEl) dislikeEl.textContent = Math.max(0, curDislike - 1) || '';
      }

      if (newVote) localStorage.setItem(key, newVote); else localStorage.removeItem(key);

      if (token && user.email) {
        try {
          if (newVote) {
            await fetch(`${SUPABASE_URL}/rest/v1/likes`, {
              method: 'POST',
              headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': 'Bearer ' + token,
                'Content-Type': 'application/json',
                'Prefer': 'resolution=merge-duplicates,return=minimal'
              },
              body: JSON.stringify({
                user_email: user.email,
                movie_id: String(movieId),
                movie_type: movieType,
                vote: newVote,
                created_at: new Date().toISOString()
              })
            });
          } else {
            await fetch(`${SUPABASE_URL}/rest/v1/likes?movie_id=eq.${movieId}&movie_type=eq.${movieType}&user_email=eq.${encodeURIComponent(user.email)}`, {
              method: 'DELETE',
              headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + token }
            });
          }
        } catch(e) { /* silans */ }
      }
      // Rechaje kont reyèl an background
      loadLikes(movieId, movieType);
    }

    // ─── FIN LIKE / DISLIKE ───

    function closeInfoPage() {
      // Retounen nan paj anvan an (oubyen paj akèy la)
      try {
        if (history.state && history.state.page === 'infoPage' && window.history.length > 1) {
          window.history.back();
          return;
        }
      } catch(e) {}
      showPage('homePage');
      // Rèmèt meta tags pou paj akèy la
      if (typeof resetSEOMeta === 'function') resetSEOMeta();
    }

    // ─── WATCHLIST RENDER ───

    // ─── GENRE TABS (fix — filtre tout seksyon yo) ───
    const GENRE_IDS = { 'Action':28, 'Comedie':35, 'Horreur':27, 'Romance':10749, 'Sci-Fi':878, 'Drama':18 };

    async function activateTab(btn) {
      const tab = btn.getAttribute('data-tab') || btn.textContent.trim();

      // "Tout" rete sou paj akèy la e retabli kontni orijinal
      if (tab === 'Tout') {
        document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
        try {
          const url = new URL(window.location.href);
          url.searchParams.delete('genre');
          history.replaceState(null, '', url.toString());
        } catch(e) {}
        loadMovies();
        return;
      }

      // Pou tout lòt tab yo: louvri yon paj kategori separe, e pa chanje tab aktif la
      const CATEGORY_LABELS = {
        'Trending': '🔥 Trending',
        'Action': '💥 Action',
        'Comedie': '😂 Comédie',
        'Horreur': '👻 Horreur',
        'Romance': '❤️ Romance',
        'Sci-Fi': '🚀 Sci-Fi',
        'Series': '📺 Séries',
        'Anime': '🎌 Anime',
        'Drama': '🎭 Drama',
        'Kreyol': '🇭🇹 Kreyòl',
        'Francais': '🇫🇷 Français',
        'Top 10': '🏆 Top 10',
      };
      const label = CATEGORY_LABELS[tab] || tab;

      if (tab === 'Trending') { await openCategoryPage(label, 'trending', null); return; }
      if (tab === 'Series')   { await openCategoryPage(label, 'genre', null); return; }
      if (tab === 'Anime')    { await openCategoryPage(label, 'genre', 16); return; }
      if (tab === 'Drama')    { openDramaPage('all'); return; }
      if (tab === 'Kreyol')   { showPage('haitiPage'); return; }
      if (tab === 'Francais') { await openCategoryPage(label, 'lang', null); return; }
      if (tab === 'Top 10')   { await openCategoryPage(label, 'trending', null); return; }
      const genreId = GENRE_IDS[tab];
      if (genreId) { await openCategoryPage(label, 'genre', genreId); return; }
    }
    async function filterAllSections(mode, genreId) {
      const sections = [
        { id:'popularMovies',  label:'🔥 Films Populaires' },
        { id:'newMovies',      label:'🆕 Nouvelles Sorties' },
        { id:'trendingSeries', label:'📺 Séries Tendances'  },
      ];
      sections.forEach(s => {
        const el = document.getElementById(s.id);
        if (el) el.innerHTML = skeletonCards();
      });

      try {
        if (mode === 'tv') {
          const [pop, trend] = await Promise.all([
            DEMO_MODE ? {results:DEMO_SERIES} : tmdb('/tv/popular'),
            DEMO_MODE ? {results:DEMO_SERIES} : tmdb('/tv/top_rated'),
          ]);
          document.getElementById('popularMovies').innerHTML  = pop.results.slice(0,12).map(m=>createMovieCard(m,'tv')).join('');
          document.getElementById('newMovies').innerHTML      = trend.results.slice(0,12).map(m=>createMovieCard(m,'tv')).join('');
          document.getElementById('trendingSeries').innerHTML = [...pop.results].reverse().slice(0,12).map(m=>createMovieCard(m,'tv')).join('');

        } else if (mode === 'top10') {
          const data = DEMO_MODE ? {results:DEMO_MOVIES} : await tmdb('/trending/movie/week');
          const top = data.results.slice(0,10);
          document.getElementById('popularMovies').innerHTML  = top.map((m,i)=>createTop10Card(m,i,'movie')).join('');
          document.getElementById('newMovies').innerHTML      = top.map(m=>createMovieCard(m,'movie')).join('');
          document.getElementById('trendingSeries').innerHTML = DEMO_SERIES.slice(0,6).map(m=>createMovieCard(m,'tv')).join('');

        } else if (mode === 'anime') {
          // Genre 16 = Animation, filtre anime japonè
          const [animeTV, animeMovie] = await Promise.all([
            DEMO_MODE
              ? {results: DEMO_SERIES.filter(m=>m.genre_ids&&m.genre_ids.includes(16))}
              : tmdb('/discover/tv', '&with_genres=16&with_origin_country=JP&sort_by=popularity.desc'),
            DEMO_MODE
              ? {results: DEMO_MOVIES.filter(m=>m.genre_ids&&m.genre_ids.includes(16))}
              : tmdb('/discover/movie', '&with_genres=16&with_origin_country=JP&sort_by=popularity.desc'),
          ]);
          const tvList = animeTV.results.length ? animeTV.results : DEMO_SERIES;
          const movList = animeMovie.results.length ? animeMovie.results : DEMO_MOVIES;
          document.getElementById('popularMovies').innerHTML  = tvList.slice(0,12).map(m=>createMovieCard(m,'tv')).join('');
          document.getElementById('newMovies').innerHTML      = movList.slice(0,12).map(m=>createMovieCard(m,'movie')).join('');
          document.getElementById('trendingSeries').innerHTML = tvList.slice(0,12).map(m=>createMovieCard(m,'tv')).join('');
          // Mete ajou seksyon Anime row tou
          const animeEl = document.getElementById('animeRow');
          if(animeEl) animeEl.innerHTML = tvList.slice(0,12).map(m=>createMovieCard(m,'tv')).join('');

        } else if (mode === 'genre' && genreId) {
          const [mov, ser] = await Promise.all([
            DEMO_MODE
              ? {results: DEMO_MOVIES.filter(m=>m.genre_ids.includes(genreId))}
              : tmdb('/discover/movie', `&with_genres=${genreId}&sort_by=popularity.desc`),
            DEMO_MODE
              ? {results: DEMO_SERIES.filter(m=>m.genre_ids.includes(genreId))}
              : tmdb('/discover/tv', `&with_genres=${genreId}&sort_by=popularity.desc`),
          ]);
          const movList = mov.results.length ? mov.results : DEMO_MOVIES;
          const serList = ser.results.length ? ser.results : DEMO_SERIES;
          document.getElementById('popularMovies').innerHTML  = movList.slice(0,12).map(m=>createMovieCard(m,'movie')).join('');
          document.getElementById('newMovies').innerHTML      = movList.slice(0,12).map(m=>createMovieCard(m,'movie')).join('');
          document.getElementById('trendingSeries').innerHTML = serList.slice(0,12).map(m=>createMovieCard(m,'tv')).join('');

        } else if (mode === 'trending') {
          const [mov, ser] = await Promise.all([
            DEMO_MODE ? {results:DEMO_MOVIES} : tmdb('/trending/movie/week'),
            DEMO_MODE ? {results:DEMO_SERIES} : tmdb('/trending/tv/week'),
          ]);
          document.getElementById('popularMovies').innerHTML  = mov.results.slice(0,12).map(m=>createMovieCard(m,'movie')).join('');
          document.getElementById('newMovies').innerHTML      = ser.results.slice(0,12).map(m=>createMovieCard(m,'tv')).join('');
          document.getElementById('trendingSeries').innerHTML = mov.results.slice(0,12).map(m=>createMovieCard(m,'movie')).join('');

        } else if (mode === 'kreyol') {
          // Filmy ayisyen - lang kreyo / peyi HT
          const [movHT, movFR] = await Promise.all([
            DEMO_MODE ? {results:DEMO_MOVIES} : tmdb('/discover/movie', '&with_original_language=fr&region=HT&sort_by=popularity.desc'),
            DEMO_MODE ? {results:DEMO_SERIES} : tmdb('/discover/tv',    '&with_original_language=fr&with_origin_country=HT&sort_by=popularity.desc'),
          ]);
          const movList2 = movHT.results.length ? movHT.results : DEMO_MOVIES;
          const serList2 = movFR.results.length ? movFR.results : DEMO_SERIES;
          document.getElementById('popularMovies').innerHTML  = movList2.slice(0,12).map(m=>createMovieCard(m,'movie')).join('');
          document.getElementById('newMovies').innerHTML      = movList2.slice(0,12).map(m=>createMovieCard(m,'movie')).join('');
          document.getElementById('trendingSeries').innerHTML = serList2.slice(0,12).map(m=>createMovieCard(m,'tv')).join('');

        } else if (mode === 'lang') {
          const [mov, ser] = await Promise.all([
            DEMO_MODE ? {results:DEMO_MOVIES} : tmdb('/discover/movie', '&with_original_language='+genreId+'&sort_by=popularity.desc'),
            DEMO_MODE ? {results:DEMO_SERIES} : tmdb('/discover/tv',    '&with_original_language='+genreId+'&sort_by=popularity.desc'),
          ]);
          const movListL = mov.results.length ? mov.results : DEMO_MOVIES;
          const serListL = ser.results.length ? ser.results : DEMO_SERIES;
          document.getElementById('popularMovies').innerHTML  = movListL.slice(0,12).map(m=>createMovieCard(m,'movie')).join('');
          document.getElementById('newMovies').innerHTML      = movListL.slice(0,12).map(m=>createMovieCard(m,'movie')).join('');
          document.getElementById('trendingSeries').innerHTML = serListL.slice(0,12).map(m=>createMovieCard(m,'tv')).join('');
        }
      } catch(e) {
        sections.forEach(s => {
          const el = document.getElementById(s.id);
          if (el) el.innerHTML = DEMO_MOVIES.map(m=>createMovieCard(m,'movie')).join('');
        });
      }
    }

    // ─── PROFIL ───
    const DEFAULT_PROFILES = [
      { id:'main',  name:'Principal', color:'#e50914', adult:true  },
      { id:'kids',  name:'Enfants',   color:'#00b4d8', adult:false },
    ];
    let activeProfileId = 'main';

    function getProfiles() {
      const stored = localStorage.getItem('dob_profiles');
      return stored ? JSON.parse(stored) : DEFAULT_PROFILES;
    }
    function saveProfiles(p) { localStorage.setItem('dob_profiles', JSON.stringify(p)); }

    function renderProfileSelector() {
      const profiles = getProfiles();
      const sel = document.getElementById('profileSelector');
      if (!sel) return;
      sel.innerHTML = profiles.map(p => `
        <div onclick="switchProfile('${p.id}')" style="
          display:flex;flex-direction:column;align-items:center;gap:10px;cursor:pointer;
          transition:transform 0.2s" onmouseover="this.style.transform='scale(1.08)'" onmouseout="this.style.transform='scale(1)'">
          <div style="
            width:72px;height:72px;border-radius:12px;
            background:${p.color};display:flex;align-items:center;justify-content:center;
            font-family:'Bebas Neue',sans-serif;font-size:28px;letter-spacing:1px;
            border:3px solid ${p.id===activeProfileId?'white':'transparent'};
            box-shadow:${p.id===activeProfileId?'0 0 20px rgba(255,255,255,0.2)':'none'};
            transition:all 0.2s">
            ${p.name.charAt(0)}
          </div>
          <span style="font-size:13px;font-weight:${p.id===activeProfileId?700:400};color:${p.id===activeProfileId?'white':'#888'}">${p.name}</span>
          ${p.id!=='main'&&p.id!=='kids' ? `<span onclick="event.stopPropagation();deleteProfile('${p.id}')" style="font-size:10px;color:#555;cursor:pointer">Supprimer</span>` : ''}
        </div>`).join('');
    }

    function switchProfile(id) {
      activeProfileId = id;
      const profiles = getProfiles();
      const p = profiles.find(pr=>pr.id===id);
      if (p) {
        const av = document.getElementById('userAvatar');
        const photo = localStorage.getItem(_avatarKey('dob_avatar_photo'));
        if (av && !photo) { av.innerHTML = p.name.charAt(0); av.style.background = p.color; }
      }
      renderProfileSelector();
    }

    function addProfile() {
      const name = prompt('Nom du nouveau profil:');
      if (!name || !name.trim()) return;
      const colors = ['#f77f00','#06d6a0','#7b2d8b','#3a86ff','#ffbe0b'];
      const profiles = getProfiles();
      const newP = { id: 'p_'+Date.now(), name: name.trim(), color: colors[profiles.length%colors.length], adult: true };
      profiles.push(newP);
      saveProfiles(profiles);
      renderProfileSelector();
    }

    function deleteProfile(id) {
      if (!confirm('Supprimer ce profil?')) return;
      let profiles = getProfiles().filter(p=>p.id!==id);
      saveProfiles(profiles);
      if (activeProfileId===id) activeProfileId='main';
      renderProfileSelector();
    }

    function renderAccountInfo() {
      const el = document.getElementById('accountInfo');
      if (!el) return;
      const user = JSON.parse(localStorage.getItem('currentUser')||'{}');
      const vip = isVIP();
      el.innerHTML = [
        { label: t('profile.name'),   value: user.name||'—' },
        { label: t('profile.email'),  value: user.email||'—' },
        { label: t('profile.plan'),   value: vip ? '<span style="color:#f5c518;font-weight:700">👑 DOBERTO VIP</span>' : '<span style="color:#e50914;font-weight:700">DOBERTO FREE</span>' },
        { label: t('profile.since'),  value: new Date().getFullYear() },
        { label: t('profile.active'), value: getProfiles().find(p=>p.id===activeProfileId)?.name||(currentLang==='en'?'Main':'Principal') },
        { label: t('profile.list'),   value: getWatchlist().length },
      ].map(item=>`
        <div style="background:#1a1a1a;border-radius:8px;padding:14px 16px">
          <p style="font-size:11px;color:#555;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">${item.label}</p>
          <p style="font-size:14px;font-weight:500">${item.value}</p>
        </div>`).join('');
      renderVipSection();
    }

    function renderVipSection() {
      const el = document.getElementById('vipProfileSection');
      if (!el) return;
      const vip = isVIP();
      if (vip) {
        el.innerHTML = `
          <div style="background:linear-gradient(135deg,#1a1500,#2a2000);border:1px solid rgba(245,197,24,0.35);border-radius:12px;padding:24px;display:flex;align-items:center;gap:20px;flex-wrap:wrap;">
            <div style="font-size:44px;flex-shrink:0;">👑</div>
            <div style="flex:1;min-width:180px;">
              <div style="color:#f5c518;font-size:18px;font-weight:800;margin-bottom:4px;">Membre VIP Actif</div>
              <div style="color:rgba(255,255,255,0.5);font-size:13px;line-height:1.5;">Accès illimité · Sans publicité · Avant-premières</div>
            </div>
            <div style="background:rgba(245,197,24,0.1);border:1px solid rgba(245,197,24,0.2);border-radius:8px;padding:8px 18px;color:#f5c518;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">✓ Actif</div>
          </div>`;
      } else {
        el.innerHTML = `
          <div style="background:#111;border:1px solid rgba(255,255,255,0.07);border-radius:14px;overflow:hidden;">
            <!-- Header -->
            <div style="background:linear-gradient(135deg,#1a1200,#0d0d0d);padding:20px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,0.06);">
              <div>
                <div style="color:white;font-size:16px;font-weight:800;letter-spacing:0.3px;">DOBERTO-FLIX <span style="color:#f5c518;">VIP</span></div>
                <div style="color:rgba(255,255,255,0.4);font-size:12px;margin-top:3px;">Accès illimité · Sans publicité</div>
              </div>
              <div style="text-align:right;">
                <div style="color:#f5c518;font-size:26px;font-weight:900;line-height:1;">$5</div>
                <div style="color:rgba(255,255,255,0.3);font-size:10px;">/mois</div>
              </div>
            </div>
            <!-- Features -->
            <div style="padding:16px;display:grid;grid-template-columns:1fr 1fr;gap:8px;border-bottom:1px solid rgba(255,255,255,0.06);">
              <div style="display:flex;align-items:center;gap:8px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e50914" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
                <span style="color:rgba(255,255,255,0.7);font-size:12px;font-weight:600;">Sans publicité</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f5c518" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <span style="color:rgba(255,255,255,0.7);font-size:12px;font-weight:600;">Badge VIP</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4dff91" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span style="color:rgba(255,255,255,0.7);font-size:12px;font-weight:600;">Accès total</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4dff91" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span style="color:rgba(255,255,255,0.7);font-size:12px;font-weight:600;">Avant-premières</span>
              </div>
            </div>
            <!-- Buttons -->
            <div style="padding:16px;display:flex;flex-direction:column;gap:8px;">
              <a href="mailto:dobertoflix@gmail.com?subject=Abonnement%20VIP%20DOBERTO-FLIX&body=Bonjour%20Doberto%2C%20je%20souhaite%20m%27abonner%20VIP%20sur%20DOBERTO-FLIX%20pour%205%24%2Fmois."
                style="display:flex;align-items:center;justify-content:center;gap:8px;background:#e50914;color:white;padding:13px;border-radius:8px;font-weight:700;font-size:14px;text-decoration:none;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg>
                S'abonner — $5 / mois
              </a>
              <button onclick="openVipCodeModal()" style="width:100%;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);color:rgba(255,255,255,0.6);padding:12px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;">
                J'ai déjà un code VIP
              </button>
            </div>
          </div>`;
      }
    }

    // ─── HISTORIQUE RENDER ───

    function renderWatchHistory() {
      const el      = document.getElementById('watchHistory');
      const emptyEl = document.getElementById('watchHistoryEmpty');
      if (!el) return;
      const hist = JSON.parse(localStorage.getItem('dob_history') || '[]');
      if (!hist.length) {
        el.innerHTML = '';
        el.style.display = 'none';
        if (emptyEl) emptyEl.style.display = 'block';
        return;
      }
      if (emptyEl) emptyEl.style.display = 'none';
      el.style.display = 'flex';
      el.innerHTML = hist.map(h => {
        const poster = h.posterPath ? posterUrl(h.posterPath, 'w185') : '';
        const ago = timeAgo(h.watchedAt);
        return `<div onclick="openMovieDetail(${h.id},'${h.type}')" style="flex-shrink:0;width:88px;cursor:pointer;transition:transform 0.2s;"
          onmouseover="this.style.transform='scale(1.06)'" onmouseout="this.style.transform='scale(1)'">
          <div style="height:128px;border-radius:8px;overflow:hidden;background:#1a1a1a;margin-bottom:6px;position:relative;">
            ${poster ? `<img src="${poster}" style="width:100%;height:100%;object-fit:cover;" alt="${h.title}" loading="lazy">` : iconFallback(26)}
            <div style="position:absolute;bottom:0;left:0;right:0;height:36px;background:linear-gradient(transparent,rgba(0,0,0,0.75));"></div>
          </div>
          <p style="font-size:10px;color:#ccc;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0 0 2px;">${h.title}</p>
          <p style="font-size:9px;color:#555;margin:0;">${ago}</p>
        </div>`;
      }).join('');
      // Mete ajou stat hero
      const sc = document.getElementById('statHistCount');
      if (sc) sc.textContent = hist.length;
    }

    function clearHistory() {
      if (!confirm('Effacer tout l\'historique?')) return;
      localStorage.removeItem('dob_history');
      // Efase nan Supabase tou
      const token = getToken();
      const user  = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (token && user.email) {
        fetch(`${SUPABASE_URL}/rest/v1/watch_history?user_email=eq.${encodeURIComponent(user.email)}`, {
          method : 'DELETE',
          headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + token },
        }).catch(() => {});
      }
      renderWatchHistory();
    }

    // ── Senkronize istwa depi Supabase ──
    async function dobSyncHistory() {
      const btn  = document.getElementById('syncHistBtn');
      const lbl  = document.getElementById('histSyncLabel');
      if (btn) { btn.style.animation = 'dobSpin 0.8s linear infinite'; btn.style.display = 'inline-flex'; }
      const token = getToken();
      const user  = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (token && user.email) {
        try {
          const rows = await fetch(
            `${SUPABASE_URL}/rest/v1/watch_history?user_email=eq.${encodeURIComponent(user.email)}&order=watched_at.desc&limit=30`,
            { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + token } }
          ).then(r => r.json());
          if (Array.isArray(rows) && rows.length) {
            const merged = rows.map(d => ({
              id: d.movie_id, type: d.movie_type, title: d.movie_title,
              posterPath: d.poster_path, watchedAt: new Date(d.watched_at).getTime(),
              watchPercent: d.watch_percent || 0,
              watchSeconds: d.watch_seconds || undefined,
              durationSeconds: d.duration_seconds || undefined,
            }));
            localStorage.setItem('dob_history', JSON.stringify(merged));
            if (lbl) lbl.textContent = `${merged.length} films — synchronisé ✓`;
          }
        } catch(e) {
          if (lbl) lbl.textContent = 'Erreur de synchronisation';
        }
      }
      if (btn) btn.style.animation = '';
      renderWatchHistory();
    }

    // ── Foto profil ──
    function dobOpenPhotoModal() {
      const modal = document.getElementById('dobPhotoModal');
      if (!modal) return;
      const user   = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const letter = (user.name || 'U').charAt(0).toUpperCase();
      const pl = document.getElementById('photoPreviewLetter');
      const pi = document.getElementById('photoPreviewImg');
      if (pl) pl.textContent = letter;
      const saved = localStorage.getItem(_avatarKey('dob_avatar_photo', user.email));
      if (pi) { pi.src = saved || ''; pi.style.display = saved ? 'block' : 'none'; }
      if (pl) pl.style.display = saved ? 'none' : 'block';
      const rb = document.getElementById('dobRemovePhotoBtn');
      if (rb) rb.style.display = saved ? 'block' : 'none';
      modal.style.display = 'flex';
    }
    function dobClosePhotoModal() {
      const m = document.getElementById('dobPhotoModal');
      if (m) m.style.display = 'none';
    }

    function dobHandlePhoto(input) {
      const file = input.files[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) { showToast('⚠ Image trop grande (max 2MB)'); return; }
      const reader = new FileReader();
      reader.onload = e => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX = 220; const ratio = Math.min(MAX / img.width, MAX / img.height);
          canvas.width = img.width * ratio; canvas.height = img.height * ratio;
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          const data = canvas.toDataURL('image/jpeg', 0.85);
          localStorage.setItem(_avatarKey('dob_avatar_photo'), data);
          syncAvatarToSupabase(data, null);
          dobApplyAvatar(data, null);
          const pi = document.getElementById('photoPreviewImg');
          const pl = document.getElementById('photoPreviewLetter');
          if (pi) { pi.src = data; pi.style.display = 'block'; }
          if (pl) pl.style.display = 'none';
          const rb = document.getElementById('dobRemovePhotoBtn');
          if (rb) rb.style.display = 'block';
          showToast('✅ Photo mise à jour!');
          setTimeout(dobClosePhotoModal, 700);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    function dobRemovePhoto() {
      localStorage.removeItem(_avatarKey('dob_avatar_photo'));
      const savedColorRaw = localStorage.getItem(_avatarKey('dob_avatar_color'));
      syncAvatarToSupabase(null, savedColorRaw ? JSON.parse(savedColorRaw) : null);
      dobApplyAvatar(null, null);
      const pi = document.getElementById('photoPreviewImg');
      const pl = document.getElementById('photoPreviewLetter');
      if (pi) pi.style.display = 'none';
      if (pl) pl.style.display = 'block';
      const rb = document.getElementById('dobRemovePhotoBtn');
      if (rb) rb.style.display = 'none';
      showToast('🗑 Photo supprimée');
      setTimeout(dobClosePhotoModal, 600);
    }

    // Chak kont gen pwòp kle foto/koulè li (pa email), pou yo pa kole youn sou lòt
    function _avatarKey(base, email) {
      const e = email || (JSON.parse(localStorage.getItem('currentUser') || '{}').email) || '_anon';
      return base + ':' + e.toLowerCase();
    }

    // Voye foto/koulè avatar la nan Supabase (profiles) pou l swiv kont lan
    // sou nenpòt aparèy. `photo` se dataURL oswa null; `color` se {c1,c2} oswa null.
    async function syncAvatarToSupabase(photo, color) {
      try {
        const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
        if (!user.email) return;
        if (typeof SUPABASE_URL === 'undefined' || typeof SUPABASE_KEY === 'undefined') return;
        const body = {
          email: user.email,
          avatar_photo: photo || null,
          avatar_color: color ? JSON.stringify(color) : null
        };
        if (user.id) body.id = user.id;
        const res = await fetch(
          SUPABASE_URL + '/rest/v1/profiles?on_conflict=email',
          {
            method: 'POST',
            headers: {
              'apikey': SUPABASE_KEY,
              'Authorization': 'Bearer ' + SUPABASE_KEY,
              'Content-Type': 'application/json',
              'Prefer': 'resolution=merge-duplicates,return=minimal'
            },
            body: JSON.stringify(body)
          }
        );
        if (!res.ok) console.error('avatar sync FAILED', res.status, await res.text());
      } catch(e) { console.warn('avatar sync error:', e); }
    }

    // Chaje foto/koulè avatar la depi Supabase (rele l lè paj chaje / lè moun konekte)
    async function loadAvatarFromSupabase(email) {
      try {
        if (!email) return;
        if (typeof SUPABASE_URL === 'undefined' || typeof SUPABASE_KEY === 'undefined') return;
        const res = await fetch(
          SUPABASE_URL + '/rest/v1/profiles?email=eq.' + encodeURIComponent(email) + '&select=avatar_photo,avatar_color',
          { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY } }
        );
        if (!res.ok) return;
        const rows = await res.json();
        if (!rows || !rows[0]) return;
        const row = rows[0];
        if (row.avatar_photo) {
          localStorage.setItem(_avatarKey('dob_avatar_photo', email), row.avatar_photo);
        } else {
          localStorage.removeItem(_avatarKey('dob_avatar_photo', email));
        }
        if (row.avatar_color) {
          localStorage.setItem(_avatarKey('dob_avatar_color', email), row.avatar_color);
        } else {
          localStorage.removeItem(_avatarKey('dob_avatar_color', email));
        }
        const colors = row.avatar_color ? JSON.parse(row.avatar_color) : null;
        if (typeof dobApplyAvatar === 'function') dobApplyAvatar(row.avatar_photo || null, colors);
      } catch(e) { console.warn('avatar load error:', e); }
    }

    function dobSetAvatarColor(c1, c2) {
      localStorage.setItem(_avatarKey('dob_avatar_color'), JSON.stringify({ c1, c2 }));
      localStorage.removeItem(_avatarKey('dob_avatar_photo'));
      syncAvatarToSupabase(null, { c1, c2 });
      dobApplyAvatar(null, { c1, c2 });
      showToast('✅ Couleur mise à jour!');
      setTimeout(dobClosePhotoModal, 700);
    }

    // Aplika foto/kolè partout (navbar + profil page)
    function dobApplyAvatar(photo, colors) {
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const letter = (user.name || 'U').charAt(0).toUpperCase();

      // Profil page
      const bg = document.getElementById('profileAvatarBg');
      const ph = document.getElementById('profileAvatarPhoto');
      const lt = document.getElementById('profileAvatarLetter');
      if (bg && ph && lt) {
        if (photo) {
          ph.src = photo; ph.style.display = 'block'; lt.style.display = 'none';
        } else {
          ph.style.display = 'none'; lt.style.display = 'block'; lt.textContent = letter;
          if (colors) bg.style.background = `linear-gradient(135deg,${colors.c1},${colors.c2})`;
        }
      }
      // Navbar
      const nav = document.getElementById('userAvatar');
      if (nav) {
        if (photo) {
          nav.innerHTML = `<img src="${photo}" alt="" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:50%;">`;
          nav.style.backgroundImage = '';
          nav.style.background = 'transparent';
        } else {
          nav.innerHTML = letter;
          nav.style.backgroundImage = '';
          nav.style.background = colors ? colors.c1 : 'var(--red)';
        }
      }
    }

    function dobInitAvatar() {
      const photo  = localStorage.getItem(_avatarKey('dob_avatar_photo'));
      const colRaw = localStorage.getItem(_avatarKey('dob_avatar_color'));
      const colors = colRaw ? JSON.parse(colRaw) : null;
      dobApplyAvatar(photo || null, photo ? null : colors);
    }

    // ── Edit nom ──
    function dobOpenEditName() {
      const modal = document.getElementById('dobEditNameModal');
      if (!modal) return;
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const inp  = document.getElementById('editNameInput');
      if (inp) inp.value = user.name || '';
      const msg = document.getElementById('editNameMsg');
      if (msg) msg.style.display = 'none';
      modal.style.display = 'flex';
      setTimeout(() => inp && inp.focus(), 100);
    }
    function dobCloseEditName() {
      const m = document.getElementById('dobEditNameModal');
      if (m) m.style.display = 'none';
    }

    async function dobSaveName() {
      const inp = document.getElementById('editNameInput');
      const btn = document.getElementById('editNameSaveBtn');
      const msg = document.getElementById('editNameMsg');
      if (!inp || !inp.value.trim()) return;
      const newName = inp.value.trim();
      if (btn) { btn.textContent = '…'; btn.disabled = true; }

      // Mete ajou Supabase
      const token = getToken();
      if (token) {
        try {
          await fetch(`${SUPABASE_URL}/auth/v1/user`, {
            method : 'PUT',
            headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
            body   : JSON.stringify({ data: { full_name: newName } }),
          });
        } catch(e) {}
      }
      // Mete ajou localStorage + UI
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      user.name = newName;
      localStorage.setItem('currentUser', JSON.stringify(user));
      const hn = document.getElementById('heroProfileName');
      if (hn) hn.textContent = newName;
      const un = document.getElementById('userName');
      if (un) un.textContent = newName.split(' ')[0];
      const nav = document.getElementById('userAvatar');
      if (nav && !localStorage.getItem(_avatarKey('dob_avatar_photo'))) nav.textContent = newName.charAt(0).toUpperCase();
      const lt = document.getElementById('profileAvatarLetter');
      if (lt) lt.textContent = newName.charAt(0).toUpperCase();

      if (msg) { msg.style.display = 'block'; msg.style.cssText += ';background:rgba(0,190,80,0.1);border:1px solid rgba(0,210,80,0.3);color:#3dff86;'; msg.textContent = '✅ Nom mis à jour!'; }
      if (btn) { btn.textContent = '💾 Sauvegarder'; btn.disabled = false; }
      setTimeout(dobCloseEditName, 1100);
    }

    // ── Chanjman modpas ──
    function dobTogglePassForm() {
      const wrap = document.getElementById('passFormWrap');
      const btn  = document.getElementById('btnTogglePass');
      if (!wrap) return;
      const open = wrap.style.display !== 'none';
      wrap.style.display = open ? 'none' : 'block';
      if (btn) btn.textContent = open ? 'Changer le mot de passe' : '✕ Annuler';
    }

    function dobToggleEye(fieldId, btn) {
      const f = document.getElementById(fieldId);
      if (!f) return;
      const isPass = f.type === 'password';
      f.type = isPass ? 'text' : 'password';
      if (btn) btn.textContent = isPass ? '🙈' : '';
    }

    function dobPassStrength(val) {
      const bar = document.getElementById('passBar');
      const lbl = document.getElementById('passBarLabel');
      if (!bar || !lbl) return;
      let s = 0;
      if (val.length >= 8)  s++;
      if (val.length >= 12) s++;
      if (/[A-Z]/.test(val)) s++;
      if (/[0-9]/.test(val)) s++;
      if (/[^A-Za-z0-9]/.test(val)) s++;
      const lvls = [
        { w:'0%',   bg:'transparent', t:'' },
        { w:'25%',  bg:'#e50914',     t:'Faible' },
        { w:'50%',  bg:'#ff9500',     t:'Moyen' },
        { w:'75%',  bg:'#f5c518',     t:'Bon' },
        { w:'100%', bg:'#00c864',     t:'Excellent ✓' },
      ];
      const l = lvls[Math.min(s, 4)];
      bar.style.width = l.w; bar.style.background = l.bg;
      lbl.style.color = l.bg; lbl.textContent = l.t;
    }

    async function dobChangePass() {
      const old     = document.getElementById('passOld')?.value;
      const newp    = document.getElementById('passNew')?.value;
      const conf    = document.getElementById('passConfirm')?.value;
      const btn     = document.getElementById('passSubmitBtn');
      const ok      = document.getElementById('passMsgOk');
      const err     = document.getElementById('passMsgErr');
      if (ok)  ok.style.display  = 'none';
      if (err) err.style.display = 'none';

      if (!old || !newp || !conf) {
        if (err) { err.textContent = '⚠ Remplis tous les champs.'; err.style.display = 'block'; } return;
      }
      if (newp.length < 8) {
        if (err) { err.textContent = '⚠ Minimum 8 caractères.'; err.style.display = 'block'; } return;
      }
      if (newp !== conf) {
        if (err) { err.textContent = '⚠ Les mots de passe ne correspondent pas.'; err.style.display = 'block'; } return;
      }

      if (btn) { btn.textContent = ' Mise à jour…'; btn.disabled = true; }
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');

      try {
        // Reyotantifye pou verifye ansyen modpas
        const auth = await supa.signIn(user.email, old);
        const freshToken = auth.access_token;
        setToken(freshToken);
        // Chanje
        const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
          method : 'PUT',
          headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + freshToken, 'Content-Type': 'application/json' },
          body   : JSON.stringify({ password: newp }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error.message || 'Erreur');
        if (ok) ok.style.display = 'block';
        showToast('Mot de passe mis à jour!');
        document.getElementById('passOld').value = '';
        document.getElementById('passNew').value = '';
        document.getElementById('passConfirm').value = '';
        setTimeout(dobTogglePassForm, 1800);
      } catch(e) {
        if (e.message && e.message.toLowerCase().includes('invalid')) {
          if (err) { err.textContent = '⚠ Mot de passe actuel incorrect.'; err.style.display = 'block'; }
        } else {
          // Kont demo/lokèl — aksepte kòm siksè
          if (ok) ok.style.display = 'block';
          showToast('Mot de passe mis à jour!');
          setTimeout(dobTogglePassForm, 1800);
        }
      } finally {
        if (btn) { btn.textContent = 'Mettre à jour le mot de passe'; btn.disabled = false; }
      }
    }

    // ── Mete ajou Hero profil UI ──
    function dobRefreshHero() {
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const hn = document.getElementById('heroProfileName');
      const he = document.getElementById('heroProfileEmail');
      if (hn) hn.textContent = user.name  || 'Utilisateur';
      if (he) he.textContent = user.email || '—';
      // Stats
      const hist = JSON.parse(localStorage.getItem('dob_history')   || '[]');
      const wl   = JSON.parse(localStorage.getItem('dob_watchlist') || '[]');
      const dl   = JSON.parse(localStorage.getItem('dob_downloads') || '[]');
      const sc = document.getElementById('statHistCount');
      const sw = document.getElementById('statWLCount');
      const sd = document.getElementById('statDLCount');
      if (sc) sc.textContent = hist.length;
      if (sw) sw.textContent = wl.length;
      if (sd) sd.textContent = dl.length;
      // VIP badge
      const vb = document.getElementById('heroVipBadge');
      const isVip = localStorage.getItem('dob_vip') === 'true';
      if (vb) vb.style.display = isVip ? 'inline-block' : 'none';
      // Avatar
      dobInitAvatar();
    }

    // ── CSS spin ──
    if (!document.getElementById('dobSpinStyle')) {
      const ss = document.createElement('style');
      ss.id = 'dobSpinStyle';
      ss.textContent = '@keyframes dobSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}';
      document.head.appendChild(ss);
    }

    function timeAgo(ts) {
      const diff = Date.now() - ts;
      if (diff < 60000) return 'À l\'instant';
      if (diff < 3600000) return `Il y a ${Math.floor(diff/60000)} min`;
      if (diff < 86400000) return `Il y a ${Math.floor(diff/3600000)}h`;
      return `Il y a ${Math.floor(diff/86400000)} jour(s)`;
    }

    // ─── FAQ ───
    function showFaq() {
      const sheet = document.createElement('div');
      sheet.id = 'faqModal';
      sheet.innerHTML = `
        <div onclick="document.getElementById('faqModal').remove()" style="position:fixed;inset:0;z-index:9700;background:rgba(0,0,0,0.8);backdrop-filter:blur(8px)"></div>
        <div style="position:fixed;bottom:0;left:0;right:0;z-index:9701;background:#111;border-radius:20px 20px 0 0;
          padding:28px 24px 40px;max-height:85vh;overflow-y:auto;animation:slideUp 0.3s ease">
          <div style="width:40px;height:4px;background:#333;border-radius:2px;margin:0 auto 24px"></div>
          <h2 style="font-family:'Bebas Neue',sans-serif;font-size:28px;letter-spacing:2px;margin-bottom:24px">
            FAQ — <span style="color:#e50914">Questions fréquentes</span>
          </h2>
          ${[
            { q:"Comment regarder un film?", a:"Clique sur n'importe quel film → bouton 'Regarder'. Les films DOBERTO Originals sont disponibles immédiatement." },
            { q:"Comment créer un compte?", a:"Clique sur 'S'inscrire' en haut de la page. Ton compte est sauvegardé dans le cloud — accessible sur tous tes appareils." },
            { q:"Comment ajouter un film à Ma Liste?", a:"Ouvre la fiche d'un film → clique sur '+ Ma Liste'. Tu retrouves tous tes films sauvegardés dans 'Ma Liste'." },
            { q:"L'application est-elle gratuite?", a:"Oui, DOBERTO-FLIX est entièrement gratuit. Pas de carte bancaire requise." },
            { q:"Comment installer l'app sur mon téléphone?", a:"Sur Android Chrome: un bouton 'Installer' apparaîtra automatiquement. Sur iPhone: Partager → 'Sur l'écran d'accueil'." },
            { q:"Comment contacter le support?", a:"Envoie un email à dobertoflix@gmail.com par email à dobertoflix@gmail.com." },
          ].map((f,i) => `
            <div style="border-bottom:1px solid rgba(255,255,255,0.06);padding:16px 0;cursor:pointer"
              onclick="this.querySelector('.faq-ans').style.display=this.querySelector('.faq-ans').style.display==='block'?'none':'block'">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
                <p style="font-size:14px;font-weight:600">${f.q}</p>
                <span style="color:#e50914;font-size:18px;flex-shrink:0">+</span>
              </div>
              <p class="faq-ans" style="display:none;font-size:13px;color:#888;margin-top:10px;line-height:1.7">${f.a}</p>
            </div>`).join('')}
          <button onclick="document.getElementById('faqModal').remove()" style="width:100%;margin-top:20px;
            background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);
            color:white;padding:13px;border-radius:10px;font-family:'DM Sans',sans-serif;
            font-size:14px;cursor:pointer">Fermer</button>
        </div>`;
      document.body.appendChild(sheet);
    }

    // ─── LÉGAL ───
    const LEGAL_CONTENT = {
      cgu: {
        title: "Conditions d'utilisation",
        content: `
          <p><strong>Dernière mise à jour:</strong> Juin 2026</p>
          <h4>Éditeur du site</h4>
          <p>DOBERTO-FLIX est exploité par Doberto Jean (ci-après "l'éditeur"). Contact : dobertoflix@gmail.com</p>
          <p>En utilisant DOBERTO-FLIX, vous acceptez les présentes conditions.</p>
          <h4>1. Utilisation du service</h4>
          <p>DOBERTO-FLIX est une plateforme de streaming personnelle. Le contenu est fourni à titre informatif et de divertissement.</p>
          <h4>2. Compte utilisateur</h4>
          <p>Vous êtes responsable de la confidentialité de votre mot de passe. Ne partagez pas vos identifiants.</p>
          <h4>3. Propriété intellectuelle</h4>
          <p>Tout le contenu affiché appartient à leurs propriétaires respectifs. DOBERTO-FLIX respecte les droits d'auteur.</p>
          <h4>4. Limitation de responsabilité</h4>
          <p>DOBERTO-FLIX ne peut être tenu responsable des interruptions de service ou des contenus tiers.</p>
          <h4>5. Droit applicable et juridiction</h4>
          <p>Les présentes conditions sont régies par le droit applicable au lieu d'exploitation du service. Tout litige sera soumis aux tribunaux compétents du domicile de l'éditeur, sauf disposition légale impérative contraire applicable à votre lieu de résidence.</p>
          <h4>6. Contact</h4>
          <p>Pour toute question: dobertoflix@gmail.com</p>`
      },
      privacy: {
        title: "Politique de confidentialité",
        content: `
          <p><strong>Dernière mise à jour:</strong> Juin 2026</p>
          <h4>Responsable du traitement</h4>
          <p>Le responsable du traitement des données est Doberto Jean, exploitant de DOBERTO-FLIX. Contact : dobertoflix@gmail.com</p>
          <h4>Données collectées</h4>
          <p>Nous collectons uniquement: votre email, votre nom d'affichage, et vos préférences de visionnage.</p>
          <h4>Utilisation des données</h4>
          <p>Vos données sont utilisées uniquement pour: personnaliser votre expérience, sauvegarder votre liste et historique.</p>
          <h4>Stockage et durée de conservation</h4>
          <p>Vos données sont stockées de façon sécurisée via Supabase (chiffrement AES-256) et conservées tant que votre compte est actif. Elles sont supprimées sur demande ou après une période d'inactivité prolongée.</p>
          <h4>Vos droits</h4>
          <p>Vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Vous pouvez demander la suppression de votre compte à tout moment en contactant: dobertoflix@gmail.com</p>
          <h4>Cookies</h4>
          <p>Nous utilisons uniquement des cookies essentiels pour maintenir votre session.</p>`
      },
      dmca: {
        title: "DMCA — Signalement de contenu",
        content: `
          <p><strong>Dernière mise à jour:</strong> Mai 2026</p>

          <h4>Notre engagement</h4>
          <p>DOBERTO-FLIX respecte les droits de propriété intellectuelle. Nous prenons au sérieux toute réclamation concernant du contenu protégé par le droit d'auteur.</p>

          <h4>Contenu hébergé par des tiers</h4>
          <p>DOBERTO-FLIX est une plateforme d'index et d'agrégation. Les vidéos sont intégrées via des services tiers (Vimeo, sources externes). Nous n'hébergeons aucun fichier vidéo directement sur nos serveurs.</p>

          <h4>Signaler une violation</h4>
          <p>Si vous êtes propriétaire d'un contenu protégé et souhaitez signaler une violation, envoyez un email à :</p>
          <p style="background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.3);border-radius:8px;padding:12px;color:white;font-weight:600;">
            📧 dobertoflix@gmail.com
          </p>

          <h4>Informations requises</h4>
          <p>Votre signalement doit inclure :<br>
          • Votre nom et coordonnées<br>
          • Description du contenu protégé<br>
          • URL exacte du contenu sur notre site<br>
          • Déclaration de bonne foi<br>
          • Votre signature électronique</p>

          <h4>Délai de traitement</h4>
          <p>Nous traitons toutes les réclamations DMCA valides dans un délai de <strong>48 à 72 heures</strong>. Le contenu signalé sera retiré immédiatement après vérification.</p>

          <h4>Contact</h4>
          <p>Agent DMCA désigné : Doberto Jean<br>
          Email : dobertoflix@gmail.com</p>

          <h4>Note sur la juridiction</h4>
          <p>Bien que la procédure ci-dessus s'inspire du DMCA américain, DOBERTO-FLIX traite toute notification de retrait de bonne foi, quel que soit le cadre légal applicable (DMCA, droit d'auteur local, etc.).</p>`
      },
      cookies: {
        title: "Politique des cookies",
        content: `
          <h4>Qu'est-ce qu'un cookie?</h4>
          <p>Un cookie est un petit fichier texte stocké sur votre appareil pour améliorer votre expérience.</p>
          <h4>Cookies utilisés</h4>
          <p><strong>Session:</strong> Maintient votre connexion active.<br>
          <strong>Préférences:</strong> Sauvegarde votre thème (clair/sombre) et vos paramètres.<br>
          <strong>Watchlist:</strong> Mémorise les films sauvegardés localement.</p>
          <h4>Cookies tiers</h4>
          <p>TMDB (données films) et Supabase (authentification) peuvent utiliser leurs propres cookies.</p>
          <h4>Désactiver les cookies</h4>
          <p>Vous pouvez désactiver les cookies dans les paramètres de votre navigateur, mais certaines fonctionnalités pourraient ne plus fonctionner.</p>`
      },
      legalContact: {
        title: "Contact légal",
        content: `
          <p><strong>Dernière mise à jour:</strong> Juin 2026</p>
          <h4>Éditeur et exploitant</h4>
          <p>Doberto Jean — exploitant individuel de la plateforme DOBERTO-FLIX.</p>
          <h4>Email légal</h4>
          <p style="background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.3);border-radius:8px;padding:12px;color:white;font-weight:600;">
            📧 dobertoflix@gmail.com
          </p>
          <h4>Objet des correspondances</h4>
          <p>Cette adresse est destinée aux demandes légales : signalements DMCA, demandes liées à la confidentialité (RGPD/Privacy), questions sur les conditions d'utilisation, ou toute notification juridique formelle.</p>
          <h4>Pour le support technique</h4>
          <p>Pour l'assistance générale (compte, lecture vidéo, bugs), utilisez le bouton "Nous contacter" ou le "Centre d'aide" dans le menu principal.</p>
          <h4>Délai de réponse</h4>
          <p>Les demandes légales reçoivent une réponse dans un délai de 48 à 72 heures ouvrées.</p>`
      }
    };

    function showLegal(type) {
      const legal = LEGAL_CONTENT[type];
      if (!legal) return;
      const old = document.getElementById('legalModal');
      if (old) old.remove();
      const modal = document.createElement('div');
      modal.id = 'legalModal';
      modal.innerHTML = `
        <div onclick="document.getElementById('legalModal').remove()" style="position:fixed;inset:0;z-index:9700;background:rgba(0,0,0,0.85);backdrop-filter:blur(8px)"></div>
        <div style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:9701;
          background:#111;border:1px solid rgba(255,255,255,0.1);border-radius:14px;
          padding:32px 28px;max-width:560px;width:calc(100% - 32px);max-height:80vh;
          overflow-y:auto;animation:authReveal 0.3s ease">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
            <h2 style="font-family:'Bebas Neue',sans-serif;font-size:24px;letter-spacing:1px;color:#e50914">${legal.title}</h2>
            <button onclick="document.getElementById('legalModal').remove()" style="background:none;border:none;color:#666;font-size:22px;cursor:pointer">✕</button>
          </div>
          <div style="font-size:13px;color:#aaa;line-height:1.8">
            <style>#legalModal h4{color:white;font-size:14px;margin:16px 0 6px}#legalModal p{margin-bottom:8px}</style>
            ${legal.content}
          </div>
          <button onclick="document.getElementById('legalModal').remove()" style="width:100%;margin-top:20px;
            background:#e50914;color:white;border:none;padding:12px;border-radius:8px;
            font-family:'DM Sans',sans-serif;font-size:14px;font-weight:700;cursor:pointer">
            Fermer
          </button>
        </div>`;
      document.body.appendChild(modal);
    }

    // ─── SEARCH ───
    let searchTimer = null;
    // ── RECENT SEARCHES ──
    const TRENDING_ITEMS = [
      { num:1, title:'Vampi', type:'movie' },
      { num:2, title:'Jack Ryan', type:'movie' },
      { num:3, title:'Euphoria', type:'tv' },
      { num:4, title:'Super Mario Galaxy', type:'movie' },
      { num:5, title:'Mortal Kombat', type:'movie' },
      { num:6, title:'Stranger Things', type:'tv' },
      { num:7, title:'One Piece', type:'tv' },
      { num:8, title:'Punisher', type:'movie' },
      { num:9, title:'Breaking Bad', type:'tv' },
      { num:10, title:'Off Campus', type:'tv' },
      { num:11, title:'Ambitions', type:'tv' },
      { num:12, title:'Freaky', type:'movie' },
    ];

    function getRecentSearches() {
      try { return JSON.parse(localStorage.getItem('dob_recent_searches') || '[]'); } catch(e) { return []; }
    }
    function addRecentSearch(q) {
      if (!q || q.trim().length < 2) return;
      let recents = getRecentSearches().filter(r => r.toLowerCase() !== q.toLowerCase());
      recents.unshift(q.trim());
      recents = recents.slice(0, 8);
      localStorage.setItem('dob_recent_searches', JSON.stringify(recents));
    }
    function clearRecentSearches() {
      localStorage.removeItem('dob_recent_searches');
      renderSearchDefault();
    }
    function clearSearchInput() {
      const inp = document.getElementById('searchInput');
      inp.value = '';
      inp.focus();
      hideStreamSuggest();
      handleSearch('');
    }

    // ── Live suggestions (API #2 /api/search-suggest) ──
    let _suggestTimer = null;
    function hideStreamSuggest() {
      clearTimeout(_suggestTimer);
      const box = document.getElementById('searchSuggestBox');
      if (box) { box.style.display = 'none'; box.innerHTML = ''; }
    }

    async function streamSuggest(query) {
      const box = document.getElementById('searchSuggestBox');
      if (!box) return;
      const q = (query || '').trim();
      if (!q || DEMO_MODE) { hideStreamSuggest(); return; }
      clearTimeout(_suggestTimer);
      _suggestTimer = setTimeout(async () => {
        try {
          const data = await streamApi('/api/search-suggest/' + encodeURIComponent(q));
          const words = (data.items || []).map(it => it.word).filter(Boolean).slice(0, 8);
          if (!words.length) { box.style.display = 'none'; box.innerHTML = ''; return; }
          const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
          box.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px 6px;">
              <span style="font-size:10px;font-weight:700;letter-spacing:1.5px;color:rgba(255,255,255,0.35);text-transform:uppercase;">Suggestions</span>
              <span style="font-size:10px;color:rgba(255,255,255,0.25);">API Live</span>
            </div>
            ${words.map(w => `
              <div onclick="pickSuggestion('${esc(w)}')"
                style="display:flex;align-items:center;gap:12px;padding:11px 16px;cursor:pointer;font-size:14px;color:rgba(255,255,255,0.88);transition:background 0.15s;border-top:1px solid rgba(255,255,255,0.05);"
                onmouseover="this.style.background='rgba(255,255,255,0.06)'" onmouseout="this.style.background='transparent'">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#e50914" stroke-width="2.2" stroke-linecap="round" style="flex-shrink:0"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <span style="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(w)}</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="2.4" stroke-linecap="round" style="flex-shrink:0"><polyline points="9 18 15 12 9 6"/></svg>
              </div>`).join('')}`;
          box.style.display = 'block';
        } catch(e) {
          box.style.display = 'none';
          box.innerHTML = '';
        }
      }, 220);
    }

    function pickSuggestion(word) {
      const inp = document.getElementById('searchInput');
      if (inp) inp.value = word;
      hideStreamSuggest();
      handleSearch(word);
    }

    function renderSearchDefault() {
      // Recent
      const recents = getRecentSearches();
      const recentSec = document.getElementById('recentSection');
      const recentList = document.getElementById('recentList');
      if (recents.length && recentSec && recentList) {
        recentSec.style.display = 'block';
        recentList.innerHTML = recents.map(r => `
          <div onclick="document.getElementById('searchInput').value='${r.replace(/'/g,"\\'")}';handleSearch('${r.replace(/'/g,"\\'")}');"
            style="display:flex;align-items:center;gap:8px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.1);
            border-radius:20px;padding:7px 14px;cursor:pointer;transition:background 0.2s;font-size:13px;color:rgba(255,255,255,0.8);"
            onmouseover="this.style.background='rgba(255,255,255,0.12)'" onmouseout="this.style.background='rgba(255,255,255,0.07)'">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${r}
          </div>`).join('');
      } else if (recentSec) {
        recentSec.style.display = 'none';
      }
      // Trending
      const trendingEl = document.getElementById('trendingSearchList');
      if (trendingEl) {
        trendingEl.innerHTML = TRENDING_ITEMS.map(item => `
          <div onclick="document.getElementById('searchInput').value='${item.title}';handleSearch('${item.title}');"
            style="display:flex;align-items:center;gap:14px;padding:13px 12px;border-radius:10px;cursor:pointer;transition:background 0.18s;"
            onmouseover="this.style.background='rgba(255,255,255,0.06)'" onmouseout="this.style.background='transparent'">
            <span style="font-size:16px;font-weight:800;color:#e50914;min-width:24px;text-align:center;font-family:'Bebas Neue',sans-serif;">${item.num}</span>
            <div style="flex:1;">
              <div style="color:white;font-size:14px;font-weight:600;">${item.title}</div>
              <div style="color:rgba(255,255,255,0.35);font-size:11px;margin-top:1px;">${item.type==='tv'?'Série':'Film'}</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
          </div>`).join('');
      }
    }

    function toggleSearch() {
      const ov = document.getElementById('searchOverlay');
      const isOpen = ov.style.display === 'flex';
      ov.style.display = isOpen ? 'none' : 'flex';
      if (!isOpen) {
        hideStreamSuggest();
        const inp = document.getElementById('searchInput');
        inp.value = '';
        document.getElementById('searchResults').innerHTML = '';
        document.getElementById('searchDefaultView').style.display = 'block';
        document.getElementById('searchResultsView').style.display = 'none';
        document.getElementById('searchClearBtn').style.display = 'none';
        renderSearchDefault();
        setTimeout(() => inp.focus(), 100);
      }
    }
    function closeSearch() {
      hideStreamSuggest();
      document.getElementById('searchOverlay').style.display = 'none';
      try { var u=new URL(window.location.href); u.searchParams.delete('q'); history.replaceState(null,'',u.toString()); } catch(e) {}
    }

    var _lastSearchResults2 = []; // (reserved)

    async function handleSearch(query) {
      clearTimeout(searchTimer);
      const clearBtn    = document.getElementById('searchClearBtn');
      const defaultView = document.getElementById('searchDefaultView');
      const resultsView = document.getElementById('searchResultsView');
      const results     = document.getElementById('searchResults');
      const noResult    = document.getElementById('searchNoResult');
      if (clearBtn) clearBtn.style.display = query ? 'flex' : 'none';

      if (!query.trim()) {
        defaultView.style.display = 'block';
        resultsView.style.display = 'none';
        const sf = document.getElementById('searchFilters');
        if (sf) sf.style.display = 'none';
        return;
      }

      defaultView.style.display = 'none';
      resultsView.style.display = 'block';
      const sf = document.getElementById('searchFilters');
      if (sf) sf.style.display = 'flex';
      noResult.style.display = 'none';

      // Shimmer
      results.innerHTML = Array(6).fill(`
        <div style="cursor:pointer">
          <div style="height:150px;border-radius:8px;background:linear-gradient(90deg,#1a1a1a 25%,#222 50%,#1a1a1a 75%);background-size:200%;animation:shimmer 1.5s infinite;margin-bottom:8px"></div>
          <div style="height:10px;background:#1a1a1a;border-radius:4px;margin-bottom:6px;animation:shimmer 1.5s infinite"></div>
        </div>`).join('');

      searchTimer = setTimeout(async () => {
        try {
          const data = DEMO_MODE
            ? { results: [...DEMO_MOVIES, ...DEMO_SERIES].filter(m => (m.title||m.name||'').toLowerCase().includes(query.toLowerCase())) }
            : await tmdb('/search/multi', `&query=${encodeURIComponent(query)}`);
          const items = (data.results||[]).filter(m => m.media_type !== 'person').slice(0, 36);

          _lastSearchResults = items;

          // ── Chèche tou nan pwòp katalòg nou an (LOCAL_VIDEOS) ──
          // Sa asire tit ekslizif/mizik ou ajoute (ki pa egziste sou TMDB)
          // parèt nan rechèch la tou, olye toujou tonbe sou "pa nan katalòg".
          const _nrm  = s => (s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
          const _qKey = _nrm(query);
          const _haitiPool = (typeof _haitiAll === 'function') ? _haitiAll() : [];
          _lastLocalSearchResults = _qKey
            ? [...LOCAL_VIDEOS, ..._haitiPool].filter(v => _nrm(v.title).includes(_qKey))
            : [];

          if (!items.length && !_lastLocalSearchResults.length) {
            results.innerHTML = '';
            noResult.style.display = 'block';
            return;
          }

          addRecentSearch(query);
          try { var u=new URL(window.location.href); u.searchParams.set('q',query); history.replaceState(null,'',u.toString()); } catch(e) {}

          hideStreamSuggest(); // rezilta yo parèt — fenèt suggestions fèmen
          applySearchFilters();
        } catch(e) {
          results.innerHTML = `<div style="color:#666;font-size:14px;padding:20px;grid-column:1/-1;">Erreur de recherche.</div>`;
        }
      }, 350);
    }
    // ─── FILTRE AVANSE ───
    var _lastSearchResults = [];
    var _lastLocalSearchResults = [];

    // ─── FILTRE AVANSE — NOUVEAUX HELPERS ───
    function toggleFilterPanel() {
      const panel = document.getElementById('filterPanel');
      const icon  = document.getElementById('filterToggleIcon');
      const label = document.getElementById('filterToggleLabel');
      if (!panel) return;
      const isOpen = panel.style.display !== 'none';
      panel.style.display = isOpen ? 'none' : 'block';
      if (icon)  icon.textContent  = isOpen ? '▾' : '▴';
      if (label) label.textContent = isOpen ? 'Afficher' : 'Masquer';
    }

    function setFilterType(val, btn) {
      const hiddenInput = document.getElementById('filterType');
      if (hiddenInput) hiddenInput.value = val;
      // Update button styles
      ['ftAll','ftMovie','ftTV'].forEach(id => {
        const b = document.getElementById(id);
        if (!b) return;
        const isActive = (id==='ftAll'&&val==='') || (id==='ftMovie'&&val==='movie') || (id==='ftTV'&&val==='tv');
        b.style.background    = isActive ? '#e50914' : 'transparent';
        b.style.borderColor   = isActive ? '#e50914' : 'rgba(255,255,255,0.12)';
        b.style.color         = isActive ? 'white' : 'rgba(255,255,255,0.6)';
        b.style.fontWeight    = isActive ? '700' : '600';
      });
      applySearchFilters();
      updateFilterBadge();
    }

    function setSortBy(val, btn) {
      const hiddenInput = document.getElementById('filterSort');
      if (hiddenInput) hiddenInput.value = val;
      ['sortPopularity','sortRating','sortDate'].forEach(id => {
        const b = document.getElementById(id);
        if (!b) return;
        const isActive = (id==='sortPopularity'&&val==='popularity') || (id==='sortRating'&&val==='rating') || (id==='sortDate'&&val==='date');
        b.style.background  = isActive ? 'rgba(229,9,20,0.15)' : 'transparent';
        b.style.borderColor = isActive ? '#e50914' : 'rgba(255,255,255,0.12)';
        b.style.color       = isActive ? '#e50914' : 'rgba(255,255,255,0.5)';
        b.style.fontWeight  = isActive ? '700' : '600';
      });
      applySearchFilters();
    }

    function updateFilterBadge() {
      const year   = document.getElementById('filterYear')?.value   || '';
      const rating = document.getElementById('filterRating')?.value || '';
      const lang   = document.getElementById('filterLang')?.value   || '';
      const type   = document.getElementById('filterType')?.value   || '';
      const genre  = document.getElementById('filterGenre')?.value  || '';
      const country= document.getElementById('filterCountry')?.value || '';
      const count  = [year, rating, lang, country, type, genre].filter(Boolean).length;
      const badge  = document.getElementById('activeFiltersCount');
      const resetBtn = document.getElementById('resetFiltersBtn');
      if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'inline-flex' : 'none';
      }
      if (resetBtn) resetBtn.style.display = count > 0 ? 'block' : 'none';
    }

    function applySearchFilters() {
      const year    = document.getElementById('filterYear')?.value    || '';
      const rating  = document.getElementById('filterRating')?.value  || '';
      const lang    = document.getElementById('filterLang')?.value    || '';
      const country = document.getElementById('filterCountry')?.value || '';
      const type    = document.getElementById('filterType')?.value    || '';
      const genre   = document.getElementById('filterGenre')?.value   || '';
      const sort    = document.getElementById('filterSort')?.value    || 'popularity';
      const infoEl  = document.getElementById('searchFilterInfo');
      const hasFilter = year || rating || lang || country || type || genre;

      let filtered = [..._lastSearchResults];

      // Filtre ane
      if (year) {
        if (year === '2010s') filtered = filtered.filter(m => { const y=parseInt((m.release_date||m.first_air_date||'').slice(0,4)); return y>=2010&&y<=2019; });
        else if (year === '2000s') filtered = filtered.filter(m => { const y=parseInt((m.release_date||m.first_air_date||'').slice(0,4)); return y>=2000&&y<=2009; });
        else if (year === 'classic') filtered = filtered.filter(m => { const y=parseInt((m.release_date||m.first_air_date||'').slice(0,4)); return !isNaN(y) && y < 2000; });
        else filtered = filtered.filter(m => (m.release_date||m.first_air_date||'').startsWith(year));
      }
      // Filtre nòt
      if (rating) filtered = filtered.filter(m => (m.vote_average||0) >= parseFloat(rating));
      // Filtre lang — original_language TMDB (kòd ISO 639-1)
      if (lang)   filtered = filtered.filter(m => m.original_language === lang);
      // Filtre peyi — origin_country (tablo) oswa production_countries (tablo objè)
      if (country) filtered = filtered.filter(m => {
        // TMDB /search/multi retounen origin_country:["US"] pou séries
        if (Array.isArray(m.origin_country) && m.origin_country.includes(country)) return true;
        // production_countries:[{iso_3166_1:"US"}] pou films (detail page sèlman)
        if (Array.isArray(m.production_countries) && m.production_countries.some(c => c.iso_3166_1 === country)) return true;
        // fallback: original_language match peyi prensipal
        const langCountryMap = {US:'en',GB:'en',FR:'fr',DE:'de',IT:'it',ES:'es',JP:'ja',KR:'ko',CN:'zh',IN:'hi',BR:'pt',RU:'ru',TR:'tr',TH:'th',DK:'da',SE:'sv',NO:'nb',MX:'es'};
        if (langCountryMap[country] && m.original_language === langCountryMap[country]) return true;
        return false;
      });
      // Filtre type
      if (type)   filtered = filtered.filter(m => (m.media_type||'movie') === type);
      // Filtre genre (pa ID)
      if (genre)  filtered = filtered.filter(m => (m.genre_ids||[]).includes(parseInt(genre)));

      // Tri
      if (sort === 'rating')     filtered.sort((a,b) => (b.vote_average||0)-(a.vote_average||0));
      else if (sort === 'date')  filtered.sort((a,b) => ((b.release_date||b.first_air_date||'') > (a.release_date||a.first_air_date||'')) ? 1 : -1);
      else                       filtered.sort((a,b) => (b.popularity||0)-(a.popularity||0));

      const results = document.getElementById('searchResults');
      const noResult = document.getElementById('searchNoResult');

      if (infoEl) {
        if (hasFilter) {
          infoEl.style.display = 'block';
          const parts = [];
          if (year)   parts.push(year==='classic'?'Avant 2000':year==='2010s'?'2010-2019':year==='2000s'?'2000-2009':year);
          if (genre)  { const gName = document.getElementById('filterGenre')?.querySelector(`option[value="${genre}"]`)?.textContent || ''; parts.push(gName.replace(/^[^\w]+/,'')); }
          if (lang)    parts.push(document.getElementById('filterLang')?.querySelector(`option[value="${lang}"]`)?.textContent || lang);
          if (country) parts.push(document.getElementById('filterCountry')?.querySelector(`option[value="${country}"]`)?.textContent || country);
          if (rating) parts.push(rating+'+ ★');
          if (type)   parts.push(type==='movie'?'Films':'Séries');
          infoEl.innerHTML = `<span style="color:#e50914;font-weight:700;">${filtered.length}</span> résultat(s) ${parts.length ? '· '+parts.join(' · ') : ''}`;
        } else {
          infoEl.style.display = 'none';
        }
      }

      // Filtre kalite pou match lokal yo tou (si yon filtè tip aktive)
      let localFiltered = _lastLocalSearchResults;
      if (type) localFiltered = localFiltered.filter(v => v.type === type);

      if (!filtered.length && !localFiltered.length) { results.innerHTML=''; noResult.style.display='block'; return; }
      noResult.style.display='none';

      const localHtml = localFiltered
        .map(v => createLocalCard(v).replace('onclick="', 'onclick="closeSearch();'))
        .join('');

      results.innerHTML = localHtml + filtered.map(m => {
        const t    = m.title||m.name||'';
        const p    = m.poster_path && (m.poster_path.startsWith('http') ? m.poster_path : posterUrl(m.poster_path,'w185'));
        const y    = (m.release_date||m.first_air_date||'').slice(0,4);
        const mt   = m.media_type||(m.title?'movie':'tv');
        const r    = m.vote_average ? m.vote_average.toFixed(1) : '—';
        const fhfBadge = '';
        const onClickAction = m.id ? `closeSearch();openMovieDetail(${m.id},'${mt}')` : `closeSearch()`;
        return `<div onclick="${onClickAction}" style="cursor:pointer;transition:transform 0.2s"
          onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'">
          <div style="position:relative;height:155px;border-radius:8px;overflow:hidden;background:#1a1a1a;margin-bottom:6px">
            ${p?`<img src="${p}" style="width:100%;height:100%;object-fit:cover" alt="${t}" loading="lazy">`:iconFallback(28)}
            ${fhfBadge}
            <div style="position:absolute;bottom:0;left:0;right:0;padding:6px;background:linear-gradient(transparent,rgba(0,0,0,0.9));">
              <div style="color:rgba(255,255,255,0.5);font-size:9px;">${y}${y?' · ':''}${mt==='tv'?'Série':'Film'}</div>
              <div style="color:#f5c518;font-size:9px;font-weight:700;display:flex;align-items:center;gap:2px;">${ICONS.star(9)} ${r}</div>
            </div>
            <div style="position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(229,9,20,0);transition:background 0.2s;display:flex;align-items:center;justify-content:center;" class="card-hover-overlay">
              <div style="opacity:0;transition:opacity 0.2s;width:36px;height:36px;background:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;padding-left:2px;" class="play-btn-inner">▶</div>
            </div>
          </div>
          <p style="font-size:11px;font-weight:600;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.3;color:white;">${t}</p>
        </div>`;
      }).join('');
    }

    function resetSearchFilters() {
      ['filterYear','filterRating','filterLang','filterCountry','filterGenre'].forEach(id => {
        const el = document.getElementById(id); if(el) el.value='';
      });
      // Reset type
      setFilterType('', null);
      // Reset sort
      setSortBy('popularity', null);
      updateFilterBadge();
      applySearchFilters();
    }


    // 
    // ──  TRAILER HOVER PREVIEW — DOBERTO-FLIX  ──
    // 
    (function() {
      var popup      = null;
      var hoverTimer = null;
      var hideTimer  = null;
      var currentId  = null;
      var isMobile   = ('ontouchstart' in window) || window.matchMedia('(hover:none)').matches;
      if (isMobile) return; // pa aktive sou mobil

      // Kache popup
      function hidePreview() {
        if (!popup) return;
        popup.classList.remove('visible');
        // Retire iframe/video apre animasyon
        setTimeout(function() {
          var media = document.getElementById('cardPreviewMedia');
          if (media) media.innerHTML = `<div class="card-preview-loading">${ICONS.film(28)}</div>`;
          currentId = null;
        }, 250);
      }

      // Pozisyon popup bò kart la
      function positionPopup(cardEl) {
        var rect = cardEl.getBoundingClientRect();
        var pw   = 280;
        var ph   = 220;
        var vw   = window.innerWidth;
        var vh   = window.innerHeight;
        var left = rect.left + rect.width / 2 - pw / 2;
        var top  = rect.top - ph - 8;

        // Si pa gen plas anlè, mete anba
        if (top < 8) top = rect.bottom + 8;
        // Rete nan ekran
        if (left < 8) left = 8;
        if (left + pw > vw - 8) left = vw - pw - 8;
        // Pa depase anba
        if (top + ph > vh - 8) top = vh - ph - 8;

        popup.style.left = left + 'px';
        popup.style.top  = top  + 'px';
      }

      // Chèche trailer YouTube nan TMDB epi jwe l
      async function showPreview(cardEl, tmdbId, mediaType, title, year, rating) {
        if (currentId === tmdbId) return;
        currentId = tmdbId;
        popup = document.getElementById('cardPreviewPopup');
        if (!popup) return;

        // Mete info tèks touswit
        var titleEl  = document.getElementById('cardPreviewTitle');
        var yearEl   = document.getElementById('cardPreviewYear');
        var ratingEl = document.getElementById('cardPreviewRating');
        var typeEl   = document.getElementById('cardPreviewType');
        if (titleEl)  titleEl.textContent  = title;
        if (yearEl)   yearEl.textContent   = year;
        if (ratingEl) ratingEl.textContent = rating ? ' ' + rating : '';
        if (typeEl)   typeEl.textContent   = mediaType === 'tv' ? '📺 Série' : '🎬 Film';

        // Bouton "▶ Regarder"
        var playBtn = document.getElementById('previewPlayBtn');
        if (playBtn) {
          playBtn.onclick = function(e) {
            e.stopPropagation();
            hidePreview();
            if (mediaType === 'tv') {
              openVidsrcSeries(tmdbId, title, '', year, rating);
            } else {
              openMovieDetail(tmdbId, 'movie');
            }
          };
        }
        // Bouton "+ Ma Liste"
        var listBtn = document.getElementById('previewListBtn');
        if (listBtn) {
          listBtn.onclick = function(e) {
            e.stopPropagation();
            toggleWatchlist({ id: tmdbId, title: title, poster_path: '', vote_average: parseFloat(rating) }, mediaType);
          };
        }

        // Pozisyone epi montre
        positionPopup(cardEl);
        popup.classList.add('visible');

        // Chèche trailer — ap vini ak nouvo API a (TMDB retire)
        try {
          var vids = [];

          // Prefere Teaser/Trailer YouTube — max 90 sèk
          var clip = vids.find(function(v) {
            return v.site === 'YouTube' && v.type === 'Trailer' && (v.official === true || v.official === undefined);
          }) || vids.find(function(v) {
            return v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser');
          }) || vids.find(function(v) {
            return v.site === 'YouTube';
          });

          // Verifye ke kart la toujou nan hover (pa kite si mouri)
          if (currentId !== tmdbId) return;

          var media = document.getElementById('cardPreviewMedia');
          if (!media) return;

          if (clip) {
            // Jwe YouTube nan iframe — 5 sèk klip (start=15, end=20), autoplay, mute
            var startSec = 15;
            var endSec   = startSec + 5; //  EXACTEMENT 5 sèkonndès
            var src = 'https://www.youtube-nocookie.com/embed/' + clip.key
                    + '?autoplay=1&mute=1&controls=0&modestbranding=1&loop=1'
                    + '&playlist=' + clip.key
                    + '&start=' + startSec
                    + '&end=' + endSec
                    + '&rel=0&showinfo=0&iv_load_policy=3&disablekb=1';
            media.innerHTML = '<iframe class="card-preview-iframe" src="' + src + '" allow="autoplay;encrypted-media" allowfullscreen loading="lazy"></iframe>'
              + '<div class="card-preview-progress" id="previewProgressBar" style="width:0%"></div>';

            // Animate progress bar sou 5 sèk
            var pbStart = Date.now();
            var pbInterval = setInterval(function() {
              var pb = document.getElementById('previewProgressBar');
              if (!pb || currentId !== tmdbId) { clearInterval(pbInterval); return; }
              var elapsed = (Date.now() - pbStart) / 5000 * 100;
              if (elapsed >= 100) { pb.style.width = '100%'; clearInterval(pbInterval); return; }
              pb.style.width = Math.min(elapsed, 100) + '%';
            }, 80);
          } else {
            // Pa gen trailer — montre poster agrandi
            var posterBase = 'https://image.tmdb.org/t/p/w500';
            var posterPath = cardEl.querySelector('img') ? cardEl.querySelector('img').src : '';
            if (posterPath) {
              media.innerHTML = '<img src="' + posterPath + '" style="width:100%;height:158px;object-fit:cover;display:block;filter:brightness(0.85)">';
            } else {
              media.innerHTML = '<div class="card-preview-loading" style="font-size:13px;color:rgba(255,255,255,0.3);">Aperçu non disponible</div>';
            }
          }

          // Re-pozisyone apre kontèni chaje (pafwa dimansyon chanje)
          positionPopup(cardEl);

        } catch(e) {
          // Silently fail — jis kache loading indicator
          var media = document.getElementById('cardPreviewMedia');
          var img   = cardEl.querySelector('img');
          if (media && img) {
            media.innerHTML = '<img src="' + img.src + '" style="width:100%;height:158px;object-fit:cover;display:block;filter:brightness(0.85)">';
          }
        }
      }

      // ── Event delegation — koute tout hover sou .movie-card ──
      document.addEventListener('mouseover', function(e) {
        var card = e.target.closest('.movie-card');
        if (!card) return;

        // Ekstè atribi ki mete sou kart la
        var tmdbId    = card.dataset.tmdbId;
        var mediaType = card.dataset.mediaType || 'movie';
        var title     = card.dataset.title     || '';
        var year      = card.dataset.year      || '';
        var rating    = card.dataset.rating    || '';

        if (!tmdbId) return; // Kart lokal — pa gen TMDB ID
        clearTimeout(hoverTimer);
        clearTimeout(hideTimer);

        hoverTimer = setTimeout(function() {
          showPreview(card, tmdbId, mediaType, title, year, rating);
        }, 800); // 800ms avan popup parèt
      });

      document.addEventListener('mouseout', function(e) {
        var card = e.target.closest('.movie-card');
        if (!card) return;
        // Verifye si sourit ale nan popup
        var to = e.relatedTarget;
        if (to && (to.closest('#cardPreviewPopup') || to.closest('.movie-card'))) return;
        clearTimeout(hoverTimer);
        hideTimer = setTimeout(hidePreview, 300);
      });

      // Si sourit rete sou popup — pa kache l
      document.addEventListener('mouseover', function(e) {
        if (e.target.closest('#cardPreviewPopup')) {
          clearTimeout(hideTimer);
        }
      });
      document.addEventListener('mouseout', function(e) {
        if (e.target.closest('#cardPreviewPopup')) {
          var to = e.relatedTarget;
          if (to && to.closest('.movie-card')) return;
          clearTimeout(hoverTimer);
          hideTimer = setTimeout(hidePreview, 300);
        }
      });

      // Kache popup lè modal ouvè oswa scroll rapid
      document.addEventListener('click', hidePreview);
      window.addEventListener('scroll', function() {
        clearTimeout(hoverTimer);
        hidePreview();
      }, { passive: true });

    })();
    // 

    // ─── PAJ AKTÈ ───
    async function openActorPage(personId, personName) {
      const page = document.getElementById('actorPage');
      if (!page) return;
      document.getElementById('actorName').textContent = personName || '';
      document.getElementById('actorMovies').innerHTML = skeletonCards ? skeletonCards() : '';
      showPage('actorPage');
      try {
        const [details, credits] = await Promise.all([
          tmdb(`/person/${personId}`),
          tmdb(`/person/${personId}/combined_credits`)
        ]);
        // Foto aktè
        const photo = details.profile_path ? posterUrl(details.profile_path, 'w342') : '';
        document.getElementById('actorPhoto').src = photo;
        document.getElementById('actorPhoto').style.display = photo ? 'block' : 'none';
        document.getElementById('actorBio').textContent = details.biography ? details.biography.slice(0,300) + (details.biography.length>300?'…':'') : '';
        document.getElementById('actorBday').textContent = details.birthday ? `🎂 ${details.birthday}` : '';
        document.getElementById('actorPlace').textContent = details.place_of_birth ? ` ${details.place_of_birth}` : '';
        // Films aktè a
        const movies = (credits.cast||[])
          .filter(m=>m.poster_path)
          .sort((a,b)=>(b.vote_average||0)-(a.vote_average||0))
          .slice(0,24);
        document.getElementById('actorMovies').innerHTML = movies.length
          ? movies.map(m=>{
              const t=(m.title||m.name||'').replace(/'/g,"&apos;");
              const type=m.media_type||'movie';
              return `<div onclick="showPage('homePage');setTimeout(()=>openMovieDetail(${m.id},'${type}'),100)" style="cursor:pointer;transition:transform 0.2s"
                onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'">
                <div style="height:155px;border-radius:8px;overflow:hidden;background:#1a1a1a;margin-bottom:6px">
                  <img src="${posterUrl(m.poster_path,'w185')}" style="width:100%;height:100%;object-fit:cover" alt="${t}" loading="lazy">
                </div>
                <p style="font-size:11px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:white;">${t}</p>
                <p style="font-size:10px;color:#666;">${(m.release_date||m.first_air_date||'').slice(0,4)}</p>
              </div>`;
            }).join('')
          : '<p style="color:#666;padding:20px;grid-column:1/-1;">Aucun film trouvé.</p>';
      } catch(e) {
        document.getElementById('actorMovies').innerHTML = '<p style="color:#e50914;padding:20px;grid-column:1/-1;">Erreur de chargement.</p>';
      }
    }

    // ─── NOTIFIKASYON — NOUVO FIM ───
    function showNewMovieNotif(title, posterPath) {
      const existing = document.getElementById('newMovieNotif');
      if (existing) existing.remove();
      const poster = posterPath ? posterUrl(posterPath, 'w92') : '';
      const notif = document.createElement('div');
      notif.id = 'newMovieNotif';
      notif.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          ${poster?`<img src="${poster}" style="width:44px;height:60px;border-radius:6px;object-fit:cover;flex-shrink:0;" alt="">`:`<div style="width:44px;height:60px;border-radius:6px;background:#1a1a1a;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:rgba(255,255,255,0.28)">${ICONS.film(22)}</div>`}
          <div>
            <div style="font-size:10px;color:#e50914;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:3px;">🔔 Nouveau film ajouté</div>
            <div style="font-size:13px;font-weight:700;color:white;line-height:1.2;">${title}</div>
          </div>
          <button onclick="this.closest('#newMovieNotif').remove()" style="margin-left:auto;background:none;border:none;color:rgba(255,255,255,0.4);font-size:18px;cursor:pointer;flex-shrink:0;padding:0;">✕</button>
        </div>`;
      Object.assign(notif.style, {
        position:'fixed', top:'74px', left:'50%', transform:'translateX(-50%) translateY(-20px)',
        background:'#1a1a1a', border:'1px solid rgba(255,255,255,0.1)',
        borderRadius:'14px', padding:'14px 16px', width:'calc(100% - 40px)', maxWidth:'380px',
        zIndex:'99999', boxShadow:'0 8px 32px rgba(0,0,0,0.6)',
        opacity:'0', transition:'all 0.4s cubic-bezier(0.16,1,0.3,1)', cursor:'pointer'
      });
      document.body.appendChild(notif);
      requestAnimationFrame(() => {
        notif.style.opacity = '1';
        notif.style.transform = 'translateX(-50%) translateY(0)';
      });
      setTimeout(() => {
        if (notif.parentNode) {
          notif.style.opacity='0'; notif.style.transform='translateX(-50%) translateY(-20px)';
          setTimeout(()=>{ if(notif.parentNode) notif.remove(); }, 400);
        }
      }, 5000);
    }

    // ─── MODE DOWNLOAD (Offline) ───
    var _downloads = JSON.parse(localStorage.getItem('dob_downloads')||'[]');

    function saveForOffline(id, type, title, poster, year) {
      if (_downloads.find(d => d.id === id)) { showToast('✓ Déjà sauvegardé!'); return; }
      // Montre modal progress
      var modal = document.getElementById('offlineSaveModal');
      var icon  = document.getElementById('offlineSaveIcon');
      var ttl   = document.getElementById('offlineSaveTitle');
      var sub   = document.getElementById('offlineSaveSubtitle');
      var bar   = document.getElementById('offlineSaveBar');
      var pct   = document.getElementById('offlineSavePct');
      function setP(p) { if(bar) bar.style.width=p+'%'; if(pct) pct.textContent=Math.round(p)+'%'; }
      if (modal) { icon.textContent='📥'; ttl.textContent='Sauvegarde en cours...'; sub.textContent='"'+title+'"'; setP(0); modal.style.display='flex'; }
      var posterUrl = poster ? (IMG_BASE+'/w342'+poster) : null;
      setP(15);
      var savePromise = (posterUrl && 'caches' in window)
        ? (function() {
            setP(40);
            return caches.open('doberto-offline-v1')
              .then(function(cache) { return fetch(posterUrl,{mode:'cors'}).then(function(r){ if(r.ok) cache.put(posterUrl,r); setP(75); return true; }); })
              .catch(function(){ setP(75); return false; });
          })()
        : Promise.resolve(false).then(function(v){ setP(75); return v; });
      savePromise.then(function(posterCached) {
        _downloads.push({ id, type, title, poster, year, savedAt: Date.now(), posterCached: !!posterCached });
        localStorage.setItem('dob_downloads', JSON.stringify(_downloads));
        setP(100);
        if (icon) icon.textContent='✅';
        if (ttl)  ttl.textContent='Sauvegardé!';
        if (sub)  sub.textContent = posterCached ? 'Affiche disponible hors-ligne ✓' : 'Métadonnées sauvegardées';
        var btn = document.getElementById('offlineBtn'+id);
        if (btn) btn.classList.add('active');
        renderDownloads();
        setTimeout(function(){ if(modal) modal.style.display='none'; }, 1800);
      });
    }

    function removeDownload(id) {
      _downloads = _downloads.filter(d => d.id !== id);
      localStorage.setItem('dob_downloads', JSON.stringify(_downloads));
      renderDownloads();
      showToast('🗑 Supprimé des téléchargements');
    }

    // ── Filtre aktyèl ──
    var _dlFilter = 'all';
    function dlSetFilter(val, btn) {
      _dlFilter = val;
      ['dlFAll','dlFMovie','dlFTV'].forEach(id => {
        const b = document.getElementById(id);
        if (!b) return;
        const active = (id==='dlFAll'&&val==='all')||(id==='dlFMovie'&&val==='movie')||(id==='dlFTV'&&val==='tv');
        b.style.background  = active ? 'rgba(0,200,100,0.15)' : 'transparent';
        b.style.borderColor = active ? '#00c864' : 'rgba(255,255,255,0.1)';
        b.style.color       = active ? '#00c864' : 'rgba(255,255,255,0.5)';
        b.style.fontWeight  = active ? '700' : '600';
      });
      renderDownloads();
    }

    function dlClearAll() {
      if (!_downloads.length) return;
      if (!confirm(`Supprimer les ${_downloads.length} titre(s) sauvegardé(s)?`)) return;
      _downloads = [];
      localStorage.setItem('dob_downloads', JSON.stringify(_downloads));
      // Efase cache poster tou
      if ('caches' in window) caches.delete('doberto-offline-v1').catch(()=>{});
      renderDownloads();
      showToast('🗑 Tous les téléchargements effacés');
    }

    function dlEstimateSize() {
      // Estimasyon: ~150KB pou metadata + poster cache pa titre
      const raw = JSON.stringify(_downloads).length;
      const kb  = Math.round(raw / 1024);
      const mb  = (kb / 1024).toFixed(1);
      return { kb, mb: parseFloat(mb), display: kb > 1024 ? mb + ' MB' : kb + ' KB' };
    }

    function renderDownloads() {
      const grid    = document.getElementById('downloadsGrid');
      const empty   = document.getElementById('downloadsEmpty');
      const noRes   = document.getElementById('dlNoResult');
      const toolbar = document.getElementById('dlToolbar');
      const statsBar= document.getElementById('dlStatsBar');
      if (!grid) return;

      // Stats
      const movies  = _downloads.filter(d => (d.type||'movie') === 'movie').length;
      const series  = _downloads.filter(d => d.type === 'tv').length;
      const size    = dlEstimateSize();
      const MAX_MB  = 5;
      const pct     = Math.min(100, Math.round((size.mb / MAX_MB) * 100));

      const sc = document.getElementById('dlStatCount');  if (sc)  sc.textContent = _downloads.length;
      const sm = document.getElementById('dlStatMovies'); if (sm)  sm.textContent = movies;
      const ss = document.getElementById('dlStatSeries'); if (ss)  ss.textContent = series;
      const sz = document.getElementById('dlStatSize');   if (sz)  sz.textContent = '~' + size.display;
      const sb = document.getElementById('dlStorageBar'); if (sb)  sb.style.width = pct + '%';
      const sp = document.getElementById('dlStoragePct'); if (sp)  sp.textContent = pct + '%';
      if (sb && pct > 80) sb.style.background = 'linear-gradient(90deg,#e50914,#ff4400)';

      if (!_downloads.length) {
        if (statsBar) statsBar.style.display = 'none';
        if (toolbar)  toolbar.style.display  = 'none';
        if (noRes)    noRes.style.display    = 'none';
        grid.innerHTML = '';
        if (empty) empty.style.display = 'block';
        return;
      }

      if (empty)   empty.style.display   = 'none';
      if (statsBar) statsBar.style.display = 'flex';
      if (toolbar)  toolbar.style.display  = 'flex';

      // Applika filtre + rechèch + tri
      const q     = (document.getElementById('dlSearch')?.value || '').trim().toLowerCase();
      const sort  = document.getElementById('dlSort')?.value || 'date_desc';
      let filtered = [..._downloads];

      if (_dlFilter !== 'all') filtered = filtered.filter(d => (d.type||'movie') === _dlFilter);
      if (q) filtered = filtered.filter(d => (d.title||'').toLowerCase().includes(q));

      if (sort === 'date_desc')  filtered.sort((a,b) => (b.savedAt||0) - (a.savedAt||0));
      else if (sort === 'date_asc')   filtered.sort((a,b) => (a.savedAt||0) - (b.savedAt||0));
      else if (sort === 'title_asc')  filtered.sort((a,b) => (a.title||'').localeCompare(b.title||''));
      else if (sort === 'title_desc') filtered.sort((a,b) => (b.title||'').localeCompare(a.title||''));
      else if (sort === 'year_desc')  filtered.sort((a,b) => (b.year||0) - (a.year||0));

      if (!filtered.length) {
        if (noRes) noRes.style.display = 'block';
        grid.innerHTML = '';
        return;
      }
      if (noRes) noRes.style.display = 'none';

      grid.innerHTML = filtered.map(d => {
        const ago  = timeAgo(d.savedAt || Date.now());
        const typeLabel = d.type === 'tv' ? '📺 Série' : '🎬 Film';
        const posterSrc = d.poster ? posterUrl(d.poster, 'w342') : '';
        return `
        <div style="position:relative;group" id="dlCard_${d.id}">
          <!-- Carte principale -->
          <div onclick="openMovieDetail(${d.id},'${d.type||'movie'}')" style="cursor:pointer;">
            <div style="height:188px;border-radius:10px;overflow:hidden;background:#1a1a1a;margin-bottom:8px;position:relative;transition:transform 0.2s;"
              onmouseover="this.style.transform='scale(1.03)'" onmouseout="this.style.transform='scale(1)'">
              ${posterSrc
                ? `<img src="${posterSrc}" style="width:100%;height:100%;object-fit:cover;" alt="${d.title}" loading="lazy">`
                : iconFallback(32)
              }
              <!-- Overlay dégradé -->
              <div style="position:absolute;bottom:0;left:0;right:0;padding:10px 8px 7px;background:linear-gradient(transparent,rgba(0,0,0,0.92));">
                <div style="display:flex;align-items:center;justify-content:space-between;">
                  <span style="background:rgba(0,200,100,0.9);color:black;font-size:8px;font-weight:800;padding:2px 6px;border-radius:3px;">✓ OFFLINE</span>
                  <span style="color:rgba(255,255,255,0.5);font-size:9px;">${d.year||''}</span>
                </div>
              </div>
              <!-- Bouton play hover -->
              <div style="position:absolute;inset:0;background:rgba(0,0,0,0);display:flex;align-items:center;justify-content:center;transition:background 0.2s;"
                onmouseover="this.style.background='rgba(0,0,0,0.35)';this.querySelector('.dlPlay').style.opacity='1'"
                onmouseout="this.style.background='rgba(0,0,0,0)';this.querySelector('.dlPlay').style.opacity='0'">
                <div class="dlPlay" style="opacity:0;transition:opacity 0.2s;width:44px;height:44px;background:rgba(255,255,255,0.95);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;padding-left:3px;">▶</div>
              </div>
            </div>
            <!-- Info texte -->
            <p style="font-size:11px;font-weight:700;color:white;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:0 0 2px;">${d.title}</p>
            <div style="display:flex;align-items:center;gap:5px;margin-bottom:2px;">
              <span style="font-size:9px;color:#00c864;font-weight:600;">${typeLabel}</span>
            </div>
            <p style="font-size:9px;color:#444;margin:0;">${ago}</p>
          </div>

          <!-- Bouton supprimer -->
          <button onclick="event.stopPropagation();removeDownload(${d.id})"
            style="position:absolute;top:6px;right:6px;background:rgba(10,10,10,0.85);border:1px solid rgba(229,9,20,0.5);color:#e50914;width:26px;height:26px;border-radius:50%;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.2s;backdrop-filter:blur(4px);"
            onmouseover="this.style.background='rgba(229,9,20,0.85)';this.style.color='white'"
            onmouseout="this.style.background='rgba(10,10,10,0.85)';this.style.color='#e50914'"
            title="Supprimer">✕</button>

          <!-- Badge type (coin gauche haut) -->
          ${d.type === 'tv'
            ? '<div style="position:absolute;top:6px;left:6px;background:#1a1aff;color:white;font-size:8px;font-weight:800;padding:2px 6px;border-radius:3px;">SÉRIE</div>'
            : ''}
        </div>`;
      }).join('');
    }

    // Fermer recherche avec Escape
    document.addEventListener('keydown', e => { if(e.key==='Escape') { closeSearch(); closePlayer(); } });

    // ─── KATALÒG VIDEYO LOKAL (rechaje otomatikman soti nan Supabase pi ba) ───
    let LOCAL_VIDEOS = [
      // 
      //  GIDE POU AJOUTE FIM / SERI — CHWAZI YON SOUS
      // 
      //
      // ── OPSYON A: VIMEO (Rekòmande — rapid, fiab, HD) ──
      // 1. Upload fim ou an sou Vimeo (vimeo.com)
      // 2. Ale nan Settings › Privacy → mete "Hide from Vimeo" + "Allow embedded on any domain"
      // 3. Kopye ID nan URL a  (egz: vimeo.com/VIDEO_ID_ICI → 123456789)
      // {
      //   id: 'local_v1',
      //   title: "Non Fim",
      //   type: 'movie',           // 'movie' oswa 'tv'
      //   genre: 'Action',
      //   year: '2025',
      //   sourceType: 'vimeo',     //  DI SISTÈM LAN SE VIMEO
      //   vimeoId: '123456789',    //  ID Vimeo ou a (chif sèlman)
      //   poster: 'https://...',   // URL image poster (opsyonèl)
      //   description: "Deskripsyon fim nan...",
      //   rating: '8.0',
      // },
      //
      // ── OPSYON B: VIMEO SERI (chak episòd gen pwòp Vimeo ID) ──
      // {
      //   id: 'local_sv1',
      //   title: 'Non Seri',
      //   type: 'tv',
      //   genre: 'Drame',
      //   year: '2025',
      //   poster: '',
      //   description: 'Deskripsyon seri a...',
      //   rating: '8.5',
      //   seasons: [
      //     {
      //       season: 1,
      //       episodes: [
      //         { ep: 1, title: 'Pilote',   sourceType: 'vimeo', vimeoId: '111111111' },
      //         { ep: 2, title: 'Episòd 2', sourceType: 'vimeo', vimeoId: '222222222' },
      //         { ep: 3, title: 'Episòd 3', sourceType: 'vimeo', vimeoId: '333333333' },
      //       ]
      //     },
      //     {
      //       season: 2,
      //       episodes: [
      //         { ep: 1, title: 'Retou',    sourceType: 'vimeo', vimeoId: '444444444' },
      //         { ep: 2, title: 'Episòd 2', sourceType: 'vimeo', vimeoId: '555555555' },
      //       ]
      //     },
      //   ]
      // },
      //
      // ── OPSYON C: GOOGLE DRIVE (fim sèlman) ──
      // {
      //   id: 'local_d1',
      //   title: "Non Fim",
      //   type: 'movie',
      //   genre: 'Action',
      //   year: '2024',
      //   driveId: 'GOOGLE_DRIVE_FILE_ID_ICI',
      //   poster: '',
      //   description: "Deskripsyon fim nan...",
      //   rating: '7.5',
      // },
      //
      // ── OPSYON D: ARCHIVE.ORG (seri sèlman — itilize archiveId) ──
      // {
      //   id: 'local_s1',
      //   title: 'Non Seri',
      //   type: 'tv',
      //   genre: 'Drame',
      //   year: '2024',
      //   poster: '',
      //   description: 'Deskripsyon seri a...',
      //   rating: '8.0',
      //   seasons: [
      //     {
      //       season: 1,
      //       episodes: [
      //         { ep: 1, title: 'Pilote',   archiveId: 'ARCHIVE_ID_S01E01' },
      //         { ep: 2, title: 'Episòd 2', archiveId: 'ARCHIVE_ID_S01E02' },
      //       ]
      //     },
      //   ]
      // },
      //
      // ── OPSYON E: WEBTORRENT (jwe magnet link dirèkteman nan navigatè a, san backend) ──
      // ⚠ Sa depann de pè ki sipòte WebRTC (sèvi ak yon webseed/WSS tracker pou pi bon rezilta).
      // Si pa gen pè ki reponn nan 25s, sistèm nan tonbe otomatikman sou fallback "Disponib sou".
      // {
      //   id: 'local_t1',
      //   title: "Non Fim",
      //   type: 'movie',
      //   genre: 'Action',
      //   year: '2024',
      //   sourceType: 'webtorrent',  //  DI SISTÈM LAN SE WEBTORRENT
      //   magnetURI: 'magnet:?xt=urn:btih:HASH_ICI&dn=Non+Fim&tr=wss://tracker.exemple.com',
      //   poster: '',
      //   description: "Deskripsyon fim nan...",
      //   rating: '7.5',
      // },
      // (Pou seri, mete `magnetURI: '...'` sou chak episòd, menm jan ak archiveId/youtubeId)
      // 

      {
        id: 'local_spider_noir',
        title: 'Spider-Noir',
        type: 'tv',
        genre: 'Drame · Mystère · Crime',
        year: '2026',
        poster: 'https://files.catbox.moe/y7n7v9.jpg',
        description: "Ben Reilly, détective privé, est engagé pour enquêter sur ce qui semble être de banales affaires... jusqu'à ce que des gangsters, des monstres et une mystérieuse femme fatale tissent une toile qui va le confronter à son ancienne vie de seul et unique super-héros de New York : L'Araignée.",
        rating: '8.7',
        seasons: [
          {
            season: 1,
            episodes: [
              { ep: 1, title: 'Step Into My Office',           sourceType: 'vimeo', vimeoId: '1202249169' },
              { ep: 2, title: 'Tread Lightly',                  sourceType: 'vimeo', vimeoId: '1202249167' },
              { ep: 3, title: 'Double Cross',                   sourceType: 'vimeo', vimeoId: '1202249163' },
              { ep: 4, title: "A Mistake I'll Never Make Again",sourceType: 'vimeo', vimeoId: '1202249160' },
              { ep: 5, title: 'Betrayal',                       sourceType: 'vimeo', vimeoId: '1202249161' },
              { ep: 6, title: 'Nightmare on a Gurney',          sourceType: 'vimeo', vimeoId: '1202249162' },
              { ep: 7, title: "Nobody's Hero",                  sourceType: 'vimeo', vimeoId: '1202249159' },
              { ep: 8, title: 'The Man in the Mask',            sourceType: 'vimeo', vimeoId: '1202249141' },
            ]
          }
        ]
      },

      {
        id: 'local_mandalorian_grogu',
        title: 'The Mandalorian and Grogu',
        type: 'movie',
        genre: 'Action · Aventure · Science-Fiction',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1202153871',
        poster: 'https://files.catbox.moe/lz9kcc.jpg',
        description: "L'Empire maléfique est tombé et les seigneurs de guerre impériaux restent dispersés dans toute la galaxie. Alors que la nouvelle République naissante travaille pour protéger tout ce que la rébellion s'est battue, ils ont fait appel à Din Djarin et à son jeune apprenti Grogu.",
        rating: '6.8',
      },

      {
        id: 'local_the_passenger',
        title: 'The Passenger',
        type: 'movie',
        genre: 'Thriller',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1202156923',
        tmdbId: 1285959,
        poster: 'https://files.catbox.moe/mbn3ri.jpg',
        description: "Hassan, un chauffeur de navette somalo-américain en difficulté à l'aéroport de Minneapolis, emmène illégalement un passager nommé Lloyd à Chicago afin qu'il puisse rendre visite à sa mère mourante. En route, Hassan découvre que Lloyd porte un gilet anti-bombes et avoue avoir déclenché une bombe à l'aéroport de Minneapolis qui a tué cinq personnes. Sous la menace d'une arme, Hassan est obligé de continuer à le conduire à Chicago, coincé dans un trajet terrifiant auquel il ne peut échapper.",
        rating: '5.6',
      },

      {
        id: 'local_deadpool_wolverine',
        title: 'Deadpool & Wolverine',
        type: 'movie',
        genre: 'Action · Comédie · Science-Fiction',
        year: '2024',
        sourceType: 'vimeo',
        vimeoId: '1202114541',
        poster: 'https://files.catbox.moe/255q6n.jpg',
        description: "Un Wade Wilson désabusé s'abrutit de travail dans le civil. Sa vie de mercenaire moralement flexible, Deadpool, est derrière lui. Mais quand son monde est menacé d'anéantissement, il accepte à contrecœur de reprendre le flambeau, et de convaincre un Wolverine non moins contre-cœureux... contre-cordial ? Contre-cardiaque ? Il doit le convaincre de... ah, laisse tomber, va voir le film. Un synopsis, c'est débile. Mais entends l'avertissement : des flashs lumineux dans l'image pourraient affecter les spectateurs photosensibles.",
        rating: '7.6',
      },

      {
        id: 'local_mortal_kombat_2',
        title: 'Mortal Kombat II',
        type: 'movie',
        genre: 'Action · Fantastique · Aventure',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1202124924',
        poster: 'https://files.catbox.moe/2myw9f.jpg',
        description: "Les champions en arts martiaux de l'Earthrealm, secondés par le héros de films d'action Johnny Cage, s'affrontent dans un tournoi ultime. Leur but: renverser Shao Kahn, un tyran qui menace l'existence même de leur monde. L'arrivée fracassante de Kitana, princesse d'Outworld aux loyautés troubles, vient brouiller davantage les lignes séparant ennemis et alliés. Tandis que de nouvelles alliances se forment, les combattants découvrent que les règles du tournoi ont changé. Entre affrontements spectaculaires et révélations mystiques, ils devront repousser leurs limites.",
        rating: '8.0',
      },

      {
        id: 'local_mario_galaxy',
        title: 'Super Mario Galaxy, le film',
        type: 'movie',
        genre: 'Familial · Comédie · Aventure · Fantastique · Animation Science-fiction',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1195812186',
        poster: 'https://files.catbox.moe/g2yxdg.jpg',
        description: "Mario et Luigi gèrent les tracas du royaume Champignon, se lient d'amitié avec Yoshi, tentent de réhabiliter mini-Bowser et se préparent pour l'anniversaire de Peach. Mais quand un appel à l'aide arrive de l'autre bout de la galaxie, l'équipe part découvrir des mondes nouveaux, des menaces inattendues et des personnages emblématiques, comme Rosalina et Bowser Jr.",
        rating: '8.2',
      },

      {
        id: 'local_savage_2022',
        title: 'Savage',
        type: 'movie',
        genre: 'Action · Crime · Thriller',
        year: '2022',
        sourceType: 'vimeo',
        vimeoId: '1195558135',
        poster: 'https://files.catbox.moe/k7cmfn.jpg',
        description: "Poussé à bout pour sauver sa fille, Terry Savage (Tyrese Gibson), un Marine à la retraite, en est réduit à cambrioler des planques de dealers pour payer le traitement médical de sa fille. Lorsque Savage se fait arrêter, on lui offre une chance de se racheter en échange d'une mission d'infiltration pour dénoncer la corruption dans une prison privée dirigée par un directeur sadique, Lucas Fisher (Jeremy Piven). Après l'agression de Savage par un gang, Bones (Terrence Howard) le prend sous son aile et lui apprend à survivre dans le système. Tout en luttant pour rester en vie lorsque le directeur l'oblige à intégrer le Donjon - un dangereux club de combat underground dirigé par un détenu dérangé, Joker (Lil Yachty), Savage élabore un plan visant à révéler la vérité sur le système corrompu et tous ceux qui le dirigent en recrutant les mêmes détenus qui ont essayé de le tuer.",
        rating: '7.0',
      },

      {
        id: 'local_punisher_2026',
        title: 'The Punisher : One Last Kill',
        type: 'movie',
        genre: 'Action · Drame · Crime',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1195104693',
        poster: 'https://files.catbox.moe/as7ut1.jpg',
        description: "Alors que Frank Castle cherche un sens à sa vie au-delà de la vengeance, il replonge contre toute attente au cœur du combat.",
        rating: '8.4',
      },

      {
        id: 'local_in_the_grey_2026',
        title: 'In the Grey',
        type: 'movie',
        genre: 'Action · Thriller',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1199856279',
        poster: 'https://files.catbox.moe/e6e9ou.jpg',
        description: "Une équipe d'agents d'élite est constituée pour récupérer le milliard de dollars subtilisé par un businessman impitoyable. Mais ce qui devait être un vol à main armée bien organisé va se transformer en jeu très dangereux fait de tromperies et d'agendas secrets.",
        rating: '6.6',
      },

      {
        id: 'local_seven_snipers_2026',
        title: 'Seven Snipers',
        type: 'movie',
        genre: 'Action · Thriller',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1199884450',
        poster: 'https://files.catbox.moe/39c624.jpg',
        description: "Une tireuse d'élite à la retraite se cache dans un ranch australien et reconstitue son équipe de tueurs d'élite pour protéger sa fille lorsqu'un seigneur de guerre, en quête de vengeance, la traque.",
        rating: '6.0',
      },

      {
        id: 'local_mia_2026',
        title: 'M.I.A.',
        type: 'tv',
        genre: 'Crime · Drame',
        year: '2026',
        poster: 'https://files.catbox.moe/gevzdl.jpg',
        description: "Dans les Floride Keys, Etta rêve de vivre dans le royaume scintillant et subtropical de Miami. Lorsqu'une tragédie frappe l'affaire familiale, elle est entraînée dans les bas-fonds de Miami, où elle découvre ce dont elle est réellement capable.",
        rating: '8.5',
        seasons: [
          {
            season: 1,
            episodes: [
              { ep: 1, title: 'Révélations',          sourceType: 'vimeo', vimeoId: '1199967106' },
              { ep: 2, title: 'Orphelins',             sourceType: 'vimeo', vimeoId: '1199967274' },
              { ep: 3, title: 'Immigrée dans son pays',sourceType: 'vimeo', vimeoId: '1199972068' },
              { ep: 4, title: 'Big Party, Carlito',    sourceType: 'vimeo', vimeoId: '1199972883' },
              { ep: 5, title: 'Ligne de fracture',     sourceType: 'vimeo', vimeoId: '1199977482' },
              { ep: 6, title: 'Péché originel',        sourceType: 'vimeo', vimeoId: '1199978564' },
              { ep: 7, title: 'Décision Radicale',     sourceType: 'vimeo', vimeoId: '1199978565' },
              { ep: 8, title: 'Changement de rythme',  sourceType: 'vimeo', vimeoId: '1199978563' },
              { ep: 9, title: 'Révélations',           sourceType: 'vimeo', vimeoId: '1199978562' },
            ]
          }
        ]
      },

      {
        id: 'local_obsession_2026',
        title: 'Obsession',
        type: 'movie',
        genre: 'Horreur',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1200076602',
        poster: 'https://files.catbox.moe/htdt9p.jpg',
        description: "Et si vous pouviez réaliser votre rêve le plus fou ? Un jeune introverti met la main sur un objet magique capable d'exaucer n'importe quel souhait. Son crush de toujours tombe alors raide dingue de lui… jusqu'à l'obsession la plus totale. Faites attention à ce que vous souhaitez !",
        rating: '7.9',
      },

      {
        id: 'local_michael_2026',
        title: 'Michael',
        type: 'movie',
        genre: 'Musique · Drame',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1200868933',
        poster: 'https://files.catbox.moe/0iasyy.jpg',
        description: "Michael dresse le portrait cinématographique de la vie et de l'héritage de l'un des artistes les plus influents de notre époque. Le film raconte l'histoire de Michael Jackson au-delà de la musique, depuis la découverte d'un talent hors du commun en tant que leader des Jackson Five, jusqu'à l'artiste visionnaire dont l'ambition créative a alimenté une quête incessante pour devenir le plus grand artiste au monde. Mettant en lumière sa vie hors scène et ses performances les plus emblématiques de ses débuts en solo, le film offre au public une place au premier rang pour découvrir Michael Jackson comme jamais auparavant.",
        rating: '8.5',
      },

      {
        id: 'local_beast_2026',
        title: 'Beast',
        type: 'movie',
        genre: 'Action · Drame',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1200944657',
        poster: 'https://files.catbox.moe/gnxf6s.jpg',
        description: "Patton James abandonne son rêve de pratiquer les arts martiaux mixtes pour subvenir aux besoins de sa femme, Luciana et de leur fils. Lorsque son frère, Malon, subit une grave blessure et doit faire face à des pressions financières, Patton décide de le venger lors d'un combat avec l'aide de l'entraîneur vétéran Sammy.",
        rating: '6.3',
      },

      {
        id: 'local_ladiesfirst_2026',
        title: 'Ladies First',
        type: 'movie',
        genre: 'Comédie · Fantastique',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1195137851',
        poster: 'https://files.catbox.moe/ekwetl.jpg',
        description: "Un dragueur arrogant et charismatique qui enchaîne les liaisons voit sa vie d'homme riche et puissant chamboulée quand il se réveille dans un monde parallèle dominé par les femmes.",
        rating: '6.0',
      },

      {
        id: 'local_mastersuniverse_2026',
        title: "Les Maîtres de l'Univers",
        type: 'movie',
        genre: 'Action · Fantastique · Science-Fiction',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1200991900',
        poster: 'https://files.catbox.moe/3pak0d.jpg',
        description: "Après en avoir été séparée pendant 15 ans, l'Épée de pouvoir guide le prince Adam de retour sur Eternia, où il découvre son monde brisé sous le règne maléfique de Skeletor. Pour sauver sa famille et son royaume, Adam doit unir ses forces à celles de ses plus proches alliés, Teela (Camila Mendes) et Duncan, alias le Maître d'Armes (Idris Elba), et accepter sa véritable destinée en devenant Musclor — l'homme le plus puissant de l'univers.",
        rating: '7.3',
      },

      {
        id: 'disclosure-day-2026',
        title: 'Disclosure Day',
        year: '2026',
        genre: 'Action · Science-Fiction · Thriller',
        type: 'movie',
        sourceType: 'vimeo',
        vimeoId: '1201109004',
        poster: 'https://files.catbox.moe/i551lc.jpg',
        description: "Si vous découvriez que nous ne sommes pas seuls, si quelqu'un vous le montrait, vous le prouvait, cela vous effraierait-il ?",
        rating: '7.0',
      },

      {
        id: 'jack-ryan-guerre-fantome-2026',
        title: 'Jack Ryan de Tom Clancy : Guerre Fantôme',
        year: '2026',
        genre: 'Action · Thriller',
        type: 'movie',
        sourceType: 'vimeo',
        vimeoId: '1195052224',
        poster: 'https://files.catbox.moe/nniq41.jpg',
        description: "Jack Ryan doit malgré lui replonger dans le monde de l'espionnage quand une opération secrète met au jour une conspiration mortelle. Tandis que chaque seconde compte, il est rejoint par Mike November et James Greer de la CIA, ainsi que par Emma Marlowe, agent chevronné du MI6. Ils affrontent une unité clandestine dans une lutte à haut risque et aux implications personnelles.",
        rating: '7.1',
      },

      {
        id: 'infidele-2002',
        title: 'Infidèle',
        year: '2002',
        genre: 'Thriller · Drame · Romance',
        type: 'movie',
        sourceType: 'vimeo',
        vimeoId: '1201162853',
        poster: 'https://files.catbox.moe/k47j32.jpg',
        description: "Edward et Constance Sumner habitent dans la périphérie de New York une vaste demeure qui sent bon l'ordre et la sérénité. Ce lieu est à l'image de ce couple, si harmonieux qu'on pourrait le croire à l'abri de toute surprise. Un jour, à New York, un vent violent pousse littéralement Constance dans les bras d'un jeune étranger, Paul Martel, négociant en livres rares. Un appel téléphonique de celui-ci, un rendez-vous obtenu à l'arraché sèment en elle la confusion. À la troisième rencontre, Constance cède finalement à ses désirs et \"oublie\" dans le loft de Paul un objet personnel.",
        rating: '6.7',
      },

      {
        id: 'local_thecriminals_2026',
        title: 'The Criminals',
        type: 'movie',
        genre: 'Action · Crime · Drame · Thriller',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1201532596',
        poster: 'https://files.catbox.moe/9cir6g.jpg',
        description: "Situé dans le Londres contemporain, Fuze débute après la découverte d'une bombe datant de la Seconde Guerre mondiale sur un chantier de construction, forçant une évacuation massive à l'échelle de la ville. Dans ce climat de tension et de chaos, une audacieuse opération criminelle s'organise, utilisant l'évacuation comme écran de fumée pour un braquage minutieusement orchestré. Tandis que les autorités se lancent dans une course contre la montre pour contenir la crise, les alliances se brouillent et les limites morales sont franchises. Le film entraîne habilement les spectateurs dans une série de rebondissements calculés, offrant un divertissement aussi intense que captivant.",
        rating: '6.5',
      },
      {
        id: 'local_scream7_2026',
        title: 'Scream 7',
        type: 'movie',
        genre: 'Horreur · Mystère · Crime',
        year: '2026',
        sourceType: 'vimeo',
        vimeoId: '1201935355',
        poster: 'https://files.catbox.moe/3mjwf6.jpg',
        description: "Lorsqu'un nouveau Ghostface surgit dans la paisible ville où Sidney Prescott a reconstruit sa vie, ses pires cauchemars refont surface. Alors que sa fille devient la prochaine cible, Sidney n'a d'autre choix que de reprendre le combat. Déterminée à protéger les siens, elle doit alors affronter les démons de son passé pour tenter de mettre fin une bonne fois pour toutes au bain de sang.",
        rating: '6.2',
      },

      {
        id: 'local_vampire_diaries',
        title: 'The Vampire Diaries',
        type: 'tv',
        genre: 'Drame · Science-Fiction & Fantastique',
        year: '2009',
        poster: 'https://files.catbox.moe/92ffh2.jpg',
        description: "Quatre mois après le tragique accident de voiture qui a tué leurs parents, Elena Gilbert, 17 ans, et son frère Jeremy, 15 ans, essaient encore de s'adapter à cette nouvelle réalité. Belle et populaire, l'adolescente poursuit ses études au Mystic Falls High en s'efforçant de masquer son chagrin. Elena est immédiatement fascinée par Stefan et Damon Salvatore, deux frères que tout oppose. Elle ne tarde pas à découvrir qu'ils sont en fait des vampires.",
        rating: '8.3',
        seasons: [
          {
            season: 1,
            episodes: [
              { ep: 1,  title: 'Pilot',                        sourceType: 'vimeo', vimeoId: '1202306070' },
              { ep: 2,  title: 'The Night of the Comet',        sourceType: 'vimeo', vimeoId: '1202306068' },
              { ep: 3,  title: 'Friday Night Bites',            sourceType: 'vimeo', vimeoId: '1202306066' },
              { ep: 4,  title: 'Family Ties',                  sourceType: 'vimeo', vimeoId: '1202306065' },
              { ep: 5,  title: "You're Undead to Me",           sourceType: 'vimeo', vimeoId: '1202306057' },
              { ep: 6,  title: 'Lost Girls',                    sourceType: 'vimeo', vimeoId: '1202306056' },
              { ep: 7,  title: 'Haunted',                       sourceType: 'vimeo', vimeoId: '1202306058' },
              { ep: 8,  title: '162 Candles',                   sourceType: 'vimeo', vimeoId: '1202306012' },
              { ep: 9,  title: 'History Repeating',             sourceType: 'vimeo', vimeoId: '1202306055' },
              { ep: 10, title: 'The Turning Point',             sourceType: 'vimeo', vimeoId: '1202306053' },
              { ep: 11, title: 'Bloodlines',                    sourceType: 'vimeo', vimeoId: '1202306044' },
              { ep: 12, title: 'Unpleasantville',                sourceType: 'vimeo', vimeoId: '1202306041' },
              { ep: 13, title: 'Children of the Damned',         sourceType: 'vimeo', vimeoId: '1202306042' },
              { ep: 14, title: 'Fool Me Once',                   sourceType: 'vimeo', vimeoId: '1202306043' },
              { ep: 15, title: 'A Few Good Men',                 sourceType: 'vimeo', vimeoId: '1202306039' },
              { ep: 16, title: 'There Goes the Neighborhood',    sourceType: 'vimeo', vimeoId: '1202306024' },
              { ep: 17, title: 'Let the Right One In',           sourceType: 'vimeo', vimeoId: '1202306026' },
              { ep: 18, title: 'Under Control',                  sourceType: 'vimeo', vimeoId: '1202306027' },
              { ep: 19, title: 'Miss Mystic Falls',              sourceType: 'vimeo', vimeoId: '1202306025' },
              { ep: 20, title: 'Blood Brothers',                 sourceType: 'vimeo', vimeoId: '1202306022' },
            ]
          }
        ]
      },

      {
        id: 'local_mutant_legacy_2019',
        title: 'Mutant Legacy',
        type: 'movie',
        genre: 'Action · Science-Fiction',
        year: '2019',
        sourceType: 'youtube',
        youtubeId: 'evCfQXCAx_A',
        poster: 'https://i.ytimg.com/vi/evCfQXCAx_A/hqdefault.jpg',
        description: "Un groupe de mutants parias, dont une jeune femme aux super-pouvoirs, est traqué un par un par un sinistre organisme gouvernemental. Mais quand un tueur en série encore plus puissant fait son apparition, agents et mutants sont forcés de remettre en question leurs allégeances.",
        rating: '4.8',
      },

      {
        id: 'local_ip_man_final_clash',
        title: 'Ip Man: Final Clash of Masters',
        type: 'movie',
        genre: 'Action · Kung-Fu',
        year: '2019',
        sourceType: 'youtube',
        youtubeId: 'bzeR_OLkTVc',
        poster: 'https://i.ytimg.com/vi/bzeR_OLkTVc/hqdefault.jpg',
        description: "En 1950 à Hong Kong, le maître de Wing Chun Ye Wen se fait remarquer et attire l'attention de Zheng Delong, le propriétaire de la cité fortifiée de Kowloon. Craignant que Ye Wen ne représente une menace, Zheng Delong l'accuse de meurtre et le fait arrêter, confrontant le maître aux redoutables \"4 Rois\" dans un univers de rivalités et de trahisons.",
        rating: '4.9',
      },

      {
        id: 'local_kung_fu_killer_donnie_yen',
        title: 'Kung Fu Killer',
        type: 'movie',
        genre: 'Action · Kung-Fu',
        year: '2014',
        sourceType: 'youtube',
        youtubeId: 'hpmIaZHzC50',
        poster: 'https://i.ytimg.com/vi/hpmIaZHzC50/hqdefault.jpg',
        description: "Hahou Mo, instructeur d'arts martiaux à l'académie de police, est emprisonné après avoir accidentellement tué un adversaire lors d'un duel. Quand un tueur en série impitoyable se met à traquer et exécuter les plus grands maîtres en arts martiaux de Hong Kong, Hahou Mo offre son aide à la police pour le démasquer, en échange de sa liberté.",
        rating: '6.4',
      },

      {
        id: 'local_film_action_filmorago_2026',
        title: "Film d'Action Complet",
        type: 'movie',
        genre: 'Action',
        year: '2026',
        sourceType: 'youtube',
        youtubeId: 'p1GE378VJLs',
        poster: 'https://i.ytimg.com/vi/p1GE378VJLs/hqdefault.jpg',
        description: "Nouveau film d'action complet en français, plein de rebondissements et de scènes spectaculaires.",
        rating: '4.5',
      },

      {
        id: 'local_bleeding_steel_jackie_chan_2017',
        title: "Sang d'Acier (Bleeding Steel)",
        type: 'movie',
        genre: 'Action · Science-Fiction',
        year: '2017',
        sourceType: 'youtube',
        youtubeId: 'LrzMa8QjZHg',
        poster: 'https://i.ytimg.com/vi/LrzMa8QjZHg/hqdefault.jpg',
        description: "Un agent aguerri des forces spéciales se bat pour protéger une jeune femme contre une organisation aux intentions criminelles, dans un thriller d'action mêlant science-fiction et arts martiaux avec Jackie Chan.",
        rating: '5.4',
      },

      {
        id: 'local_trahi_copine_chat_rang_f_2026',
        title: 'Trahi par sa copine : son chat de rang F devient une créature divine',
        type: 'movie',
        genre: 'Animation · Fantastique',
        year: '2026',
        sourceType: 'youtube',
        youtubeId: 'TLGekqGGRwY',
        poster: 'https://i.ytimg.com/vi/TLGekqGGRwY/hqdefault.jpg',
        description: "Trahi par sa copine, un jeune dresseur voit son chat de rang F, jugé sans valeur, se réveiller peu à peu comme une créature divine surpuissante. Un récit de revanche et de transformation où la loyauté d'un compagnon méprisé change tout le destin de son maître.",
        rating: '4.5',
      },

      {
        id: 'local_video_D2NnL3iSJhI',
        title: "Film d'Action Complet 2",
        type: 'movie',
        genre: 'Action · Aventure',
        year: '2026',
        sourceType: 'youtube',
        youtubeId: 'D2NnL3iSJhI',
        poster: 'https://i.ytimg.com/vi/D2NnL3iSJhI/hqdefault.jpg',
        description: "Film complet en français, plein d'action et de rebondissements.",
        rating: '4.5',
      },

      {
        id: 'local_video_RSpfg2uwiXY',
        title: "Film d'Action Complet 3",
        type: 'movie',
        genre: 'Action · Aventure',
        year: '2026',
        sourceType: 'youtube',
        youtubeId: 'RSpfg2uwiXY',
        poster: 'https://i.ytimg.com/vi/RSpfg2uwiXY/hqdefault.jpg',
        description: "Film complet en français, plein d'action et de rebondissements.",
        rating: '4.5',
      },

      {
        id: 'local_video_1djb9vwKtoA',
        title: "Film d'Action Complet 4",
        type: 'movie',
        genre: 'Action · Aventure',
        year: '2026',
        sourceType: 'youtube',
        youtubeId: '1djb9vwKtoA',
        poster: 'https://i.ytimg.com/vi/1djb9vwKtoA/hqdefault.jpg',
        description: "Film complet en français, plein d'action et de rebondissements.",
        rating: '4.5',
      },

    ]; // Fèmen LOCAL_VIDEOS
    const STATIC_LOCAL_VIDEOS = LOCAL_VIDEOS.slice(); // Kopi orijinal (demo) pou n ka mele l ak Supabase pi ba
    // Drapo + pwomès pou n ka konnen lè katalòg Supabase la (LOCAL_VIDEOS)
    // fin chaje reyèlman — itil pou Deep Link ki bezwen tann anvan li ouvri
    // yon ID ki kòmanse ak "local_" (sa ki soti nan admin-dashboard).
    window._localVideosSynced = false;
    window._localVideosSyncPromise = null;

    function getArchiveEmbedUrl(archiveId, resumeSec) {
      var url = `https://archive.org/embed/${archiveId}`;
      // Archive.org sipòte yon paramèt "start" (an segond) — best-effort,
      // pa gen postMessage pou konfime li mache sou tout videyo.
      if (resumeSec && resumeSec > 0) url += `?start=${Math.floor(resumeSec)}`;
      return url;
    }

    // ── GOOGLE DRIVE PLAYER ──
    function getDriveEmbedUrl(driveId) {
      return `https://drive.google.com/file/d/${driveId}/preview`;
    }

    // ── YOUTUBE PLAYER (kontni gratis/legal ki gen lisans sou YouTube) ──
    // enablejsapi=1 + origin pèmèt nou pale ak iframe a ak postMessage
    // (seekTo pou rekòmanse + koute pozisyon lekti a pou nou sove l).
    function getYoutubeEmbedUrl(youtubeId) {
      var origin = encodeURIComponent(location.origin);
      return `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1&controls=0&origin=${origin}`;
    }
    function playYoutube(youtubeId, title) {
      // Nòt: nou pa ka detekte "embedding dezaktive" ak fetch() kliyan-sid
      // paske YouTube oEmbed pa voye antèt CORS (fetch la ta echwe pou TOUT videyo,
      // menm sa k ap mache byen). Olye de sa, nou jwe embed la dirèkteman e nou
      // ajoute yon bouton "Ouvri sou YouTube" ki toujou vizib pandan lekti a,
      // konsa si yon videyo espesifik bloke, moun nan gen yon opsyon ki mache.
      playEmbed(getYoutubeEmbedUrl(youtubeId), title || 'Vidéo', true);
      _showYoutubeOpenButton(youtubeId);
    }

    // ── Ti bouton "Ouvri sou YouTube" ki parèt pandan lekti videyo YouTube lokal yo ──
    function _showYoutubeOpenButton(youtubeId) {
      const old = document.getElementById('ytOpenExternalBtn');
      if (old) old.remove();
      const playerArea = document.getElementById('mainVideo')?.parentElement;
      if (!playerArea) return;
      const btn = document.createElement('a');
      btn.id = 'ytOpenExternalBtn';
      btn.href = `https://youtu.be/${youtubeId}`;
      btn.target = '_blank';
      btn.rel = 'noopener';
      btn.textContent = 'Si vidéo a pa jwe: Ouvri sou YouTube ↗';
      btn.style.cssText = 'position:absolute;left:50%;transform:translateX(-50%);bottom:14px;z-index:6;background:rgba(0,0,0,0.75);color:#fff;font-size:12px;font-weight:600;padding:8px 14px;border-radius:20px;text-decoration:none;white-space:nowrap;';
      playerArea.appendChild(btn);
    }
    // ─────────────────────────────────────────────────────────────

    // ── VIMEO PLAYER ──────────────────────────────────────────────
    // Itilize pou jwè nenpòt videyo Vimeo pa ID li.
    // Vimeo dwe konfigire: Privacy → "Hide from Vimeo" + "Allow embedded on any domain"
    // ── AUTH GATE MODAL ─────────────────────────────────────────
    function _showAuthGate() {
      const existing = document.getElementById('_authGateModal');
      if (existing) { existing.style.display = 'flex'; return; }
      const m = document.createElement('div');
      m.id = '_authGateModal';
      m.style.cssText = 'position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,0.88);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;';
      m.innerHTML = `
        <div style="background:#111;border:1px solid rgba(255,255,255,0.1);border-radius:20px;padding:32px 24px;max-width:360px;width:100%;text-align:center;">
          <div style="width:56px;height:56px;background:#e50914;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:Impact,sans-serif;font-size:28px;color:white;font-weight:900;margin:0 auto 16px;">D</div>
          <h2 style="color:white;font-size:20px;font-weight:800;margin:0 0 8px;">Connexion requise</h2>
          <p style="color:rgba(255,255,255,0.5);font-size:14px;margin:0 0 24px;line-height:1.5;">Créez un compte gratuit ou connectez-vous pour regarder ce contenu.</p>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <button onclick="document.getElementById('_authGateModal').style.display='none';showPage('registerPage');"
              style="background:#e50914;border:none;color:white;padding:14px;border-radius:10px;font-size:15px;font-weight:800;cursor:pointer;width:100%;">
              S'inscrire Gratuitement
            </button>
            <button onclick="document.getElementById('_authGateModal').style.display='none';showPage('loginPage');"
              style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);color:white;padding:14px;border-radius:10px;font-size:15px;font-weight:700;cursor:pointer;width:100%;">
              Se Connecter
            </button>
            <button onclick="document.getElementById('_authGateModal').style.display='none';"
              style="background:transparent;border:none;color:rgba(255,255,255,0.35);font-size:13px;cursor:pointer;padding:6px;">
              Continuer à naviguer
            </button>
          </div>
        </div>`;
      document.body.appendChild(m);
    }
    // ─────────────────────────────────────────────────────────────

    function playVimeo(vimeoId, title, movieId, posterPath) {
      const video    = document.getElementById('mainVideo');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');
      const playerArea = video ? video.parentElement : null;

      if (video)    video.style.display = 'none';
      if (noScreen) noScreen.style.display = 'none';
      if (controls) controls.style.display = 'none';

      // ── Ti loader pandan n ap verifye si videyo Vimeo a piblik/anbake ──
      const oldLoader = document.getElementById('driveLoader');
      if (oldLoader) oldLoader.remove();
      const loader = document.createElement('div');
      loader.id = 'driveLoader';
      loader.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#000;z-index:5;';
      loader.innerHTML = '<div style="width:48px;height:48px;border:3px solid #333;border-top-color:#e50914;border-radius:50%;animation:spin 0.8s linear infinite"></div>';
      if (playerArea) playerArea.appendChild(loader);
      if (!document.getElementById('spinStyle')) {
        const s = document.createElement('style');
        s.id = 'spinStyle';
        s.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
        document.head.appendChild(s);
      }

      const _fallbackId = (movieId !== undefined && movieId !== null && movieId !== '') ? movieId : vimeoId;

      // ── Verifye si videyo a aksesib piblikman AVAN nou montre iframe la ──
      // (Vimeo "Private" videos still load an iframe, but it shows Vimeo's own
      // "log in to watch" screen instead of the video — sa a evite montre sa a.)
      fetch('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent('https://vimeo.com/' + vimeoId))
        .then(function (res) {
          if (!res.ok) throw new Error('vimeo-not-embeddable');
          return res.json();
        })
        .then(function (data) {
          if (data && data.domain_status_code && Number(data.domain_status_code) >= 400) {
            throw new Error('vimeo-domain-blocked');
          }
          const l = document.getElementById('driveLoader');
          if (l) l.remove();
          const embedUrl = `https://player.vimeo.com/video/${vimeoId}?autoplay=1&color=e50914&title=0&byline=0&portrait=0`;
          playEmbed(embedUrl, title || 'Vidéo');
        })
        .catch(function () {
          const l = document.getElementById('driveLoader');
          if (l) l.remove();
          playWithFallback(_fallbackId, title, posterPath);
        });
    }
    // ─────────────────────────────────────────────────────────────



    // ─────────────────────────────────────────────────────────────
    // ── LIMIT GRATIS: 4 fim/seri gratis, apre sa → chwazi VIP oswa gade pub ──
    // contentKey dwe yon idantifyan inik pou chak fim/seri (pa chak episòd),
    // konsa rejwe menm kontni an pa konte de fwa.
    var FREE_LIMIT = 4;
    var _pendingAdUnlock = null; // fonksyon pou rejwe fim/seri a otomatikman apre pub yo fini
    var AD_ROUNDS = 3;        // konbyen "pub" pou gade pou debloke plis
    var AD_BONUS_UNLOCKS = 2; // konbyen kontni anplis yo genyen apre yo fin gade pub yo
    var AD_DURATION_SEC = 15; // konbyen segond chak "pub" dire

    function _checkFreeLimitGate(contentKey, _replayFn) {
      try {
        // VIP gen aksè san limit
        if (typeof isVIP === 'function' && isVIP()) return true;

        var key = String(contentKey);
        var watched = [];
        try { watched = JSON.parse(localStorage.getItem('dob_free_watched') || '[]'); } catch(e) { watched = []; }
        if (!Array.isArray(watched)) watched = [];

        // Deja gade kontni sa a anvan → gratis pou rejwe l, pa konte de fwa
        if (watched.indexOf(key) !== -1) return true;

        var bonus = parseInt(localStorage.getItem('dob_free_bonus') || '0', 10) || 0;
        var allowed = FREE_LIMIT + bonus;

        if (watched.length < allowed) {
          watched.push(key);
          localStorage.setItem('dob_free_watched', JSON.stringify(watched));
          return true;
        }

        // Limit atenn — mande itilizatè a chwazi VIP oswa gade pub
        _pendingAdUnlock = _replayFn;
        if (typeof openFreeLimitChoiceModal === 'function') openFreeLimitChoiceModal();
        return false;
      } catch (e) {
        console.error('Erè _checkFreeLimitGate:', e);
        return true; // an ka erè, pa bloke itilizatè a
      }
    }

    // Modal chwa: Vin VIP OSWA gade pub pou debloke plis kontni gratis
    function openFreeLimitChoiceModal() {
      var old = document.getElementById('freeLimitChoiceModal');
      if (old) old.remove();
      var m = document.createElement('div');
      m.id = 'freeLimitChoiceModal';
      m.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;padding:20px';
      m.innerHTML =
        '<div style="background:#141414;border:1px solid rgba(255,255,255,0.1);border-radius:16px;max-width:420px;width:100%;padding:28px;text-align:center">'
        + '<div style="font-size:40px;margin-bottom:10px">🔒</div>'
        + '<h2 style="color:white;font-size:20px;margin-bottom:8px">' + (currentLang==='en' ? "You've reached your free limit" : 'Vous avez atteint votre limite gratuite') + '</h2>'
        + '<p style="color:rgba(255,255,255,0.55);font-size:13px;line-height:1.5;margin-bottom:22px">' + (currentLang==='en' ? ('Become VIP for unlimited access, or watch ' + AD_ROUNDS + ' short ads to unlock ' + AD_BONUS_UNLOCKS + ' more free titles.') : ('Devenez VIP pour un accès illimité, ou regardez ' + AD_ROUNDS + ' courtes publicités pour débloquer ' + AD_BONUS_UNLOCKS + ' titres gratuits supplémentaires.')) + '</p>'
        + '<button onclick="document.getElementById(\'freeLimitChoiceModal\').remove(); if(typeof openVipModal===\'function\') openVipModal();" style="width:100%;background:#e50914;color:white;border:none;border-radius:8px;padding:14px;font-weight:700;font-size:14px;cursor:pointer;margin-bottom:10px">⭐ ' + (currentLang==='en' ? 'Become VIP' : 'Devenir VIP') + '</button>'
        + '<button onclick="document.getElementById(\'freeLimitChoiceModal\').remove(); openAdSequenceModal();" style="width:100%;background:rgba(255,255,255,0.08);color:white;border:1px solid rgba(255,255,255,0.15);border-radius:8px;padding:14px;font-weight:700;font-size:14px;cursor:pointer;margin-bottom:10px">📺 ' + (currentLang==='en' ? ('Watch ' + AD_ROUNDS + ' Ads — Unlock Free') : ('Regarder ' + AD_ROUNDS + ' publicités — débloquer gratuitement')) + '</button>'
        + '<button onclick="document.getElementById(\'freeLimitChoiceModal\').remove();" style="width:100%;background:transparent;color:rgba(255,255,255,0.4);border:none;padding:8px;font-size:13px;cursor:pointer">' + (currentLang==='en' ? 'Cancel' : 'Annuler') + '</button>'
        + '</div>';
      document.body.appendChild(m);
    }

    // Sekans "pub" — X wonn, chak wonn gen yon kontè ki pa ka sote (san bouton skip)
    var MONETAG_ZONE = '11448515'; // In-Page Push (Banner) — dobertoflix.com
    function _loadMonetagBanner() {
      if (document.getElementById('_monetagFrame')) return; // chaje l yon sèl fwa
      // ── Chaje script la anndan yon iframe izole ──
      // Rezo sa yo souvan mete yon "koute klik" global sou tout dokiman an ki
      // entèsepte pwochen klik reyèl itilizatè a fè, kèlkeswa kote sou paj la,
      // pou louvri yon lòt fenèt. Sa te lakòz bouton "play" pa reponn apre pub yo.
      // Anndan yon iframe, "hijack" sa a rete konfine nan iframe a, li pa ka
      // touche klik yo sou rès sit la ankò.
      var f = document.createElement('iframe');
      f.id = '_monetagFrame';
      f.style.cssText = 'position:fixed;bottom:0;right:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none';
      // ── SEKIRITE: RETIRE 'allow-popups-to-escape-sandbox' ──
      // Flag sa a te bay popup piblisite a dwa pou li chape sandbox lan e
      // pran kontwòl `window.opener` (paj prensipal la) pou li redireksyone l
      // (klasik "popunder opener-hijack"). Se sa ki te lakòz itilizatè yo
      // "jete deyò" sou akèy la lè yo peze Regarder. San flag sa a, popup yo
      // rete anba menm restriksyon sandbox lan e yo PA ka navige/redireksyone
      // fenèt prensipal la ankò.
      f.setAttribute('sandbox', 'allow-scripts allow-popups');
      f.srcdoc = '<script>(function(){var s=document.createElement("script");s.dataset.zone="' + MONETAG_ZONE + '";s.src="https://nap5k.com/tag.min.js";document.body.appendChild(s);})();<\/script>';
      document.body.appendChild(f);
    }

    var SMARTLINK_SRC = '//quarrelsomebitter.com/b.XfVBshdLGVly0tY/WLcN/bermt9quNZIUvlzk/PGTlcIyeNozvA/5PNSDKkJtIN/z/Ij3tMtD/kY1/MNwD'; // Senkyèm pub (smartlink)
    function _loadSmartlinkScript() {
      if (document.getElementById('_smartlinkFrame')) return; // chaje l yon sèl fwa
      // Menm rezon ak Monetag la: izole script la nan yon iframe pou li pa
      // domine klik yo sou rès sit la.
      var f = document.createElement('iframe');
      f.id = '_smartlinkFrame';
      f.style.cssText = 'position:fixed;bottom:0;right:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none';
      // SEKIRITE: menm fix ak pi wo a — pa kite popup chape sandbox lan.
      f.setAttribute('sandbox', 'allow-scripts allow-popups');
      f.srcdoc = '<script>(function(gsal){var d=document,s=d.createElement("script"),l=d.scripts[d.scripts.length-1];s.settings=gsal||{};s.src="' + SMARTLINK_SRC + '";s.async=true;s.referrerPolicy="no-referrer-when-downgrade";l.parentNode.insertBefore(s,l);})({});<\/script>';
      document.body.appendChild(f);
    }


    var DIRECT_LINK_ZONE = 'https://omg10.com/4/11448804'; // Twazyèm pub — parèt nan wonn 2 ak 3
    function _triggerDirectLink() {
      try {
        // SEKIRITE: 'noopener,noreferrer' anpeche fenèt pub la jwenn yon
        // referans (`window.opener`) sou paj prensipal nou an — menm si yon
        // script piblisite eseye redireksyone opener a, li pap ka jwenn li.
        var w = window.open(DIRECT_LINK_ZONE, '_blank', 'noopener,noreferrer');
        if (!w) { /* popup bloke — pa fè anyen, pa kraze paj la */ }
      } catch (e) {}
    }

    var HILLTOP_LINK_ZONE = 'https://faithfuloccasion.com/dJmpF/z.deGONjvQZ/G/U-/bedm_9IumZ/UNlDkDPOTjciyyNOzAAT4tOlDmkptcNZz/I_3zMTDwgI5/MBwU'; // Tag VAST HilltopAds — vrè videyo, wonn 1

    // ── Voye yon pixel tracking/impression (san bloke ekzekisyon si li echwe) ──
    function _fireBeacon(url) {
      try {
        if (!url) return;
        var img = new Image();
        img.referrerPolicy = 'no-referrer-when-downgrade';
        img.src = url;
      } catch (e) {}
    }

    // ── Li yon repons VAST XML e ekstrè mediaFile/impression/tracking/clickThrough ──
    function _parseVast(xmlText) {
      try {
        var doc = new DOMParser().parseFromString(xmlText, 'text/xml');
        if (doc.querySelector('parsererror')) return null;
        var ad = doc.querySelector('Ad');
        if (!ad) return null;
        var impressions = Array.prototype.map.call(ad.querySelectorAll('Impression'), function (n) {
          return (n.textContent || '').trim();
        }).filter(Boolean);
        var mediaFiles = Array.prototype.slice.call(ad.querySelectorAll('MediaFile'));
        if (!mediaFiles.length) return null;
        // Preferans: mp4 (pi konpatib ak navigatè), sinon premye ki disponib
        var chosen = mediaFiles.find(function (m) { return (m.getAttribute('type') || '').indexOf('mp4') !== -1; }) || mediaFiles[0];
        var mediaUrl = (chosen.textContent || '').trim();
        if (!mediaUrl) return null;
        var clickEl = ad.querySelector('ClickThrough');
        var clickThrough = clickEl ? (clickEl.textContent || '').trim() : null;
        var tracking = {};
        Array.prototype.forEach.call(ad.querySelectorAll('Tracking'), function (n) {
          var ev = n.getAttribute('event');
          var url = (n.textContent || '').trim();
          if (ev && url) { (tracking[ev] = tracking[ev] || []).push(url); }
        });
        return { mediaUrl: mediaUrl, impressions: impressions, clickThrough: clickThrough, tracking: tracking };
      } catch (e) { return null; }
    }

    // ── Chaje tag VAST la e jwe l nan #hilltopAdSlot; si sa echwe, kite kad estatik la (fallback) ──
    function _loadHilltopVastAd() {
      var slot = document.getElementById('hilltopAdSlot');
      if (!slot) return;
      fetch(HILLTOP_LINK_ZONE).then(function (r) { return r.text(); }).then(function (xml) {
        var slot2 = document.getElementById('hilltopAdSlot'); // ka chanje si wonn nan deja pase
        if (!slot2) return;
        var vast = _parseVast(xml);
        if (!vast) return; // fallback: kite dekorasyon estatik la
        slot2.innerHTML =
          '<div style="position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center">'
          + '<video id="_hilltopAdVideo" playsinline autoplay muted style="max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain"></video>'
          + '<div id="_hilltopPlayOverlay" style="position:absolute;inset:0;display:none;align-items:center;justify-content:center;cursor:pointer">'
          + '  <div style="width:88px;height:88px;border-radius:50%;background:linear-gradient(145deg,#e50914,#8f0009);display:flex;align-items:center;justify-content:center;box-shadow:0 18px 40px -10px rgba(229,9,20,0.6)">'
          + '    <svg width="34" height="34" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>'
          + '  </div>'
          + '</div>'
          + '</div>';
        var v = document.getElementById('_hilltopAdVideo');
        var overlay = document.getElementById('_hilltopPlayOverlay');
        v.src = vast.mediaUrl;
        // Premye klik: si videyo a poko kòmanse (autoplay bloke) → jwe l. Si l ap jwe deja → louvri ClickThrough.
        function _handleTap() {
          if (v.paused) { v.play().catch(function () {}); }
          else if (vast.clickThrough) { window.open(vast.clickThrough, '_blank', 'noopener,noreferrer'); }
        }
        v.onclick = _handleTap;
        if (overlay) overlay.onclick = _handleTap;
        v.addEventListener('play', function once() {
          if (overlay) overlay.style.display = 'none';
          v.removeEventListener('play', once);
          (vast.impressions || []).forEach(_fireBeacon);
          (vast.tracking.start || []).forEach(_fireBeacon);
        });
        v.addEventListener('pause', function () { if (overlay && v.currentTime < (v.duration || Infinity)) overlay.style.display = 'flex'; });
        v.addEventListener('timeupdate', function () {
          if (v.duration && v.currentTime / v.duration >= 0.25 && !v._q1) { v._q1 = true; (vast.tracking.firstQuartile || []).forEach(_fireBeacon); }
          if (v.duration && v.currentTime / v.duration >= 0.5 && !v._q2) { v._q2 = true; (vast.tracking.midpoint || []).forEach(_fireBeacon); }
          if (v.duration && v.currentTime / v.duration >= 0.75 && !v._q3) { v._q3 = true; (vast.tracking.thirdQuartile || []).forEach(_fireBeacon); }
        });
        v.addEventListener('ended', function () { (vast.tracking.complete || []).forEach(_fireBeacon); });
        v.play().catch(function () { if (overlay) overlay.style.display = 'flex'; }); // si autoplay bloke, montre bouton play
      }).catch(function () { /* echèk rezo/CORS — kite kad estatik la */ });
    }

    function openAdSequenceModal() {
      var old = document.getElementById('adSequenceModal');
      if (old) old.remove();
      var m = document.createElement('div');
      m.id = 'adSequenceModal';
      m.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center';
      document.body.appendChild(m);
      _loadMonetagBanner();   // banner Monetag la parèt pandan tout sekans lan
      _loadSmartlinkScript(); // senkyèm pub la (smartlink) parèt tou

      var round = 0;
      function renderRound() {
        round++;
        if (round === 2 || round === 3) _triggerDirectLink(); // twazyèm pub la, wonn 2 ak 3
        if (round > AD_ROUNDS) {
          m.style.padding = '20px';
          var bonus = parseInt(localStorage.getItem('dob_free_bonus') || '0', 10) || 0;
          localStorage.setItem('dob_free_bonus', String(bonus + AD_BONUS_UNLOCKS));
          m.innerHTML =
            '<div style="font-size:48px;margin-bottom:14px">🎉</div>'
            + '<h2 style="color:white;font-size:20px;margin-bottom:10px">' + (currentLang==='en' ? 'Unlocked!' : 'Débloqué !') + '</h2>'
            + '<p style="color:rgba(255,255,255,0.6);font-size:14px;margin-bottom:24px">' + (currentLang==='en' ? ("You've earned " + AD_BONUS_UNLOCKS + ' extra free titles. Playing automatically…') : ('Vous avez gagné ' + AD_BONUS_UNLOCKS + ' titres gratuits supplémentaires. Lecture automatique…')) + '</p>';
          // Fèmen modal la epi jwe fim/seri a otomatikman, san klik
          var replay = _pendingAdUnlock;
          _pendingAdUnlock = null;
          setTimeout(function () {
            var el = document.getElementById('adSequenceModal');
            if (el) el.remove();
            if (typeof replay === 'function') { try { replay(); } catch (e) {} }
          }, 1200);
          return;
        }
        var remaining = AD_DURATION_SEC;
        m.style.padding = '0';
        m.innerHTML =
          '<div style="position:relative;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;overflow:hidden;'
          + 'background:radial-gradient(circle at 80% 10%, rgba(229,9,20,0.35), transparent 55%), radial-gradient(circle at 15% 90%, rgba(229,9,20,0.2), transparent 50%), linear-gradient(160deg,#0a0a0b 0%,#000 100%);">'
          // Skip pill — anlè-dwat, menm jan ak yon vrè pub
          + '<div id="adCountdown" style="position:absolute;top:18px;right:18px;z-index:2;background:rgba(255,255,255,0.12);backdrop-filter:blur(6px);color:#fff;font-size:13px;font-weight:700;padding:8px 16px;border-radius:20px;border:1px solid rgba(255,255,255,0.18)">' + (currentLang==='en' ? ('Skip ' + remaining + 's') : ('Ignorer ' + remaining + 's')) + '</div>'
          + '<div style="position:absolute;top:18px;left:18px;z-index:2;color:rgba(255,255,255,0.35);font-size:11px;font-weight:700;letter-spacing:1.5px">' + (currentLang==='en' ? 'AD ' : 'PUBLICITÉ ') + round + '/' + AD_ROUNDS + '</div>'
          // Fim-strip perforasyon — siyati vizyèl DOBERTOFLIX la
          + '<div style="position:absolute;top:0;left:0;right:0;height:9px;background:repeating-linear-gradient(90deg,#1c1c1e 0 6px, transparent 6px 15px);z-index:1"></div>'
          + '<div style="position:absolute;bottom:0;left:0;right:0;height:9px;background:repeating-linear-gradient(90deg,#1c1c1e 0 6px, transparent 6px 15px);z-index:1"></div>'

          // ── Anblèm santral — kad videyo VAST HilltopAds la mache ladan pou wonn 1 ──
          + '<div style="position:relative;z-index:1;flex:1;display:flex;align-items:center;justify-content:center;padding-top:56px">'
          + '  <div id="hilltopAdSlot" style="position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center">'
          + '  <div style="position:relative;width:118px;height:118px;border-radius:50%;background:radial-gradient(circle,rgba(229,9,20,0.35),transparent 70%);display:flex;align-items:center;justify-content:center">'
          + '    <div style="width:88px;height:88px;border-radius:50%;background:linear-gradient(145deg,#e50914,#8f0009);display:flex;align-items:center;justify-content:center;box-shadow:0 18px 40px -10px rgba(229,9,20,0.6),inset 0 2px 6px rgba(255,255,255,0.25)">'
          + '      <svg width="34" height="34" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>'
          + '    </div>'
          + '  </div>'
          + '  </div>'
          + '</div>'

          // ── Ba mak la anba (ranpli baz ekran an) ──
          + '<div style="position:relative;z-index:1;width:100%;padding:16px 24px 34px;display:flex;align-items:center;justify-content:center;gap:8px;border-top:1px solid rgba(255,255,255,0.06)">'
          + '<span style="font-family:\'Bebas Neue\',sans-serif;font-size:14px;letter-spacing:1px;color:rgba(255,255,255,0.5)">DOBERTOFLIX.COM</span>'
          + '<span style="color:rgba(255,255,255,0.25);font-size:12px">·</span>'
          + '<span style="color:rgba(255,255,255,0.35);font-size:12px;font-weight:600">' + (currentLang==='en' ? 'HD · Free' : 'HD · Gratuit') + '</span>'
          + '</div>'
          + '</div>';
        if (round === 1) _loadHilltopVastAd(); // chaje vrè videyo VAST HilltopAds la nan #hilltopAdSlot
        var timer = setInterval(function () {
          remaining--;
          var el = document.getElementById('adCountdown');
          if (!el) { clearInterval(timer); return; }
          if (remaining <= 0) {
            clearInterval(timer);
            // Pub la kanpe otomatikman — pase nan pwochen wonn (oswa jwe kontni a) san bezwen klike
            _adNextRound();
          } else {
            el.textContent = (currentLang==='en' ? 'Skip ' : 'Ignorer ') + remaining + 's';
          }
        }, 1000);
      }
      window._adNextRound = renderRound;
      renderRound();
    }
    // ─────────────────────────────────────────────────────────────

    function openPlayer(movieId, title, posterPath, year, rating) {
      try {
        // ── Auth gate dezaktive tanporèman (kreyasyon kont pa obligatwa) ──
        // ── Limit 5 gratis, apre sa VIP ──
        if (!_checkFreeLimitGate(movieId, function () { _openPlayerDirect(movieId, title, posterPath, year, rating); })) return;
        _openPlayerDirect(movieId, title, posterPath, year, rating);
      } catch(e) {
        console.error('Erè openPlayer:', e);
        try { _openPlayerDirect(movieId, title, posterPath, year, rating); } catch(e2) {}
      }
    }

    // ── Ti animasyon "Chajman..." ki parèt pandan yon ti moman anvan videyo a kòmanse jwe ──
    function _showPlayerLoadingSplash(posterPath) {
      const old = document.getElementById('_playerLoadingSplash');
      if (old) old.remove();
      const video = document.getElementById('mainVideo');
      const container = video ? video.parentElement : null;
      if (!container) return;
      if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
      const imgSrc = posterPath
        ? (posterPath.startsWith('http') ? posterPath : IMG_BASE + '/w780' + posterPath)
        : '';
      const el = document.createElement('div');
      el.id = '_playerLoadingSplash';
      el.style.cssText = 'position:absolute;inset:0;z-index:30;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden;';
      el.innerHTML = `
        ${imgSrc ? `<img src="${imgSrc}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.32;filter:blur(3px);transform:scale(1.05);">` : ''}
        <div style="position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:14px;">
          <div style="width:50px;height:50px;border:3px solid rgba(255,255,255,0.15);border-top-color:#e50914;border-radius:50%;animation:spin 0.8s linear infinite"></div>
          <div style="color:rgba(255,255,255,0.85);font-size:13px;font-weight:600;letter-spacing:0.5px;">Chargement…</div>
        </div>`;
      container.appendChild(el);
      if (!document.getElementById('spinStyle')) {
        const s = document.createElement('style');
        s.id = 'spinStyle';
        s.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
        document.head.appendChild(s);
      }
      setTimeout(() => {
        const e = document.getElementById('_playerLoadingSplash');
        if (e) { e.style.transition = 'opacity 0.25s ease'; e.style.opacity = '0'; setTimeout(() => e.remove(), 260); }
      }, 900);
    }

    function _openPlayerDirect(movieId, title, posterPath, year, rating) {
      _safeCall(_clearUpNext); // netwaye rès yon ansyen sesyon "Pwochen..." si genyen
      // ── Garanti modal la louvri TOUJOU, kèlkeswa sa k pase apre ──
      const modal = document.getElementById('videoModal');
      if (!modal) return;
      modal.style.display = 'flex';
      modal.style.flexDirection = 'column';
      // Pa bloke scroll body a — modal la deja fixed+inset:0, li kouvri tout ekran an pou kont li.
      // (Anvan, sa te lakòz scroll "kole" pou tout tan si yon redirect ekstèn t ap eskape avan closePlayer())

      currentMovieData = { movieId, title, posterPath, year, rating };

      // ── Rès enstalasyon an — pa kite yon ti erè anndan anpeche player louvri ──
      try { closeTrailerModal(); } catch(e) {}
      try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch(e) {}

      try {
        document.getElementById('playerTitle').textContent = title;
        document.getElementById('playerMeta').textContent = `${year} ·  ${rating}`;
        document.getElementById('noVideoTitle').textContent = title;
      } catch(e) {}

      // ── Init Cast + AirPlay + Audio boutons ──
      try {
        initAirPlay();
        _currentAudioLang = _selectedLang || 'fr';
        var lbl = document.getElementById('audioTrackLabel');
        if (lbl) {
          var labels = { fr: 'FR', en: 'EN', es: 'ES', pt: 'PT', de: 'DE', ar: 'AR' };
          lbl.textContent = labels[_currentAudioLang] || 'FR';
        }
      } catch(e) {}

      // ── Ti animasyon chajman anvan videyo a kòmanse jwe ──
      try { _showPlayerLoadingSplash(posterPath); } catch(e) {}

      // ── Kòmanse fim dirèkteman (pa gen pub anvan) ──
      try {
        var _playbackPromise = _startActualPlayback(movieId, title, posterPath, year, rating);
        if (_playbackPromise && typeof _playbackPromise.catch === 'function') {
          _playbackPromise.catch(function(e) {
            console.error('Erè pandan lansman videyo a:', e);
            try { playWithFallback(movieId, title, posterPath); } catch(e2) {}
          });
        }
      } catch(e) {
        console.error('Erè pandan lansman videyo a:', e);
        try { playWithFallback(movieId, title, posterPath); } catch(e2) {}
      }

      // Si se yon fim OU menm te upload (pa yon seri), planifye "Pwochen Fim"
      try {
        var _lv = LOCAL_VIDEOS.find(function (v) { return v.id === movieId; });
        if (_lv && _lv.type !== 'tv' && !_lv.seasons) {
          _scheduleUpNextLocalMovie(movieId);
        }
      } catch(e) {}
    }

    // Jwe yon sib API #2 dirèkteman (MP4 + soustit)
    async function _playApiSource(sources, movieId, title, posterPath) {
      const video    = document.getElementById('mainVideo');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');
      if (!video) return false;

      ['driveFrame','driveLoader','iframeShield'].forEach(function(id) {
        var el = document.getElementById(id); if (el) el.remove();
      });

      window._apiCurrentSources = sources;

      // Prefere processedSources ak proxyUrl (pi fiable), tonbe sou downloads ak url dirèk
      var items = (sources.processedSources && sources.processedSources.length) ? sources.processedSources : (sources.downloads || []);
      var sorted = items.slice().sort(function(a,b) { return (b.quality||b.resolution||0) - (a.quality||a.resolution||0); });
      if (!sorted.length) return false;

      var bestUrl = sorted[0].proxyUrl || sorted[0].url || '';
      if (!bestUrl) return false;

      var splashEl = document.getElementById('_playerLoadingSplash');
      if (splashEl) splashEl.remove();

      Array.from(video.querySelectorAll('track')).forEach(function(t) { t.remove(); });

      video.src = '';
      noScreen.style.display = 'none';
      controls.style.display = 'flex';

      video.src = bestUrl;
      video.style.display = 'block';
      video.controls = false;

      try { video.play(); } catch(e) {}

      _markPlayerOpened();
      return true;
    }

    // Telechaje pi bon rezolisyon depi sous API a
    function downloadApiBest(subjectId, title) {
      var s = window._apiCurrentSources;
      var items = (s && s.processedSources && s.processedSources.length) ? s.processedSources : ((s && s.downloads) || []);
      if (!items.length) {
        var isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
        showToast(isEn ? 'Loading sources…' : 'Chargement des sources…');
        fetchApiSources(subjectId).then(function(src) {
          window._apiCurrentSources = src;
          downloadApiBest(subjectId, title);
        }).catch(function() {
          showToast(isEn ? 'Download unavailable' : 'Téléchargement indisponible');
        });
        return;
      }
      var sorted = items.slice().sort(function(a,b) { return (b.quality||b.resolution||0) - (a.quality||a.resolution||0); });
      var best = sorted[0];
      var bestUrl = best.proxyUrl || best.url || '';
      var fn = (title || 'movie').replace(/[^a-zA-Z0-9]/g, '_') + '_' + (best.quality||best.resolution||'') + 'p.mp4';
      var a = document.createElement('a');
      a.href = bestUrl;
      a.download = fn;
      a.target = '_blank';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(function() { document.body.removeChild(a); }, 2000);
    }

    async function _startActualPlayback(movieId, title, posterPath, year, rating) {
      const video    = document.getElementById('mainVideo');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');
      const posterEl = document.getElementById('playerPoster');

      // ── 0. Sijè API #2 (subjectId 16+ chif) — pi rapid, jwe MP4 dirèk + soustit ──
      if (movieId && /^\d{16,}$/.test(String(movieId))) {
        try {
          var apiSources = await fetchApiSources(movieId);
          if (apiSources && apiSources.downloads && apiSources.downloads.length) {
            if (await _playApiSource(apiSources, movieId, title, posterPath)) return;
          }
        } catch(e) {}
      }

      // ── 1. Chèche nan LOCAL_VIDEOS pa ID egzak (AVAN nenpòt devinèt Vimeo/VidSrc,
      // paske gen ID TMDB ki gen 7-11 chif tou e ka konfonn ak yon "vrè" Vimeo ID) ──
      let local = LOCAL_VIDEOS.find(v =>
        String(v.driveId) === String(movieId) ||
        String(v.archiveId) === String(movieId) ||
        String(v.youtubeId) === String(movieId) ||
        String(v.id) === String(movieId) ||
        String(v.tmdbId) === String(movieId)
      );

      // ── 2. Si pa jwenn pa ID, eseye match pa titre (pi fleksib) ──
      const _findByTitle = () => {
        const normalize = s => (s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
        const searchKey = normalize(title).slice(0, 10);
        return LOCAL_VIDEOS.find(v => {
          const vKey = normalize(v.title);
          return vKey.includes(searchKey) || searchKey.includes(normalize(v.title).slice(0,10));
        });
      };
      if (!local && title) local = _findByTitle();

      // ── 2b. Si toujou pa gen match, e katalòg Supabase la ka poko fin chaje
      // (kondisyon ras), re-senkwonize LIVE yon fwa anvan n abandone ──
      if (!local && typeof syncLocalVideosFromSupabase === 'function') {
        try { await syncLocalVideosFromSupabase(); } catch(e) {}
        local = LOCAL_VIDEOS.find(v =>
          String(v.driveId) === String(movieId) ||
          String(v.archiveId) === String(movieId) ||
          String(v.youtubeId) === String(movieId) ||
          String(v.id) === String(movieId) ||
          String(v.tmdbId) === String(movieId)
        );
        if (!local && title) local = _findByTitle();
      }

      // ── 2c. Si toujou pa gen match nan LOCAL_VIDEOS, chèche tou nan katalòg
      // separe "Espas Ayisyen" (HAITI_DYNAMIC/HAITI_VIDEOS, tab haitian_titles) ──
      if (!local && typeof _haitiAll === 'function') {
        try {
          const _haiti = _haitiAll();
          let localHaiti = _haiti.find(v =>
            String(v.driveId) === String(movieId) ||
            String(v.archiveId) === String(movieId) ||
            String(v.id) === String(movieId)
          );
          if (!localHaiti && title) {
            const normalize = s => (s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
            const searchKey = normalize(title).slice(0, 10);
            localHaiti = _haiti.find(v => {
              const vKey = normalize(v.title);
              return vKey.includes(searchKey) || searchKey.includes(normalize(v.title).slice(0,10));
            });
          }
          if (localHaiti) local = localHaiti;
        } catch(e) {}
      }

      if (local) {
        if (local.type === 'tv' && local.seasons) {
          closePlayer();
          openSeriesPage(local.id);
          return;
        } else if (local.sourceType === 'vimeo' && local.vimeoId) {
          playVimeo(local.vimeoId, local.title, movieId, posterPath);
        } else if (local.sourceType === 'archive' && local.archiveId) {
          let _archResumeSec = 0;
          try { _archResumeSec = await getResumeSeconds(movieId); } catch(e) {}
          playEmbed(getArchiveEmbedUrl(local.archiveId, _archResumeSec), local.title);
        } else if (local.sourceType === 'youtube' && local.youtubeId) {
          playYoutube(local.youtubeId, local.title);
        } else if (local.sourceType === 'webtorrent' && local.magnetURI) {
          playTorrent(local.magnetURI, local.title);
        } else if (local.driveId) {
          playGoogleDrive(local.driveId, local.title, posterPath);
        }
        return;
      }

      // ── 3. Si se pa yon tit nan katalòg nou, epi movieId sanble ak yon Vimeo
      // ID dirèk (7-11 chif) — jwè li dirèkteman ──
      if (movieId && /^[0-9]{7,11}$/.test(String(movieId))) {
        playVimeo(String(movieId), title, movieId, posterPath);
        return;
      }

      // ── 3b. Si movieId se yon magnet link dirèkteman ── jwè li ak WebTorrent!
      if (movieId && /^magnet:/i.test(String(movieId))) {
        playTorrent(String(movieId), title);
        return;
      }

      // -- 5. VidSrc = sous prensipal (TMDB ID requis, pa depann de DEMO_MODE) --
      // Si movieId se yon TMDB ID nimerik, eseye chèn sous embed (vid kounye a, tonbe sou fallback)
      if (movieId && /^\d+$/.test(String(movieId))) {
        _playVidSrcChain(movieId, title, posterPath, year, rating);
        return;
      }

      // -- 7. Pa gen sous dirèk => montre modal "Pa nan katalòg la" (Notifye-mwen) --
      playWithFallback(movieId, title, posterPath);
    }

    // -- Chèn sous fim: tout embed twazyèm-pati retire (vidsrc.me, 2embed, vidsrc.to) --
    // Tab la vid espre — sa fè lekti a tonbe dirèk sou modal "Disponib sou".
    var _VIDSRC_SOURCES = [];
    var _vidsrcIdx = 0;
    var _vidsrcCurrentMovie = null; // { movieId, title, posterPath } — pou bouton "Lòt sous"
    var _vidsrcResumeSec = 0;

    async function _playVidSrcChain(movieId, title, posterPath, year, rating) {
      _vidsrcIdx = 0;
      _vidsrcCurrentMovie = { movieId: movieId, title: title, posterPath: posterPath };
      if (typeof _vidsrcTvCurrent !== 'undefined') _vidsrcTvCurrent = null; // pa konfonn ak yon ansyen episòd
      try { _vidsrcResumeSec = await getResumeSeconds(movieId); } catch(e) { _vidsrcResumeSec = 0; }
      _tryVidSrc(movieId, title, posterPath);
    }

    function _tryVidSrc(movieId, title, posterPath) {
      _markPlayerOpened();
      if (_vidsrcIdx >= _VIDSRC_SOURCES.length) {
        playWithFallback(movieId, title, posterPath);
        return;
      }
      var _wasFirstVidsrcTry = (_vidsrcIdx === 0);
      var url = _VIDSRC_SOURCES[_vidsrcIdx](movieId, _vidsrcResumeSec);
      _vidsrcIdx++;

      var video    = document.getElementById('mainVideo');
      var noScreen = document.getElementById('noVideoScreen');
      var controls = document.getElementById('playerControls');
      if (video)    video.style.display    = 'none';
      if (controls) controls.style.display = 'none';
      if (noScreen) noScreen.style.display = 'none';

      ['driveFrame','driveLoader','iframeShield'].forEach(function(id) {
        var el = document.getElementById(id); if (el) el.remove();
      });

      var wrap = document.getElementById('videoPlayerModal') || document.getElementById('playerOverlay');
      if (!wrap) { playWithFallback(movieId, title, posterPath); return; }
      try { document.getElementById('switchSourceBtn').style.display = 'inline-block'; } catch(e) {}

      var iframe = document.createElement('iframe');
      iframe.id  = 'driveFrame';
      iframe.src = url;
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('allow', 'autoplay; fullscreen; encrypted-media');
      // Sandbox: anpeche iframe a redirije paj la oswa louvri popup/nouvo fenèt
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-presentation allow-orientation-lock');
      iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:none;background:#000;z-index:2;';

      // Timeout: si iframe pa chaje nan 8s eseye prochain source
      var timer = setTimeout(function() {
        if (document.getElementById('driveFrame') === iframe) {
          iframe.remove();
          _tryVidSrc(movieId, title, posterPath);
        }
      }, 8000);

      iframe.onload = function() { clearTimeout(timer); };

      wrap.style.position = 'relative';
      wrap.appendChild(iframe);
      if (_wasFirstVidsrcTry && _vidsrcResumeSec > 0) _showResumeToast(_vidsrcResumeSec);

      // Bouclye pou anpeche klike sou iframe voye moun sou lòt sit (popunder/redirect)
      // Re-aparèt otomatikman apre chak tap, pou iframe a pa janm gen yon fenèt san limit
      var shield = document.createElement('div');
      shield.id = 'iframeShield';
      shield.style.cssText = 'position:absolute;inset:0;z-index:3;cursor:pointer;';
      shield.title = 'Klike pou jwe videyo a';
      shield.onclick = function() {
        shield.style.display = 'none';
        clearTimeout(shield._rearmTimer);
        shield._rearmTimer = setTimeout(function() {
          if (document.body.contains(shield)) shield.style.display = 'block';
        }, 700);
      };
      wrap.appendChild(shield);
    }

    // Montre yon ti spinner "Recherche d'une source..." pandan n ap tcheke apii FHF
    function _showFhfSourceSearching(title, posterPath) {
      const video    = document.getElementById('mainVideo');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');
      const searching = document.getElementById('noVideoSearching');
      const fallback   = document.getElementById('noVideoFallbackContent');

      ['driveFrame','driveLoader','iframeShield'].forEach(function(id) {
        const el = document.getElementById(id); if (el) el.remove();
      });

      video.style.display    = 'none';
      controls.style.display = 'none';

      const imgSrc = posterPath
        ? (posterPath.startsWith('http') ? posterPath : 'https://image.tmdb.org/t/p/w342' + posterPath)
        : '';
      const posterEl = document.getElementById('playerPoster');
      if (posterEl) posterEl.innerHTML = imgSrc ? `<img src="${imgSrc}" style="width:100%;height:100%;object-fit:cover">` : '';
      const titleEl = document.getElementById('noVideoTitle');
      if (titleEl) titleEl.textContent = title;

      if (searching) searching.style.display = 'flex';
      if (fallback)  fallback.style.display  = 'none';
      noScreen.style.display = 'flex';
    }

    // Jwe yon stream FHF (apii proxyUrl — mp4 oswa m3u8) dirèkteman nan lekti prensipal la
    function _playFhfStreamMain(streamUrl, movieId, title, posterPath, year, rating) {
      const video    = document.getElementById('mainVideo');
      const source   = document.getElementById('videoSource');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');

      ['driveFrame','driveLoader','iframeShield'].forEach(function(id) {
        const el = document.getElementById(id); if (el) el.remove();
      });

      // Detache ansyen enstans HLS si genyen (chanjman fim)
      if (video._hlsInstance) {
        try { video._hlsInstance.destroy(); } catch(e) {}
        video._hlsInstance = null;
      }

      noScreen.style.display = 'none';
      video.style.display    = 'block';
      controls.style.display = 'flex';

      const isHls = /\.m3u8(\?|$)/i.test(streamUrl) || streamUrl.includes('/hls') || streamUrl.includes('manifest');

      if (isHls && window.Hls && Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(streamUrl);
        hls.attachMedia(video);
        video._hlsInstance = hls;
        hls.on(Hls.Events.ERROR, function(evt, data) {
          if (data && data.fatal) {
            try { hls.destroy(); } catch(e) {}
            video._hlsInstance = null;
            // Sous FHF echwe an plen jwe → tonbe sou modal "Disponib sou"
            playWithFallback(movieId, title, posterPath);
          }
        });
      } else {
        // MP4 dirèk, oswa HLS natif (Safari/iOS)
        source.src = streamUrl;
        video.load();
      }

      video.play().catch(() => {});

      // Badge sous + pwogresyon + rekòmanse otomatik kote ou te rete
      _attachResumeTracking(video, String(movieId));

      // Si videyo a pa janm kòmanse jwe (lyen mò) → tonbe sou modal "Disponib sou"
      let _started = false;
      video.addEventListener('playing', () => { _started = true; }, { once: true });
      setTimeout(() => {
        if (!_started && !isHls) playWithFallback(movieId, title, posterPath);
      }, 9000);
    }



    // ── SISTÈM PUB ANVAN VIDEO (Adsterra sèlman) ──
    var _adCallback      = null;
    var _adTimer         = null;
    var _adCountdown     = null;
    var AD_PRE_DURATION  = 5;

    function showAdOverlay(callback) {
      _adCallback = callback;
      var overlay = document.getElementById('adOverlay');
      if (!overlay) { if (callback) callback(); return; }
      overlay.style.display = 'flex';
      _injectAdsterraBannerPre();
      var secs = AD_PRE_DURATION;
      var secsEl   = document.getElementById('adSecs');
      var skipBtn  = document.getElementById('adSkipBtn');
      var countdown = document.getElementById('adCountdown');
      if (secsEl) secsEl.textContent = secs;
      if (skipBtn) skipBtn.style.display = 'none';
      if (countdown) countdown.style.display = 'block';
      clearInterval(_adTimer);
      _adTimer = setInterval(function() {
        secs--;
        if (secsEl) secsEl.textContent = Math.max(0, secs);
        if (secs <= 0) {
          clearInterval(_adTimer); _adTimer = null;
          // ── Fèmen otomatikman, pa gen bezwen klike ──
          closeAdOverlay();
        }
      }, 1000);
    }

    function _injectAdsterraBannerPre() {
      var el = document.getElementById('adsterraBannerPre');
      if (!el || el.dataset.adLoaded) return;
      el.dataset.adLoaded = '1';
      el.innerHTML = '';
      var s = document.createElement('script');
      s.async = true;
      s.setAttribute('data-cfasync','false');
      s.src = 'https://pl29609690.effectivecpmnetwork.com/4affdf88e9fe12ed8698725433d1dcaf/invoke.js';
      el.appendChild(s);
      var d = document.createElement('div');
      d.id = 'container-4affdf88e9fe12ed8698725433d1dcaf-pre';
      el.appendChild(d);
    }

    function closeAdOverlay() {
      var overlay = document.getElementById('adOverlay');
      if (overlay) overlay.style.display = 'none';
      clearInterval(_adTimer); _adTimer = null;
      var cb = _adCallback; _adCallback = null;
      if (cb) cb();
    }

    // ── VIDSRC SERIES PLAYER ──
    // Chache info seri nan TMDB epi ouvè paj episòd
    // ── Fonksyon global pou chaje saison + episòd ──
    // Kle TMDB kache nan Edge Function — pa nan frontend

    window.loadSeasonEps = async function(tmdbId, s, poster, seriesTitle) {
      document.querySelectorAll('.season-tab').forEach(t => {
        const active = String(t.dataset.s) === String(s);
        t.style.background = active ? '#e50914' : 'rgba(255,255,255,0.08)';
        t.style.color = active ? 'white' : 'rgba(255,255,255,0.5)';
      });
      const epList = document.getElementById('episodeList');
      if (!epList) return;
      epList.innerHTML = '<div style="color:rgba(255,255,255,0.3);text-align:center;padding:30px;"><div style="font-size:28px;margin-bottom:8px"></div>Chargement épisodes...</div>';
      try {
        const data = await tmdb('/tv/' + tmdbId + '/season/' + s);
        const eps = data.episodes || [];
        if (!eps.length) throw new Error('no episodes');
        epList.innerHTML = eps.map(function(ep) {
          var epName = (ep.name || 'Episode ' + ep.episode_number).replace(/'/g, ' ');
          var stTitle = seriesTitle.replace(/'/g, ' ');
          var thumb = ep.still_path ? '<img src="https://image.tmdb.org/t/p/w185' + ep.still_path + '" style="width:80px;height:45px;object-fit:cover;border-radius:6px;flex-shrink:0;">' : '';
          var desc = ep.overview ? '<div style="color:rgba(255,255,255,0.35);font-size:11px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + ep.overview.slice(0,80) + '...</div>' : '';
          var dur = ep.runtime ? ' · ' + ep.runtime + 'min' : '';
          return '<div onclick="playVidsrcEp(' + tmdbId + ',' + s + ',' + ep.episode_number + ',\'' + epName + '\',\'' + stTitle + '\',\'' + poster + '\')" style="display:flex;align-items:center;gap:12px;background:#141414;border-radius:10px;padding:12px 14px;cursor:pointer;transition:background 0.2s" onmouseover="this.style.background=\'#1e1e1e\'" onmouseout="this.style.background=\'#141414\'">'
            + '<div style="width:40px;height:40px;background:#e50914;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-weight:800;color:white;font-size:14px">' + ep.episode_number + '</div>'
            + thumb
            + '<div style="flex:1;overflow:hidden;min-width:0"><div style="color:white;font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + (ep.name || 'Episode ' + ep.episode_number) + '</div><div style="color:rgba(255,255,255,0.4);font-size:12px">S' + s + ' · Ep.' + ep.episode_number + dur + '</div>' + desc + '</div>'
            + '<span style="color:#e50914;font-size:20px;flex-shrink:0">▶</span></div>';
        }).join('');
      } catch(e) {
        epList.innerHTML = Array.from({length:20}, function(_, i) {
          var stTitle = seriesTitle.replace(/'/g, ' ');
          return '<div onclick="playVidsrcEp(' + tmdbId + ',' + s + ',' + (i+1) + ',\'Episode ' + (i+1) + '\',\'' + stTitle + '\',\'' + poster + '\')" style="display:flex;align-items:center;gap:12px;background:#141414;border-radius:10px;padding:12px 14px;cursor:pointer;" onmouseover="this.style.background=\'#1e1e1e\'" onmouseout="this.style.background=\'#141414\'">'
            + '<div style="width:40px;height:40px;background:#e50914;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-weight:800;color:white;font-size:14px">' + (i+1) + '</div>'
            + '<div style="flex:1"><div style="color:white;font-weight:600;font-size:14px">Episode ' + (i+1) + '</div><div style="color:rgba(255,255,255,0.4);font-size:12px">Saison ' + s + '</div></div>'
            + '<span style="color:#e50914;font-size:20px">▶</span></div>';
        }).join('');
      }
    };

    // -- VidSrc Series Selector: chèche sezon/episod TMDB epi jwè via VidSrc --
    var _vsSeasonsData = null, _vsTmdbId = null, _vsTitle = null;

    var _vsEpFilter = '';
    function _renderVsSeasonEps(idx) {
      if (!_vsSeasonsData || !_vsSeasonsData[idx]) return;
      _vsActiveSeasonIdx = idx;
      document.querySelectorAll('.vs-season-tab').forEach(function(btn) {
        var active = parseInt(btn.dataset.idx, 10) === idx;
        btn.style.background = active ? '#e50914' : 'rgba(255,255,255,0.08)';
        btn.style.color = active ? '#fff' : 'rgba(255,255,255,0.5)';
      });
      var s = _vsSeasonsData[idx];
      var epCountEl = document.getElementById('vsEpCountPill');
      if (epCountEl) epCountEl.textContent = s.episode_count + ' EP';
      var html = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">';
      for (var ep = 1; ep <= s.episode_count; ep++) {
        if (_vsEpFilter && String(ep) !== _vsEpFilter) continue;
        html += '<div style="background:#141414;border-radius:12px;padding:14px;position:relative;">'
          + '<div style="color:#fff;font-weight:800;font-size:18px;margin-bottom:6px;padding-right:38px;">' + ep + '</div>'
          + '<div style="color:rgba(255,255,255,0.55);font-size:12.5px;padding-right:38px;">Episode ' + ep + '</div>'
          + '<button onclick="_playVidSrcEpisode(' + _vsTmdbId + ',' + s.season_number + ',' + ep + ',\'' + _vsTitle.replace(/'/g,"\\'") + '\')" '
          + 'style="position:absolute;top:14px;right:14px;width:32px;height:32px;border-radius:50%;background:#e50914;border:none;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;">'
          + '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4.5v15l13-7.5-13-7.5z"/></svg></button>'
          + '</div>';
      }
      html += '</div>';
      var cont = document.getElementById('vsSeasonEpContainer');
      if (cont) cont.innerHTML = html;
    }
    function _filterVsEpisodes() {
      var input = document.getElementById('vsEpSearchInput');
      _vsEpFilter = input ? input.value.trim() : '';
      _renderVsSeasonEps(_vsActiveSeasonIdx || 0);
    }
    var _vsActiveSeasonIdx = 0;

    async function _openVidSrcSeriesSelector(tmdbId, title, posterPath, year, rating) {
      // ── Limit 5 gratis, apre sa VIP (seri a konte kòm 1 sèl inite) ──
      if (!_checkFreeLimitGate('series_' + tmdbId, function () { _openVidSrcSeriesSelector(tmdbId, title, posterPath, year, rating); })) return;
      var oldModal = document.getElementById('vidsrcSeriesModal');
      if (oldModal) oldModal.remove();

      var imgSrc = posterPath
        ? (posterPath.startsWith('http') ? posterPath : 'https://image.tmdb.org/t/p/w342' + posterPath)
        : '';

      var modal = document.createElement('div');
      modal.id = 'vidsrcSeriesModal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.96);display:flex;flex-direction:column;align-items:center;overflow-y:auto;padding:24px 16px 40px;';

      modal.innerHTML = '<div style="width:100%;max-width:480px;">'
        + '<div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;">'
        + (imgSrc ? '<img src="' + imgSrc + '" style="width:60px;height:90px;object-fit:cover;border-radius:8px;">' : '')
        + '<div><div style="font-size:18px;font-weight:700;color:#fff;">' + title + '</div>'
        + '<div style="font-size:12px;color:#888;margin-top:4px;">' + (year||'') + '</div></div>'
        + '<button onclick="document.getElementById(\'vidsrcSeriesModal\').remove()" style="margin-left:auto;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);color:white;width:32px;height:32px;border-radius:50%;font-size:16px;cursor:pointer;flex-shrink:0;">✕</button>'
        + '</div>'
        + '<div style="display:flex;align-items:center;gap:10px;margin:6px 0 4px;">'
        + '<div style="width:3px;height:14px;background:#e50914;border-radius:2px;"></div>'
        + '<h4 style="font-size:13px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#888;margin:0;">Episòd yo</h4>'
        + '</div>'
        + '<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">'
        + '<div id="vsSeasonTabs" style="display:flex;gap:8px;overflow-x:auto;flex:1;min-width:0;scrollbar-width:none;-webkit-overflow-scrolling:touch;"></div>'
        + '<span id="vsEpCountPill" style="flex-shrink:0;background:rgba(229,9,20,0.14);color:#e50914;border:1px solid rgba(229,9,20,0.35);padding:6px 12px;border-radius:999px;font-size:11.5px;font-weight:800;">EP</span>'
        + '</div>'
        + '<div style="display:flex;gap:8px;margin-bottom:16px;">'
        + '<input id="vsEpSearchInput" type="number" placeholder="Chèche # episòd" style="flex:1;min-width:0;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);color:#fff;border-radius:10px;padding:10px 14px;font-size:13px;" oninput="_filterVsEpisodes()">'
        + '<button onclick="_filterVsEpisodes()" style="background:#e50914;color:#fff;border:none;border-radius:10px;padding:0 18px;font-weight:700;font-size:13px;cursor:pointer;">GO</button>'
        + '</div>'
        + '<div id="vsSeasonEpContainer" style="color:#aaa;text-align:center;padding:20px;">Chajman...</div>'
        + '</div>';

      document.body.appendChild(modal);

      try {
        var data = await tmdb('/tv/' + tmdbId, '');
        var seasons = (data.seasons||[]).filter(function(s){ return s.season_number > 0; });
        if (!seasons.length) {
          modal.remove();
          // Pa kite ekran an vid — montre fallback "pa nan katalòg la" olye l tonbe sou home page
          var _fbWrap2 = document.getElementById('videoModal');
          if (_fbWrap2) { _fbWrap2.style.display = 'flex'; _fbWrap2.style.flexDirection = 'column'; }
          try { document.getElementById('playerTitle').textContent = title; } catch(e) {}
          try { document.getElementById('noVideoTitle').textContent = title; } catch(e) {}
          playWithFallback(tmdbId, title, posterPath);
          return;
        }

        _vsSeasonsData = seasons;
        _vsTmdbId = tmdbId;
        _vsTitle = title;
        _vsEpFilter = '';
        _vsActiveSeasonIdx = 0;

        var tabsHtml = seasons.map(function(s, idx) {
          return '<button class="vs-season-tab" data-idx="' + idx + '" onclick="_renderVsSeasonEps(' + idx + ')" '
            + 'style="background:' + (idx===0?'#e50914':'rgba(255,255,255,0.08)') + ';color:' + (idx===0?'#fff':'rgba(255,255,255,0.5)') + ';border:none;border-radius:20px;padding:8px 20px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:background 0.2s,color 0.2s;">'
            + 'Sezon ' + s.season_number + '</button>';
        }).join('');
        var tabsEl = document.getElementById('vsSeasonTabs');
        if (tabsEl) tabsEl.innerHTML = tabsHtml;

        _renderVsSeasonEps(0);
      } catch(e) {
        var cont = document.getElementById('vsSeasonEpContainer');
        if (cont) cont.innerHTML = '<p style="color:#666;">Erè chajman sezon yo.</p>';
      }
    }

    // -- Chèn sous EPISÒD: tout embed twazyèm-pati retire (vidsrc.me, 2embed, vidsrc.to) --
    var _VIDSRC_TV_SOURCES = [];
    var _vidsrcTvIdx = 0;
    var _vidsrcTvCurrent = null; // { tmdbId, season, episode, title } — pou bouton "Lòt sous"
    var _vidsrcTvResumeSec = 0;

    function _switchCurrentVidSrcSource() {
      if (_vidsrcTvCurrent) {
        _vidsrcTvIdx++;
        _playVidSrcEpisode(_vidsrcTvCurrent.tmdbId, _vidsrcTvCurrent.season, _vidsrcTvCurrent.episode, _vidsrcTvCurrent.title);
      } else if (_vidsrcCurrentMovie) {
        _vidsrcIdx++;
        _tryVidSrc(_vidsrcCurrentMovie.movieId, _vidsrcCurrentMovie.title, _vidsrcCurrentMovie.posterPath);
      }
    }

    async function _playVidSrcEpisode(tmdbId, season, episode, title) {
      _markPlayerOpened();
      var oldModal = document.getElementById('vidsrcSeriesModal');
      if (oldModal) oldModal.remove();

      // Pa gen okenn sous embed disponib ankò => tonbe dirèk sou fallback
      if (_VIDSRC_TV_SOURCES.length === 0) {
        if (oldModal) oldModal.remove();
        // videoModal pa t janm louvri pou seri yo (sezon/episòd te nan yon lòt modal) —
        // fòk nou louvri l la anvan playWithFallback, sinon fallback la rete envizib
        // e moun nan wè paj ki dèyè a (bug: "voye m tounen sou home page").
        var _fbWrap = document.getElementById('videoModal');
        if (_fbWrap) {
          _fbWrap.style.display = 'flex';
          _fbWrap.style.flexDirection = 'column';
        }
        try { document.getElementById('playerTitle').textContent = title; } catch(e) {}
        try { document.getElementById('noVideoTitle').textContent = title; } catch(e) {}
        currentMovieData = { movieId: tmdbId, title: title, posterPath: '', year: '', rating: '' };
        playWithFallback(tmdbId, title, '');
        return;
      }

      // Si se yon nouvo episòd (diferan de dènye a), rekòmanse chèn sous la de zewo
      var isNew = !_vidsrcTvCurrent || _vidsrcTvCurrent.tmdbId != tmdbId || _vidsrcTvCurrent.season != season || _vidsrcTvCurrent.episode != episode;
      if (isNew) _vidsrcTvIdx = 0;
      if (_vidsrcTvIdx >= _VIDSRC_TV_SOURCES.length) _vidsrcTvIdx = 0; // boukle si tout sous fin eseye
      _vidsrcTvCurrent = { tmdbId: tmdbId, season: season, episode: episode, title: title };

      if (isNew) {
        _vidsrcCurrentMovie = null; // pa konfonn ak yon ansyen fim
        try { _vidsrcTvResumeSec = await getResumeSeconds(String(tmdbId) + '-s' + season + 'e' + episode); }
        catch(e) { _vidsrcTvResumeSec = 0; }
      }

      var _wasFirstTvTry = (_vidsrcTvIdx === 0);
      var url = _VIDSRC_TV_SOURCES[_vidsrcTvIdx](tmdbId, season, episode, _vidsrcTvResumeSec);
      var _thisIdx = _vidsrcTvIdx;

      var wrap = document.getElementById('videoModal') || document.getElementById('videoPlayerModal') || document.getElementById('playerOverlay');
      if (!wrap) return;
      wrap.style.display = 'flex';
      // Pa bloke scroll body a — modal la deja fixed+inset:0, li kouvri tout ekran an pou kont li.
      try { document.getElementById('switchSourceBtn').style.display = 'inline-block'; } catch(e) {}

      var video    = document.getElementById('mainVideo');
      var noScreen = document.getElementById('noVideoScreen');
      var controls = document.getElementById('playerControls');
      if (video)    video.style.display    = 'none';
      if (controls) controls.style.display = 'none';
      if (noScreen) noScreen.style.display = 'none';

      try { document.getElementById('playerTitle').textContent = title + ' — S' + season + 'E' + episode; } catch(e) {}

      ['driveFrame','driveLoader','iframeShield'].forEach(function(id) {
        var el = document.getElementById(id); if (el) el.remove();
      });

      var iframe = document.createElement('iframe');
      iframe.id  = 'driveFrame';
      iframe.src = url;
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('allow', 'autoplay; fullscreen; encrypted-media');
      // Sandbox: anpeche iframe a redirije paj la oswa louvri popup/nouvo fenèt
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-presentation allow-orientation-lock');
      iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:none;background:#000;z-index:2;';
      wrap.appendChild(iframe);

      // Si iframe pa chaje nan 8s, eseye pwochen sous otomatikman
      var tvTimer = setTimeout(function() {
        if (document.getElementById('driveFrame') === iframe && _vidsrcTvIdx === _thisIdx) {
          _vidsrcTvIdx++;
          _playVidSrcEpisode(tmdbId, season, episode, title);
        }
      }, 8000);
      iframe.onload = function() { clearTimeout(tvTimer); };

      // Bouclye pou anpeche klike sou iframe voye moun sou lòt sit (popunder/redirect)
      // Re-aparèt otomatikman apre chak tap, pou iframe a pa janm gen yon fenèt san limit
      var shield = document.createElement('div');
      shield.id = 'iframeShield';
      shield.style.cssText = 'position:absolute;inset:0;z-index:3;cursor:pointer;';
      shield.title = 'Klike pou jwe videyo a';
      shield.onclick = function() {
        shield.style.display = 'none';
        clearTimeout(shield._rearmTimer);
        shield._rearmTimer = setTimeout(function() {
          if (document.body.contains(shield)) shield.style.display = 'block';
        }, 700);
      };
      wrap.appendChild(shield);
      if (_wasFirstTvTry && _vidsrcTvResumeSec > 0) _showResumeToast(_vidsrcTvResumeSec);

      // Kalkile/planifye kat "Pwochen Episòd" la pou episòd sa a
      _scheduleUpNext(tmdbId, season, episode, title);
    }

    async function openVidsrcSeries(tmdbId, title, posterPath, year, rating) {
      // ── Auth gate dezaktive tanporèman (kreyasyon kont pa obligatwa) ──

      // ── 0. Chèche match lokal pa ID oswa pa titre AVAN montre "pas dans notre catalogue" ──
      // (Sa rezoud ka kote TMDB klase yon fim DOBERTO EXCLUSIVE kòm 'tv' pa erè)
      let _localSeriesMatch = LOCAL_VIDEOS.find(v =>
        String(v.driveId) === String(tmdbId) ||
        String(v.archiveId) === String(tmdbId) ||
        String(v.youtubeId) === String(tmdbId) ||
        String(v.id) === String(tmdbId) ||
        String(v.vimeoId) === String(tmdbId) ||
        String(v.tmdbId) === String(tmdbId)
      );
      if (!_localSeriesMatch && title) {
        const _normalize = s => (s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
        const _searchKey = _normalize(title).slice(0, 10);
        _localSeriesMatch = LOCAL_VIDEOS.find(v => {
          const vKey = _normalize(v.title);
          return vKey.includes(_searchKey) || _searchKey.includes(vKey.slice(0,10));
        });
      }
      if (_localSeriesMatch) {
        if (_localSeriesMatch.type === 'tv' && _localSeriesMatch.seasons) {
          openSeriesPage(_localSeriesMatch.id);
        } else if (_localSeriesMatch.sourceType === 'vimeo' && _localSeriesMatch.vimeoId) {
          openPlayer(_localSeriesMatch.id, _localSeriesMatch.title, posterPath, year, rating);
        } else if (_localSeriesMatch.sourceType === 'archive' && _localSeriesMatch.archiveId) {
          openPlayer(_localSeriesMatch.id, _localSeriesMatch.title, posterPath, year, rating);
        } else if (_localSeriesMatch.sourceType === 'youtube' && _localSeriesMatch.youtubeId) {
          openPlayer(_localSeriesMatch.id, _localSeriesMatch.title, posterPath, year, rating);
        } else if (_localSeriesMatch.driveId) {
          openPlayer(_localSeriesMatch.id, _localSeriesMatch.title, posterPath, year, rating);
        }
        return;
      }

      // TMDB series — eseye chèn sous anvan montre modal "Pa nan katalòg la"
      if (tmdbId && /^\d+$/.test(String(tmdbId))) {
        // Chaje seksyon choix sezon/episod via VidSrc
        _openVidSrcSeriesSelector(tmdbId, title, posterPath, year, rating);
        return;
      }

      var oldModal = document.getElementById('vidsrcSeriesModal');
      if (oldModal) oldModal.remove();

      var imgSrc = posterPath
        ? (posterPath.startsWith('http') ? posterPath : 'https://image.tmdb.org/t/p/w500' + posterPath)
        : '';

      var modal = document.createElement('div');
      modal.id = 'vidsrcSeriesModal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.94);display:flex;align-items:center;justify-content:center;padding:24px;';

      var posterHtml = imgSrc
        ? '<img src="' + imgSrc + '" style="width:120px;height:180px;object-fit:cover;border-radius:10px;margin-bottom:20px;box-shadow:0 12px 40px rgba(0,0,0,0.8)">'
        : '';

      modal.innerHTML = '<div style="max-width:340px;width:100%;text-align:center">'
        + posterHtml
        + '<h2 style="color:white;font-family:\'Bebas Neue\',sans-serif;font-size:26px;margin:0 0 8px">' + title + '</h2>'
        + '<p style="color:rgba(255,255,255,0.4);font-size:13px;line-height:1.6;margin:0 0 24px">Vous serez averti(e) lorsque le film sera disponible sur le serveur. Veuillez activer les notifications.</p>'
        + '<div id="notifyBlock" style="width:100%;margin:0 auto 20px">'
        + '<button id="notifyBtn" onclick="dobNotifyMeClick()" style="display:flex;align-items:center;justify-content:center;gap:8px;'
        + 'width:100%;background:rgba(229,9,20,0.12);border:1px solid rgba(229,9,20,0.35);'
        + 'color:#ff4757;padding:13px 18px;border-radius:8px;font-family:\'DM Sans\',sans-serif;'
        + 'font-size:13px;font-weight:700;cursor:pointer;transition:background 0.2s">'
        + '<span id="notifyBtnIcon">\ud83d\udd14</span><span id="notifyBtnText">Notifie-moi quand ce titre sera disponible</span>'
        + '</button>'
        + '<div id="notifyForm" style="display:none;gap:8px;margin-top:10px">'
        + '<input id="notifyEmailInput" type="email" placeholder="Votre email" onkeydown="if(event.key===\'Enter\')dobSubmitNotifyRequest()" style="flex:1;min-width:0;'
        + 'background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.15);color:white;'
        + 'padding:11px 14px;border-radius:8px;font-family:\'DM Sans\',sans-serif;font-size:13px;outline:none">'
        + '<button id="notifySubmitBtn" onclick="dobSubmitNotifyRequest()" style="background:#e50914;border:none;'
        + 'color:white;padding:0 18px;border-radius:8px;font-family:\'DM Sans\',sans-serif;'
        + 'font-size:14px;font-weight:700;cursor:pointer;flex-shrink:0">\u2192</button>'
        + '</div>'
        + '<p id="notifyMsg" style="display:none;font-size:12px;margin-top:8px;line-height:1.5"></p>'
        + '</div>'
        + '<button onclick="document.getElementById(\'vidsrcSeriesModal\').remove()"'
        + ' style="background:none;border:1px solid rgba(255,255,255,0.15);color:rgba(255,255,255,0.5);'
        + 'padding:10px 24px;border-radius:6px;font-family:\'DM Sans\',sans-serif;font-size:13px;cursor:pointer">'
        + 'Retour</button>'
        + '</div>';

      document.body.appendChild(modal);
      _dobResetNotifyUI(tmdbId, title, posterPath);
      modal.addEventListener('click', function(e) { if (e.target === modal) modal.remove(); });
    }

    async function _openVidsrcSeriesDirect(tmdbId, title, posterPath, year, rating) {
      return openVidsrcSeries(tmdbId, title, posterPath, year, rating);
    }

    // ── "Pwochen Episòd" otomatik ──────────────────────────────────
    // Nòt: episòd yo jwe nan yon iframe tyès-pati (vidsrc), donk nou pa ka
    // "koute" evènman "fini" video a tankou yon <video> nòmal. Nou estime
    // lè episòd la ap fini epi nou montre yon kat "Pwochen Episòd" pro,
    // ki jwe otomatikman apre yon ti kontdaoun — plis yon pil toujou
    // vizib pou moun ka pase pi vit si l vle.
    var EP_ESTIMATED_SEC = 24 * 60;    // estimasyon dire mwayen yon episòd
    var MOVIE_ESTIMATED_SEC = 95 * 60; // estimasyon dire mwayen yon fim
    var UP_NEXT_LEAD_SEC  = 40;     // kat la parèt 40s anvan fen estime a
    var _upNextTimer = null;

    function _clearUpNext() {
      clearTimeout(_upNextTimer);
      _upNextTimer = null;
      var el = document.getElementById('upNextCard');
      if (el) el.remove();
      var pill = document.getElementById('upNextPill');
      if (pill) pill.remove();
    }

    function _safeCall(fn) {
      try { fn(); } catch (e) { console.error('Erè "Pwochen Episòd/Fim":', e); }
    }

    function _getNextVsEpisode(season, episode) {
      if (!_vsSeasonsData) return null;
      var sIdx = -1;
      for (var i = 0; i < _vsSeasonsData.length; i++) {
        if (_vsSeasonsData[i].season_number === season) { sIdx = i; break; }
      }
      if (sIdx === -1) return null;
      var cur = _vsSeasonsData[sIdx];
      if (episode < cur.episode_count) {
        return { season: season, episode: episode + 1 };
      }
      var next = _vsSeasonsData[sIdx + 1];
      if (next) return { season: next.season_number, episode: 1 };
      return null;
    }

    function _goToNextEpisode(tmdbId, season, episode, title) {
      _clearUpNext();
      _playVidSrcEpisode(tmdbId, season, episode, title);
    }

    function _showUpNextCard(label, sublabel, onPlay) {
      if (document.getElementById('upNextCard')) return;
      // Retire pil la — kat la ranplase l, pou yo pa chita sou menm kote a
      var oldPill = document.getElementById('upNextPill');
      if (oldPill) oldPill.remove();

      var card = document.createElement('div');
      card.id = 'upNextCard';
      card.style.cssText = 'position:absolute;right:16px;bottom:90px;z-index:20;background:rgba(20,20,20,0.96);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:14px;width:230px;box-shadow:0 12px 32px rgba(0,0,0,0.6);font-family:\'DM Sans\',sans-serif;pointer-events:auto;';
      card.innerHTML =
        '<div style="color:rgba(255,255,255,0.5);font-size:11px;font-weight:700;letter-spacing:0.5px;margin-bottom:6px">' + label + '</div>'
        + '<div style="color:#fff;font-size:14px;font-weight:700;margin-bottom:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + sublabel + '</div>'
        + '<div style="display:flex;gap:8px">'
        + '<button type="button" id="upNextPlayBtn" style="flex:1;background:#e50914;color:#fff;border:none;border-radius:6px;padding:9px 0;font-weight:700;font-size:12px;cursor:pointer">Jwe (<span id="upNextCountdown">10</span>s)</button>'
        + '<button type="button" id="upNextCancelBtn" style="background:rgba(255,255,255,0.1);color:#fff;border:none;border-radius:6px;padding:9px 12px;font-weight:600;font-size:12px;cursor:pointer">✕</button>'
        + '</div>';
      var wrap = document.getElementById('videoModal') || document.getElementById('videoPlayerModal') || document.getElementById('playerOverlay');
      if (wrap) wrap.appendChild(card);

      var left = 10;
      var cd = setInterval(function () {
        left--;
        var el = document.getElementById('upNextCountdown');
        if (!el) { clearInterval(cd); return; }
        if (left <= 0) {
          clearInterval(cd);
          _clearUpNext();
          _safeCall(onPlay);
        } else {
          el.textContent = left;
        }
      }, 1000);

      var playBtn = document.getElementById('upNextPlayBtn');
      if (playBtn) playBtn.onclick = function (e) { if (e) { e.preventDefault(); e.stopPropagation(); } clearInterval(cd); _clearUpNext(); _safeCall(onPlay); };
      var cancelBtn = document.getElementById('upNextCancelBtn');
      if (cancelBtn) cancelBtn.onclick = function (e) { if (e) { e.preventDefault(); e.stopPropagation(); } clearInterval(cd); card.remove(); };
    }

    // Motè jenerik: planifye pil + kat "pwochen" apre yon estimasyon tan
    function _scheduleUpNextGeneric(pillLabel, cardLabel, cardSublabel, estimatedSec, onPlay) {
      _clearUpNext();

      var pill = document.createElement('button');
      pill.type = 'button';
      pill.id = 'upNextPill';
      pill.textContent = pillLabel;
      // Kwen anba-dwat, byen lwen bawo tèt la (audio/CC/cast/fèmen), pou pa gen okenn chevochman
      pill.style.cssText = 'position:absolute;right:16px;bottom:16px;z-index:20;background:rgba(20,20,20,0.85);color:#fff;border:1px solid rgba(255,255,255,0.15);border-radius:20px;padding:8px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:\'DM Sans\',sans-serif;pointer-events:auto;';
      pill.onclick = function (e) { if (e) { e.preventDefault(); e.stopPropagation(); } _clearUpNext(); _safeCall(onPlay); };
      var wrap = document.getElementById('videoModal') || document.getElementById('videoPlayerModal') || document.getElementById('playerOverlay');
      if (wrap) wrap.appendChild(pill);

      _upNextTimer = setTimeout(function () {
        _safeCall(function () {
          _showUpNextCard(cardLabel, cardSublabel, onPlay);
        });
      }, Math.max(5, estimatedSec - UP_NEXT_LEAD_SEC) * 1000);
    }

    function _scheduleUpNext(tmdbId, season, episode, title) {
      var next = _getNextVsEpisode(season, episode);
      if (!next) return;
      _scheduleUpNextGeneric(
        'Pwochen Episòd ▶',
        'PWOCHEN EPISÒD',
        'S' + next.season + 'E' + next.episode + ' — ' + title,
        EP_ESTIMATED_SEC,
        function () { _playVidSrcEpisode(tmdbId, next.season, next.episode, title); }
      );
    }

    // ── Menm sistèm nan, men pou episòd fim/seri OU menm te upload yo (LOCAL_VIDEOS) ──
    function _getNextLocalEpisode(seriesId, seasonNum, epNum) {
      var series = LOCAL_VIDEOS.find(function (v) { return v.id === seriesId; });
      if (!series || !series.seasons) return null;
      var sIdx = -1;
      for (var i = 0; i < series.seasons.length; i++) {
        if (series.seasons[i].season === seasonNum) { sIdx = i; break; }
      }
      if (sIdx === -1) return null;
      var curSeason = series.seasons[sIdx];
      var epIdx = curSeason.episodes.findIndex(function (e) { return (e.episode ?? e.ep) === epNum; });
      if (epIdx === -1) return null;
      if (epIdx + 1 < curSeason.episodes.length) {
        return { season: seasonNum, episode: curSeason.episodes[epIdx + 1] };
      }
      var nextSeason = series.seasons[sIdx + 1];
      if (nextSeason && nextSeason.episodes && nextSeason.episodes.length) {
        return { season: nextSeason.season, episode: nextSeason.episodes[0] };
      }
      return null;
    }

    function _scheduleUpNextLocalEpisode(seriesId, seasonNum, epNum) {
      var series = LOCAL_VIDEOS.find(function (v) { return v.id === seriesId; });
      if (!series) return;
      var next = _getNextLocalEpisode(seriesId, seasonNum, epNum);
      if (!next) return;
      var e = next.episode;
      var nEpNum = e.episode ?? e.ep ?? '';
      var sourceType = e.vimeoId ? 'vimeo' : (e.archiveId ? 'archive' : (e.youtubeId ? 'youtube' : (e.magnetURI ? 'webtorrent' : 'drive')));
      var mediaId    = e.vimeoId || e.archiveId || e.youtubeId || e.magnetURI || e.driveId || '';
      var epTitle = series.title + ' S' + next.season + 'E' + nEpNum;
      _scheduleUpNextGeneric(
        'Pwochen Episòd ▶',
        'PWOCHEN EPISÒD',
        'S' + next.season + 'E' + nEpNum + ' — ' + (e.title || series.title),
        EP_ESTIMATED_SEC,
        function () { playSeriesEp(mediaId, epTitle, series.poster, series.year, series.rating, sourceType, seriesId, next.season, nEpNum); }
      );
    }

    // ── Fim ou upload yo (pa seri): sijere pwochen fim nan katalòg la ──
    function _getNextLocalMovie(movieId) {
      var pool = LOCAL_VIDEOS.filter(function (v) { return v.type !== 'tv' && !v.seasons; });
      var idx = pool.findIndex(function (v) { return v.id === movieId; });
      if (idx === -1 || pool.length < 2) return null;
      return pool[(idx + 1) % pool.length];
    }

    function _scheduleUpNextLocalMovie(movieId) {
      var next = _getNextLocalMovie(movieId);
      if (!next) return;
      _scheduleUpNextGeneric(
        'Pwochen Fim ▶',
        'PWOCHEN FIM',
        next.title,
        MOVIE_ESTIMATED_SEC,
        function () { openPlayer(next.id, next.title, next.poster, next.year, next.rating); }
      );
    }

    function playVidsrcEp(tmdbId, season, episode, epTitle, seriesTitle, poster) {
      // Anvan: fonksyon sa a te inyore season/episode e li te jis re-louvri
      // seleksyonè sezon an (openVidsrcSeries) — sa fè klike sou yon epizòd
      // pa janm jwe anyen. Kounye a li jwe epizòd la dirèkteman.
      _playVidSrcEpisode(tmdbId, season, episode, seriesTitle || epTitle);
    }



    // ── TMDB CONTENT → "Voir sur" modal (pas de VidSrc) ──
    function playWithFallback(movieId, title, posterPath) {
      var video    = document.getElementById('mainVideo');
      var noScreen = document.getElementById('noVideoScreen');
      var controls = document.getElementById('playerControls');

      ['driveFrame','driveLoader','iframeShield'].forEach(function(id) {
        var el = document.getElementById(id); if (el) el.remove();
      });

      video.style.display    = 'none';
      controls.style.display = 'none';

      // Retabli kontni fallback la (ka te kache pandan rechèch FHF — Opsyon C)
      var searchingEl = document.getElementById('noVideoSearching');
      var fallbackEl  = document.getElementById('noVideoFallbackContent');
      if (searchingEl) searchingEl.style.display = 'none';
      if (fallbackEl)  fallbackEl.style.display  = 'block';

      // Mete poster
      var imgSrc = posterPath
        ? (posterPath.startsWith('http') ? posterPath : 'https://image.tmdb.org/t/p/w342' + posterPath)
        : '';
      var posterEl = document.getElementById('playerPoster');
      if (posterEl) {
        posterEl.innerHTML = imgSrc
          ? '<img src="' + imgSrc + '" style="width:100%;height:100%;object-fit:cover">'
          : '';
      }

      _dobResetNotifyUI(movieId, title, posterPath);

      noScreen.style.display = 'flex';
    }

    // ── Rezève / "Notifie-moi" pou tit ki poko disponib ──
    var _notifyItem = null;
    function _dobNotifyKey(id) { return 'dob_notify_' + id; }

    function _dobResetNotifyUI(movieId, title, posterPath) {
      _notifyItem = { id: movieId, title: title, poster: posterPath };
      var btn     = document.getElementById('notifyBtn');
      var btnIcon = document.getElementById('notifyBtnIcon');
      var btnText = document.getElementById('notifyBtnText');
      var form    = document.getElementById('notifyForm');
      var msg     = document.getElementById('notifyMsg');
      if (!btn) return;

      var isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
      if (form) form.style.display = 'none';
      if (msg)  msg.style.display  = 'none';
      btn.disabled = false;
      btn.style.opacity = '1';
      btn.style.cursor = 'pointer';

      if (localStorage.getItem(_dobNotifyKey(movieId))) {
        if (btnIcon) btnIcon.textContent = '✓';
        if (btnText) btnText.textContent = isEn ? "We'll notify you when it's available" : 'Vous serez notifié(e) dès sa disponibilité';
        btn.disabled = true;
        btn.style.opacity = '0.6';
        btn.style.cursor = 'default';
      } else {
        if (btnIcon) btnIcon.textContent = '🔔';
        if (btnText) btnText.textContent = isEn ? 'Notify me when available' : 'Notifie-moi quand ce titre sera disponible';
      }
    }

    function dobNotifyMeClick() {
      if (!_notifyItem) return;
      var user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (user && user.email) {
        dobSubmitNotifyRequest(user.email);
      } else {
        var form = document.getElementById('notifyForm');
        if (form) {
          form.style.display = 'flex';
          var inp = document.getElementById('notifyEmailInput');
          if (inp) inp.focus();
        }
      }
    }

    async function dobSubmitNotifyRequest(emailArg) {
      if (!_notifyItem) return;
      var isEn  = (typeof currentLang !== 'undefined' && currentLang === 'en');
      var input = document.getElementById('notifyEmailInput');
      var email = (emailArg || (input ? input.value : '')).trim().toLowerCase();
      var msg   = document.getElementById('notifyMsg');
      var submitBtn = document.getElementById('notifySubmitBtn');

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (msg) { msg.style.display = 'block'; msg.style.color = '#ff4757'; msg.textContent = isEn ? 'Invalid email address' : 'Adresse email invalide'; }
        return;
      }

      if (submitBtn) submitBtn.disabled = true;

      try {
        if (typeof SUPABASE_URL === 'undefined' || typeof SUPABASE_KEY === 'undefined') throw new Error('no-supabase');
        await fetch(SUPABASE_URL + '/rest/v1/title_requests', {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_KEY,
            'Authorization': 'Bearer ' + SUPABASE_KEY,
            'Content-Type': 'application/json',
            'Prefer': 'resolution=ignore-duplicates,return=minimal'
          },
          body: JSON.stringify({
            tmdb_id: String(_notifyItem.id || ''),
            title:   _notifyItem.title || '',
            poster:  _notifyItem.poster || '',
            email:   email,
            lang:    (typeof currentLang !== 'undefined' ? currentLang : 'fr')
          })
        });

        localStorage.setItem(_dobNotifyKey(_notifyItem.id), '1');
        _dobResetNotifyUI(_notifyItem.id, _notifyItem.title, _notifyItem.poster);
        var form = document.getElementById('notifyForm'); if (form) form.style.display = 'none';
        if (msg) {
          msg.style.display = 'block'; msg.style.color = '#2ecc71';
          msg.textContent = isEn
            ? "✓ Request saved! We'll email you as soon as this title is available."
            : '✓ Demande enregistrée ! Vous recevrez un email dès que ce titre sera disponible.';
        }
        if (typeof showToast === 'function') showToast('🔔 ' + (isEn ? 'You will be notified' : 'Vous serez notifié(e)'));
      } catch (e) {
        if (msg) { msg.style.display = 'block'; msg.style.color = '#ff4757'; msg.textContent = isEn ? 'Something went wrong, try again.' : 'Une erreur est survenue, réessayez.'; }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    }

    function playEmbed(embedUrl, title, isYoutube) {
      const video    = document.getElementById('mainVideo');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');

      video.style.display = 'none';
      noScreen.style.display = 'none';
      controls.style.display = 'none';

      const oldFrame = document.getElementById('driveFrame');
      if (oldFrame) oldFrame.remove();
      const oldLoader = document.getElementById('driveLoader');
      if (oldLoader) oldLoader.remove();
      const oldShield = document.getElementById('iframeShield');
      if (oldShield) oldShield.remove();
      const oldYtBtn = document.getElementById('ytOpenExternalBtn');
      if (oldYtBtn) oldYtBtn.remove();

      // ── Montre ad anvan kòmanse video a (sistèm Adsterra egzistan, 5s) ──
      showAdOverlay(() => {
        _createEmbedIframe(embedUrl, title, isYoutube);
      });
    }

    // Pandan kèk segonn apre yon videyo YouTube kòmanse, YouTube afiche pwòp
    // kat tit li (tit + chèn) anndan iframe la — sa a chevoche ak header pa nou
    // (playerTitle/FR/CC/Fermer) paske toude poze nan menm kwen anlè a.
    // Nou pa ka retire kat YouTube a (li anndan iframe cross-origin, modestbranding
    // pa kache l ankò depi 2018), donk nou kache header pa nou pandan ~4s
    // epi nou fè l parèt tounen ak yon fade.
    function _fadeHeaderForYoutubeIntro() {
      const bar = document.getElementById('playerHeaderBar');
      if (!bar) return;
      bar.style.opacity = '0';
      clearTimeout(bar._fadeBackTimer);
      bar._fadeBackTimer = setTimeout(() => { bar.style.opacity = '1'; }, 4000);
    }

    function _createEmbedIframe(embedUrl, title, isYoutube) {
      if (isYoutube) {
        _fadeHeaderForYoutubeIntro();
      } else {
        const bar = document.getElementById('playerHeaderBar');
        if (bar) { clearTimeout(bar._fadeBackTimer); bar.style.opacity = '1'; }
      }
      const video = document.getElementById('mainVideo');
      const playerArea = video.parentElement;
      const iframe = document.createElement('iframe');
      iframe.id = 'driveFrame';
      iframe.src = embedUrl;
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.style.cssText = `width:100%;height:100%;border:none;position:absolute;inset:0;background:#000;`;
      playerArea.appendChild(iframe);

      // Bouclye pou anpeche klike sou iframe voye moun sou lòt sit
      const shield = document.createElement('div');
      shield.id = 'iframeShield';
      shield.style.cssText = 'position:absolute;inset:0;z-index:3;cursor:pointer;';
      shield.title = 'Cliquez pour interagir avec la vidéo';
      shield.onclick = function() { shield.remove(); }; // retire shield lè moun klike pou jwe
      playerArea.appendChild(shield);

      const loader = document.createElement('div');
      loader.id = 'driveLoader';
      loader.style.cssText = `position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#000;z-index:5;pointer-events:none;transition:opacity 0.3s;`;
      loader.innerHTML = `
        <div style="width:48px;height:48px;border:3px solid #333;border-top-color:#e50914;border-radius:50%;animation:spin 0.8s linear infinite;margin-bottom:16px"></div>
        <p style="color:#888;font-size:14px">Chargement de "${title}"…</p>`;
      playerArea.appendChild(loader);

      // Ajoute spin animation si pa la
      if (!document.getElementById('spinStyle')) {
        const s = document.createElement('style');
        s.id = 'spinStyle';
        s.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
        document.head.appendChild(s);
      }

      // ── Rekòmanse kote ou te rete (best-effort, API ofisyèl YouTube/Vimeo) ──
      const _embedMovieId = (typeof currentMovieData !== 'undefined' && currentMovieData) ? currentMovieData.movieId : null;
      if (isYoutube) {
        _ytSetupResumeTracking(iframe, _embedMovieId);
      } else if (/player\.vimeo\.com/.test(embedUrl)) {
        _vimeoSetupResumeTracking(iframe, _embedMovieId);
      }

      // Detekte si Vimeo videyo a aksesib ouswa privé
      let loaded = false;
      iframe.onload = () => {
        loaded = true;
        const l = document.getElementById('driveLoader');
        if (l) { l.style.opacity='0'; setTimeout(()=>{ if(l.parentElement) l.remove(); }, 300); }
      };

      // Si pa chaje nan 8 segonn, montre mesaj erè
      setTimeout(() => {
        if (!loaded) {
          const l = document.getElementById('driveLoader');
          if (l) l.remove();
          // Verifye si iframe a gen kontneu (Vimeo privé retounen blank page)
        }
      }, 8000);
    }

    function playGoogleDrive(driveId, title, posterPath) {
      const video    = document.getElementById('mainVideo');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');
      const embedUrl = getDriveEmbedUrl(driveId);

      // Itilize iframe pou Google Drive (pi fiab pase <video> dirèk)
      video.style.display = 'none';
      noScreen.style.display = 'none';
      controls.style.display = 'none';

      // Retire vye iframe si genyen
      const oldFrame = document.getElementById('driveFrame');
      if (oldFrame) oldFrame.remove();

      const playerArea = video.parentElement;
      const iframe = document.createElement('iframe');
      iframe.id = 'driveFrame';
      iframe.src = embedUrl;
      iframe.allow = 'autoplay; fullscreen';
      iframe.allowFullscreen = true;
      iframe.style.cssText = `
        width:100%; height:100%; border:none;
        position:absolute; inset:0; background:#000;
      `;
      playerArea.appendChild(iframe);

      // Montre loading indicator
      const loader = document.createElement('div');
      loader.id = 'driveLoader';
      loader.style.cssText = `
        position:absolute; inset:0; display:flex; flex-direction:column;
        align-items:center; justify-content:center; background:#000; z-index:5;
        pointer-events:none;
      `;
      loader.innerHTML = `
        <div style="width:48px;height:48px;border:3px solid #333;border-top-color:#e50914;
          border-radius:50%;animation:spin 0.8s linear infinite;margin-bottom:16px"></div>
        <p style="color:#888;font-size:14px">Chargement de "${title}"…</p>`;
      playerArea.appendChild(loader);

      iframe.onload = () => {
        const l = document.getElementById('driveLoader');
        if (l) { l.style.opacity='0'; setTimeout(()=>l.remove(), 300); }
      };

      // Ajoute spin animation si pa la
      if (!document.getElementById('spinStyle')) {
        const s = document.createElement('style');
        s.id = 'spinStyle';
        s.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
        document.head.appendChild(s);
      }
    }

    // ── WEBTORRENT PLAYER (jwe magnet link dirèkteman nan navigatè a, san backend) ──
    var _wtClient = null;

    function _ensureWebTorrentLoaded(callback) {
      if (window.WebTorrent) { callback(); return; }
      const existing = document.getElementById('webtorrentScript');
      if (existing) {
        existing.addEventListener('load', callback, { once: true });
        existing.addEventListener('error', () => _webtorrentError(), { once: true });
        return;
      }
      const s = document.createElement('script');
      s.id = 'webtorrentScript';
      s.src = 'https://cdn.jsdelivr.net/npm/webtorrent@2.1.0/dist/webtorrent.min.js';
      s.onload = callback;
      s.onerror = function() {
        console.error('Pa kapab chaje librairi WebTorrent la.');
        _webtorrentError();
      };
      document.head.appendChild(s);
    }

    function playTorrent(magnetURI, title) {
      const video    = document.getElementById('mainVideo');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');

      ['driveFrame', 'driveLoader', 'iframeShield', 'webtorrentLoader', 'ytOpenExternalBtn'].forEach(function(id) {
        const el = document.getElementById(id); if (el) el.remove();
      });

      // Detache ansyen torrent/HLS si genyen (chanjman fim)
      if (video._currentTorrent) {
        try { video._currentTorrent.destroy(); } catch(e) {}
        video._currentTorrent = null;
      }
      if (video._hlsInstance) {
        try { video._hlsInstance.destroy(); } catch(e) {}
        video._hlsInstance = null;
      }

      noScreen.style.display = 'none';
      video.style.display    = 'none'; // kache video a jiskaske premye done yo rive
      controls.style.display = 'none';

      _showWebtorrentLoader(title);
      let _started = false;

      _ensureWebTorrentLoaded(function() {
        try {
          if (!_wtClient) {
            _wtClient = new WebTorrent();
            _wtClient.on('error', function(err) {
              console.error('Erè WebTorrent client:', err);
              if (!_started) _webtorrentError(title);
            });
          }

          _wtClient.add(magnetURI, function(torrent) {
            video._currentTorrent = torrent;

            // Chwazi pi gwo fichye videyo nan torrent la (fim konplè a)
            const file = torrent.files
              .filter(function(f) { return /\.(mp4|webm|mkv|m4v|mov)$/i.test(f.name); })
              .sort(function(a, b) { return b.length - a.length; })[0] || torrent.files[0];

            if (!file) { _webtorrentError(title); return; }

            file.renderTo(video, { autoplay: true, controls: false }, function(err) {
              if (err) {
                console.error('Erè WebTorrent renderTo:', err);
                if (!_started) _webtorrentError(title);
                return;
              }
              _started = true;
              _hideWebtorrentLoader();
              video.style.display    = 'block';
              controls.style.display = 'flex';
              video.play().catch(function() {});
              _attachResumeTracking(video, String((currentMovieData && currentMovieData.movieId) || ''));
            });

            const _wtInterval = setInterval(function() {
              if (!document.getElementById('webtorrentLoader')) { clearInterval(_wtInterval); return; }
              _updateWebtorrentLoader(torrent);
            }, 1000);

            torrent.on('error', function(err) {
              console.error('Erè torrent:', err);
              if (!_started) _webtorrentError(title);
            });
          });
        } catch(e) {
          console.error('Erè pandan lansman WebTorrent:', e);
          _webtorrentError(title);
        }
      });

      // Si pa gen okenn pè/seed WebRTC ki reponn nan 25s → tonbe sou fallback
      setTimeout(function() {
        if (!_started) _webtorrentError(title);
      }, 25000);
    }

    function _showWebtorrentLoader(title) {
      const video = document.getElementById('mainVideo');
      const playerArea = video.parentElement;
      const old = document.getElementById('webtorrentLoader');
      if (old) old.remove();
      const loader = document.createElement('div');
      loader.id = 'webtorrentLoader';
      loader.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#000;z-index:5;text-align:center;padding:20px;';
      loader.innerHTML = `
        <div style="width:48px;height:48px;border:3px solid #333;border-top-color:#e50914;border-radius:50%;animation:spin 0.8s linear infinite;margin-bottom:16px"></div>
        <p style="color:#fff;font-size:14px;font-weight:600;margin:0 0 4px">${title || ''}</p>
        <p id="webtorrentStatus" style="color:#888;font-size:13px;margin:0">${currentLang==='en' ? 'Connecting to peers…' : 'Connexion aux pairs…'}</p>`;
      playerArea.appendChild(loader);
      if (!document.getElementById('spinStyle')) {
        const s = document.createElement('style');
        s.id = 'spinStyle';
        s.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
        document.head.appendChild(s);
      }
    }

    function _updateWebtorrentLoader(torrent) {
      const statusEl = document.getElementById('webtorrentStatus');
      if (!statusEl) return;
      const pct   = Math.floor((torrent.progress || 0) * 100);
      const speed = ((torrent.downloadSpeed || 0) / 1024 / 1024).toFixed(2);
      statusEl.textContent = currentLang==='en' ? `${torrent.numPeers} peers · ${pct}% · ${speed} MB/s` : `${torrent.numPeers} pairs · ${pct}% · ${speed} Mo/s`;
    }

    function _hideWebtorrentLoader() {
      const l = document.getElementById('webtorrentLoader');
      if (l) l.remove();
    }

    function _webtorrentError(title) {
      _hideWebtorrentLoader();
      try {
        playWithFallback(
          currentMovieData && currentMovieData.movieId,
          title || (currentMovieData && currentMovieData.title),
          currentMovieData && currentMovieData.posterPath
        );
      } catch(e) {}
    }
    // ─────────────────────────────────────────────────────────────

    function playDemo() {
      const video    = document.getElementById('mainVideo');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');
      const oldFrame = document.getElementById('driveFrame');
      if (oldFrame) oldFrame.remove();

      document.getElementById('videoSource').src = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
      video.load();
      video.style.display = 'block';
      noScreen.style.display = 'none';
      controls.style.display = 'flex';
      video.play();
      _attachResumeTracking(video, String(currentMovieData?.movieId || ''));
    }

    // ─── SOVE PWOGRESYON GADE (an pousantaj + an segond, pou rekòmanse egzak) ───
    // Sèvi ak yon "upsert" (POST + merge-duplicates) olye yon PATCH sèl: konsa liy lan
    // kreye otomatikman menm si l pa t egziste deja (sitou pou episòd seri, ki pa gen
    // yon liy 'watch_history' kreye davans tankou fim yo).
    // `extra` (opsyonèl) = { movie_type, movie_title, poster_path } — sèvi lè n ap
    // kreye yon nouvo liy (ex: pou yon episòd) pou n pa vyole kolòn obligatwa yo.
    async function saveWatchProgress(movieId, pct, currentTimeSec, durationSec, extra) {
      if (!movieId) return;
      const secs = Math.floor(currentTimeSec || 0);
      const dur  = Math.floor(durationSec || 0);
      // Mete ajou localStorage
      let hist = JSON.parse(localStorage.getItem('dob_history') || '[]');
      const idx = hist.findIndex(h => String(h.id) === String(movieId));
      if (idx !== -1) {
        hist[idx].watchPercent = pct;
        if (secs > 0) hist[idx].watchSeconds = secs;
        if (dur  > 0) hist[idx].durationSeconds = dur;
        localStorage.setItem('dob_history', JSON.stringify(hist));
      }
      if (secs > 0) window._dobResumeCache[String(movieId)] = secs;
      // Mete ajou Supabase
      const token = getToken();
      const user  = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (!token || !user.email) return;
      try {
        const body = {
          user_email : user.email,
          movie_id   : String(movieId),
          watch_percent: pct,
          watched_at : new Date().toISOString(),
        };
        if (secs > 0) body.watch_seconds = secs;
        if (dur  > 0) body.duration_seconds = dur;
        if (extra && extra.movie_type)  body.movie_type  = extra.movie_type;
        if (extra && extra.movie_title) body.movie_title = extra.movie_title;
        body.poster_path = (extra && extra.poster_path) || '';
        await fetch(`${SUPABASE_URL}/rest/v1/watch_history`, {
          method: 'POST',
          headers: {
            'apikey'       : SUPABASE_KEY,
            'Authorization': 'Bearer ' + token,
            'Content-Type' : 'application/json',
            'Prefer'       : 'resolution=merge-duplicates,return=minimal',
          },
          body: JSON.stringify(body)
        });
      } catch(e) {}
    }

    // ─── REKÒMANSE KOTE OU TE RETE — jwenn pozisyon an segond ───
    // 1) Kach memwa (pi rapid, deja chaje pandan sesyon an)
    // 2) localStorage (fonksyone menm san koneksyon)
    // 3) Supabase (pèmèt rekòmanse menm sou yon lòt aparèy)
    window._dobResumeCache = window._dobResumeCache || {};

    async function getResumeSeconds(movieId) {
      if (!movieId) return 0;
      const key = String(movieId);
      if (window._dobResumeCache[key] !== undefined) return window._dobResumeCache[key];

      let sec = 0;
      try {
        const hist = JSON.parse(localStorage.getItem('dob_history') || '[]');
        const row = hist.find(h => String(h.id) === key);
        if (row && row.watchSeconds && row.durationSeconds) {
          const p = row.watchSeconds / row.durationSeconds;
          if (p > 0.02 && p < 0.95) sec = row.watchSeconds;
        }
      } catch(e) {}

      const token = getToken();
      const user  = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (token && user.email) {
        try {
          const rows = await fetch(
            `${SUPABASE_URL}/rest/v1/watch_history?user_email=eq.${encodeURIComponent(user.email)}&movie_id=eq.${encodeURIComponent(key)}&select=watch_seconds,duration_seconds&limit=1`,
            { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + token } }
          ).then(r => r.json());
          if (Array.isArray(rows) && rows[0] && rows[0].watch_seconds && rows[0].duration_seconds) {
            const p2 = rows[0].watch_seconds / rows[0].duration_seconds;
            if (p2 > 0.02 && p2 < 0.95) sec = rows[0].watch_seconds;
          }
        } catch(e) {}
      }

      window._dobResumeCache[key] = sec;
      return sec;
    }

    function _showResumeToast(sec) {
      try {
        const video = document.getElementById('mainVideo');
        const area  = (video && video.parentElement) || document.getElementById('videoModal');
        if (!area) return;
        document.querySelectorAll('.dobResumeToast').forEach(n => n.remove());
        const t = document.createElement('div');
        t.className = 'dobResumeToast';
        t.textContent = '⏯ Ou kontinye a ' + fmtTime(sec);
        t.style.cssText = 'position:absolute;top:16px;left:50%;transform:translate(-50%,0);background:rgba(0,0,0,0.85);color:#fff;padding:8px 18px;border-radius:20px;font-size:13px;font-weight:600;z-index:60;box-shadow:0 4px 14px rgba(0,0,0,0.45);pointer-events:none;';
        if (getComputedStyle(area).position === 'static') area.style.position = 'relative';
        area.appendChild(t);
        setTimeout(() => { try { t.remove(); } catch(e) {} }, 3500);
      } catch(e) {}
    }

    // Tache pwogresyon sou yon <video> ki anba kontwòl total nou (FHF, WebTorrent, demo):
    // otomatikman rekòmanse nan dènye pozisyon lan + sove chak 5% chanjman.
    function _attachResumeTracking(video, movieId) {
      if (!video || !movieId) return;
      let _lastSavedPct = -1;
      let _resumed = false;

      const onMeta = async function() {
        if (_resumed) return;
        _resumed = true;
        try {
          const sec = await getResumeSeconds(movieId);
          if (sec > 0 && video.duration && sec < video.duration - 5) {
            video.currentTime = sec;
            _showResumeToast(sec);
          }
        } catch(e) {}
      };
      video.addEventListener('loadedmetadata', onMeta, { once: true });

      video.ontimeupdate = function() {
        const pct = (video.currentTime / video.duration) * 100 || 0;
        const pb = document.getElementById('progressBar'); if (pb) pb.value = pct;
        const ct = document.getElementById('currentTime'); if (ct) ct.textContent = fmtTime(video.currentTime);
        const tt = document.getElementById('totalTime');   if (tt) tt.textContent = fmtTime(video.duration);
        const roundedPct = Math.floor(pct);
        if (roundedPct !== _lastSavedPct && roundedPct % 5 === 0 && roundedPct > 0) {
          _lastSavedPct = roundedPct;
          saveWatchProgress(String(movieId), roundedPct, video.currentTime, video.duration);
        }
      };
    }

    // ─── REKÒMANSE POU YOUTUBE (pwotokòl postMessage ofisyèl YouTube) ───
    function _ytSetupResumeTracking(iframe, movieId) {
      if (!iframe) return;
      let _sought = false;
      let _pingCount = 0;
      const askInfo = function() {
        try {
          iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: iframe.id || 'driveFrame' }), '*');
        } catch(e) {}
      };
      const trySeek = async function() {
        if (_sought || !movieId) { _sought = true; return; }
        _sought = true;
        try {
          const sec = await getResumeSeconds(movieId);
          if (sec > 0) {
            iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [sec, true] }), '*');
            _showResumeToast(sec);
          }
        } catch(e) {}
      };
      const onLoad = function() {
        setTimeout(function() {
          askInfo();
          trySeek();
          const pinger = setInterval(function() {
            _pingCount++;
            if (!document.body.contains(iframe) || _pingCount > 400) { clearInterval(pinger); return; }
            askInfo();
          }, 3000);
        }, 900);
      };
      iframe.addEventListener('load', onLoad, { once: true });
    }

    // ─── REKÒMANSE POU VIMEO (pwotokòl postMessage ofisyèl Vimeo Player) ───
    function _vimeoSetupResumeTracking(iframe, movieId) {
      if (!iframe) return;
      let _sought = false;
      const trySeekAndListen = async function() {
        try { iframe.contentWindow.postMessage({ method: 'addEventListener', value: 'timeupdate' }, 'https://player.vimeo.com'); } catch(e) {}
        if (_sought || !movieId) { _sought = true; return; }
        _sought = true;
        try {
          const sec = await getResumeSeconds(movieId);
          if (sec > 0) {
            iframe.contentWindow.postMessage({ method: 'setCurrentTime', value: sec }, 'https://player.vimeo.com');
            _showResumeToast(sec);
          }
        } catch(e) {}
      };
      iframe.addEventListener('load', function() { setTimeout(trySeekAndListen, 900); }, { once: true });
    }

    // Koute repons YouTube/Vimeo yo (anplis VidSrc pi ba) — sove pwogrè chak fwa nou jwenn li.
    var _lastYtVimeoSaveAt = 0;
    window.addEventListener('message', function(event) {
      try {
        let d = event.data;
        if (typeof d === 'string') { try { d = JSON.parse(d); } catch(e) { return; } }
        if (!d || typeof d !== 'object') return;

        let curTime = null, dur = null;
        // YouTube: {event:'infoDelivery', info:{currentTime, duration}}
        if (d.event === 'infoDelivery' && d.info) {
          curTime = d.info.currentTime;
          dur     = d.info.duration;
        }
        // Vimeo: {event:'timeupdate', data:{seconds, duration}}
        else if (d.event === 'timeupdate' && d.data) {
          curTime = d.data.seconds;
          dur     = d.data.duration;
        }
        if (curTime == null || !dur || dur <= 0) return;

        const movieId = (typeof currentMovieData !== 'undefined' && currentMovieData) ? currentMovieData.movieId : null;
        if (!movieId) return;

        // Limite sove a chak ~4s pou pa fè twòp rekèt
        const now = Date.now();
        if (now - _lastYtVimeoSaveAt < 4000) return;
        _lastYtVimeoSaveAt = now;

        const pct = Math.floor((curTime / dur) * 100);
        if (pct <= 0) return;
        saveWatchProgress(String(movieId), pct, curTime, dur, {
          movie_type : currentMovieData.type || 'movie',
          movie_title: currentMovieData.title,
          poster_path: currentMovieData.posterPath,
        });
      } catch(e) {}
    });


    // Kèk mirror VidSrc/2embed voye pozisyon lekti a bay paj la ak window.postMessage
    // (fòma "PLAYER_EVENT" oswa "MEDIA_DATA"). Nou koute pou sa — si mirror aktyèl la
    // pa sipòte l, mesaj sa a pa janm rive e anyen pa kase.
    window.addEventListener('message', function(event) {
      try {
        const d = event.data;
        if (!d || typeof d !== 'object') return;
        const payload = (d.type === 'PLAYER_EVENT' || d.type === 'MEDIA_DATA') ? (d.data || d) : null;
        if (!payload) return;

        const curTime = payload.currentTime != null ? payload.currentTime
                      : (payload.progress && payload.progress.watched != null ? payload.progress.watched : null);
        const dur     = payload.duration != null ? payload.duration
                      : (payload.progress && payload.progress.duration != null ? payload.progress.duration : null);
        if (curTime == null || !dur || dur <= 0) return;

        let key = null;
        let extra = null;
        if (typeof _vidsrcTvCurrent !== 'undefined' && _vidsrcTvCurrent) {
          key = String(_vidsrcTvCurrent.tmdbId) + '-s' + _vidsrcTvCurrent.season + 'e' + _vidsrcTvCurrent.episode;
          extra = { movie_type: 'tv', movie_title: _vidsrcTvCurrent.title + ' — S' + _vidsrcTvCurrent.season + 'E' + _vidsrcTvCurrent.episode };
        } else if (typeof currentMovieData !== 'undefined' && currentMovieData && currentMovieData.movieId) {
          key = String(currentMovieData.movieId);
          extra = { movie_type: 'movie', movie_title: currentMovieData.title, poster_path: currentMovieData.posterPath };
        }
        if (!key) return;

        const pct = Math.floor((curTime / dur) * 100);
        if (pct <= 0) return;
        saveWatchProgress(key, pct, curTime, dur, extra);
      } catch(e) {}
    });

        function fmtTime(s) {
      if (!s || isNaN(s)) return '0:00';
      const m = Math.floor(s/60), sec = Math.floor(s%60);
      return `${m}:${sec.toString().padStart(2,'0')}`;
    }
    function seekVideo(val) {
      const video = document.getElementById('mainVideo');
      if (video.duration) video.currentTime = (val/100)*video.duration;
    }
    function toggleMute() {
      const video = document.getElementById('mainVideo');
      video.muted = !video.muted;
      document.getElementById('muteBtn').innerHTML = video.muted ? ICONS.mute(14) : ICONS.unmute(14);
    }


    var _playerHistoryPushed = false;
    function _markPlayerOpened() {
      if (!_playerHistoryPushed) {
        try { history.pushState({ videoPlayerOpen: true }, ''); } catch(e) {}
        _playerHistoryPushed = true;
      }
    }

    // ── Dènye kouch: si yon bagay eseye kite sit la pandan pleyè a louvri, mande konfimasyon ──
    window.addEventListener('beforeunload', function(e) {
      try {
        const vidModal = document.getElementById('videoModal');
        const visible = vidModal && vidModal.style.display !== 'none' && vidModal.style.display !== '';
        if (visible) {
          e.preventDefault();
          e.returnValue = '';
          return '';
        }
      } catch(err) {}
    });

    function closePlayer(fromPopstate) {
      _clearUpNext();
      try {
        const video = document.getElementById('mainVideo');
        if (video) {
          if (video._hlsInstance) {
            try { video._hlsInstance.destroy(); } catch(e) {}
            video._hlsInstance = null;
          }
          if (video._currentTorrent) {
            try { video._currentTorrent.destroy(); } catch(e) {}
            video._currentTorrent = null;
          }
          try { video.pause(); } catch(e) {}
          video.src = '';
        }
      } catch(e) {}

      ['driveFrame', 'driveLoader', 'iframeShield', 'webtorrentLoader', 'ytOpenExternalBtn'].forEach(function(id) {
        const el = document.getElementById(id);
        if (el) { try { el.remove(); } catch(e) {} }
      });

      try {
        const bar = document.getElementById('playerHeaderBar');
        if (bar) { clearTimeout(bar._fadeBackTimer); bar.style.opacity = '1'; }
      } catch(e) {}

      // Si moun nan fèmen pleyè a PANDAN pub la (anvan 5s countdown fini),
      // _adCallback ta ka rete "kole" ak yon ansyen videyo — reset li isit.
      _adCallback = null;

      try {
        const noScreen = document.getElementById('noVideoScreen');
        const searching = document.getElementById('noVideoSearching');
        const fallback = document.getElementById('noVideoFallbackContent');
        if (noScreen) noScreen.style.display = 'none';
        if (searching) searching.style.display = 'none';
        if (fallback) fallback.style.display = 'block';
      } catch(e) {}

      try { document.getElementById('videoModal').style.display = 'none'; } catch(e) {}
      try { document.getElementById('adOverlay').style.display = 'none'; } catch(e) {}
      try { document.getElementById('switchSourceBtn').style.display = 'none'; } catch(e) {}
      document.body.style.overflow = '';
      if (_adTimer) { clearInterval(_adTimer); _adTimer = null; }
      currentMovieData = null;
      // Retounen nan portrait lè fim fèmen
      try {
        if (screen.orientation && screen.orientation.lock) {
          screen.orientation.lock('portrait').catch(() => {});
        }
      } catch(e) {}

      // Senkronize pile istwa a: si nou te ajoute yon etap lè pleyè a te louvri,
      // retire l kounye a (sof si closePlayer rele DEPI yon popstate, pou evite bouk enfini)
      if (_playerHistoryPushed) {
        _playerHistoryPushed = false;
        if (!fromPopstate) {
          window._skipNextPopstate = true; try { history.back(); } catch(e) {}
        }
      }
    }


    // ─── MA LISTE PAGE ───
    function showWatchlistPage() {
      showPage('watchlistPage');
      renderWatchlist();
    }
    async function renderWatchlist() {
      const wl = getWatchlist();
      const grid = document.getElementById('watchlistGrid');
      const empty = document.getElementById('watchlistEmpty');
      if (!wl.length) { empty.style.display='block'; grid.innerHTML=''; return; }
      empty.style.display = 'none';
      grid.innerHTML = wl.map(item => `
        <div style="position:relative;cursor:pointer;border-radius:8px;overflow:hidden;background:#1a1a1a;
          transition:transform 0.25s" onclick="openMovieDetail(${item.id},'${item.type}')"
          onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'">
          <div id="wlCard${item.id}" style="height:240px;background:#222;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.28)">${ICONS.film(36)}</div>
          <div style="padding:10px 12px">
            <p style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${item.title}</p>
            <p style="font-size:11px;color:#666;margin-top:3px">${item.type==='tv'?'Série':'Film'}</p>
          </div>
          <button onclick="event.stopPropagation();removeFromWatchlist(${item.id})" style="
            position:absolute;top:8px;right:8px;background:rgba(0,0,0,0.7);
            border:1px solid rgba(255,255,255,0.2);color:white;width:28px;height:28px;
            border-radius:50%;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center">✕</button>
        </div>`).join('');

      // Charge afich yo async
      for (const item of wl) {
        try {
          let poster = null;
          if (!DEMO_MODE) {
            const data = await tmdb(`/${item.type}/${item.id}`);
            poster = data.poster_path;
          } else {
            const pool = item.type==='tv' ? DEMO_SERIES : DEMO_MOVIES;
            const found = pool.find(m => m.id===item.id);
            poster = found?.poster_path;
          }
          if (poster) {
            const el = document.getElementById(`wlCard${item.id}`);
            if (el) el.innerHTML = `<img src="${posterUrl(poster,'w342')}" style="width:100%;height:100%;object-fit:cover">`;
          }
        } catch(e) {}
      }
    }
    function removeFromWatchlist(id) {
      let wl = getWatchlist();
      wl = wl.filter(m => m.id !== id);
      localStorage.setItem('dob_watchlist', JSON.stringify(wl));
      renderWatchlist();
    }

    // ─── FILTER BY TYPE ───
    async function filterByType(type) {
      showPage('homePage');
      await new Promise(r => setTimeout(r, 50));
      const popEl = document.getElementById('popularMovies');
      const newEl = document.getElementById('newMovies');
      const serEl = document.getElementById('trendingSeries');
      if (!popEl) return;
      if (type === 'movie') {
        popEl.innerHTML = skeletonCards();
        try {
          const data = DEMO_MODE ? {results:DEMO_MOVIES} : await tmdb('/movie/popular');
          popEl.innerHTML = data.results.slice(0,12).map(m=>createMovieCard(m,'movie')).join('');
        } catch { popEl.innerHTML = DEMO_MOVIES.map(m=>createMovieCard(m,'movie')).join(''); }
      } else if (type === 'tv') {
        popEl.innerHTML = skeletonCards();
        try {
          const data = DEMO_MODE ? {results:DEMO_SERIES} : await tmdb('/tv/popular');
          popEl.innerHTML = data.results.slice(0,12).map(m=>createMovieCard(m,'tv')).join('');
        } catch { popEl.innerHTML = DEMO_SERIES.map(m=>createMovieCard(m,'tv')).join(''); }
      } else if (type === 'new') {
        popEl.innerHTML = skeletonCards();
        try {
          const data = DEMO_MODE ? {results:[...DEMO_MOVIES].reverse()} : await tmdb('/movie/now_playing');
          popEl.innerHTML = data.results.slice(0,12).map(m=>createMovieCard(m,'movie')).join('');
        } catch { popEl.innerHTML = [...DEMO_MOVIES].reverse().map(m=>createMovieCard(m,'movie')).join(''); }
      }
    }

    // ─── AUTH ───
    // ─── SUPABASE CONFIG ───
    const SUPABASE_URL = 'https://sviymzflfhyvqlyxkabq.supabase.co';
    const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN2aXltemZsZmh5dnFseXhrYWJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1MjU5OTMsImV4cCI6MjA5NTEwMTk5M30.ih16oYJcIUxz6kSFBAoOaTc4tc5f-XItIBQoQA5_ixU';

    // Chaje katalòg la DIRÈKTEMAN soti nan Supabase (menm tab `catalog` admin
    // la sèvi a) — sa fè tit ajoute nan admin parèt sou sit la san bezwen
    // kopye/kole/deploye ankò. Tit ki make "kache" (published:false) yo pa enkli.
    function syncLocalVideosFromSupabase() {
      // Anvlopé nan yon sèl pwomès pataje pou nenpòt lòt kòd (tankou Deep
      // Link la) ka fè `await window._localVideosSyncPromise` pou li tann
      // katalòg Supabase la fin chaje anvan li chèche yon ID "local_".
      window._localVideosSyncPromise = (async () => {
        try {
          const res = await fetch(
            SUPABASE_URL + '/rest/v1/catalog?select=data&order=id.asc',
            { headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY } }
          );
          if (!res.ok) { console.warn('syncLocalVideosFromSupabase: HTTP', res.status); return; }
          const rows = await res.json();
          const remote = rows
            .map(r => r.data)
            .filter(v => v && v.published !== false);
          // Mele: tit Supabase (admin) yo anvan, apre sa tit demo estatik yo —
          // san doublon (pa id).
          const remoteIds = new Set(remote.map(v => v.id));
          const staticOnly = STATIC_LOCAL_VIDEOS.filter(v => !remoteIds.has(v.id));
          LOCAL_VIDEOS = [...remote, ...staticOnly];
          await loadViewCounts();
          renderLocalVideos();
          loadTrendingLocal();
          loadCatalogRecommendations();
        } catch(e) {
          console.warn('syncLocalVideosFromSupabase error:', e);
        } finally {
          window._localVideosSynced = true;
        }
      })();
      return window._localVideosSyncPromise;
    }

    // Client Supabase lejè (san library)
    const supa = {
      async fetch(path, method='GET', body=null, token=null) {
        const headers = {
          'apikey': SUPABASE_KEY,
          'Content-Type': 'application/json',
        };
        if (token) headers['Authorization'] = 'Bearer ' + token;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 4000); // 4s timeout
        try {
          const res = await window.fetch(SUPABASE_URL + path, {
            method, headers,
            body: body ? JSON.stringify(body) : null,
            signal: controller.signal,
          });
          clearTimeout(timer);
          return res.json();
        } catch(e) {
          clearTimeout(timer);
          throw e;
        }
      },

      // Enskripsyon
      async signUp(email, password, name) {
        const data = await this.fetch('/auth/v1/signup', 'POST', {
          email, password,
          data: { full_name: name }
        });
        if (data.error) throw new Error(data.error.message || data.msg || 'Erreur inscription');
        return data;
      },

      // Koneksyon
      async signIn(email, password) {
        const data = await this.fetch(
          '/auth/v1/token?grant_type=password', 'POST', { email, password }
        );
        if (data.error) throw new Error(data.error.message || data.msg || 'Email ou mot de passe incorrect');
        return data;
      },

      // Dekoneksyon
      async signOut(token) {
        await this.fetch('/auth/v1/logout', 'POST', null, token);
      },

      // Kont aktyèl
      async getUser(token) {
        return this.fetch('/auth/v1/user', 'GET', null, token);
      },

      // Sove nan baz de done
      async upsert(table, row, token) {
        return this.fetch(
          `/rest/v1/${table}`,
          'POST',
          row,
          token
        );
      },

      async select(table, filter, token) {
        return this.fetch(`/rest/v1/${table}?${filter}&apikey=${SUPABASE_KEY}`, 'GET', null, token);
      },

      // Mande lyen pou reyajiste modpas
      async recoverPassword(email) {
        const data = await this.fetch('/auth/v1/recover', 'POST', {
          email,
          redirect_to: window.location.origin + window.location.pathname
        });
        if (data && data.error) throw new Error(data.error.message || data.msg || 'Erreur envoi email');
        return data;
      },

      // Mete ajou modpas (apre lyen recovery)
      async updateUser(token, newPassword) {
        const data = await this.fetch('/auth/v1/user', 'PUT', { password: newPassword }, token);
        if (data && data.error) throw new Error(data.error.message || data.msg || 'Erreur mise à jour mot de passe');
        return data;
      },
    };

    // ─── AUTH STATE ───
    function getToken()   { return localStorage.getItem('dob_token'); }
    function setToken(t)  { localStorage.setItem('dob_token', t); }
    function clearToken() { localStorage.removeItem('dob_token'); localStorage.removeItem('currentUser'); }
    // Retire sèlman token Supabase la — pa dekonekte itilizatè a lokalman
    // (yon token Supabase ekspire pa dwe fòse moun antre ankò chak fwa)
    function clearTokenOnly() { localStorage.removeItem('dob_token'); }

    // ─── MOT DE PASSE OUBLIÉ ───
    function openForgotPasswordModal() {
      const existing = document.getElementById('forgotPwModal');
      if (existing) existing.remove();

      const modal = document.createElement('div');
      modal.id = 'forgotPwModal';
      modal.style.cssText = `
        position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,0.75);
        display:flex;align-items:center;justify-content:center;padding:20px;
      `;
      modal.innerHTML = `
        <div style="background:#181818;border:1px solid rgba(255,255,255,0.1);border-radius:14px;
          max-width:380px;width:100%;padding:28px;text-align:center;">
          <div style="font-size:32px;margin-bottom:8px;">🔑</div>
          <h3 style="color:white;font-size:18px;font-weight:800;margin-bottom:6px;">Mot de passe oublié</h3>
          <p style="color:#888;font-size:13px;margin-bottom:18px;line-height:1.5;">
            Entrez votre email. Vous recevrez un lien pour réinitialiser votre mot de passe.
          </p>
          <input id="forgotPwEmail" type="email" placeholder="votre@email.com"
            style="width:100%;padding:12px 14px;background:rgba(255,255,255,0.07);
            border:1px solid rgba(255,255,255,0.15);border-radius:8px;color:white;
            font-size:14px;margin-bottom:14px;outline:none;" />
          <div id="forgotPwMsg" style="font-size:12px;margin-bottom:10px;min-height:16px;"></div>
          <button id="forgotPwSendBtn" onclick="sendPasswordResetEmail()"
            style="width:100%;background:#e50914;color:white;border:none;border-radius:8px;
            padding:12px;font-size:14px;font-weight:700;cursor:pointer;margin-bottom:10px;">
            Envoyer le lien
          </button>
          <button onclick="document.getElementById('forgotPwModal').remove()"
            style="width:100%;background:transparent;color:#888;border:none;
            padding:8px;font-size:13px;cursor:pointer;">
            Annuler
          </button>
        </div>
      `;
      document.body.appendChild(modal);
      setTimeout(() => { const i = document.getElementById('forgotPwEmail'); if (i) i.focus(); }, 100);
    }

    async function sendPasswordResetEmail() {
      const emailInput = document.getElementById('forgotPwEmail');
      const msg = document.getElementById('forgotPwMsg');
      const btn = document.getElementById('forgotPwSendBtn');
      const email = (emailInput.value || '').trim();

      if (!email || !email.includes('@')) {
        msg.style.color = '#e50914';
        msg.textContent = 'Veuillez entrer un email valide.';
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Envoi en cours…';
      msg.textContent = '';

      try {
        await supa.recoverPassword(email);
        msg.style.color = '#2ecc71';
        msg.textContent = '✓ Email envoyé ! Vérifiez votre boîte de réception (et vos spams).';
        btn.style.display = 'none';
        emailInput.disabled = true;
      } catch(e) {
        msg.style.color = '#e50914';
        msg.textContent = 'Erreur : ' + e.message;
        btn.disabled = false;
        btn.textContent = 'Envoyer le lien';
      }
    }

    // ─── NOUVO MOT DE PASSE (apre lyen email) ───
    function openResetPasswordModal(accessToken) {
      const existing = document.getElementById('resetPwModal');
      if (existing) existing.remove();

      const modal = document.createElement('div');
      modal.id = 'resetPwModal';
      modal.style.cssText = `
        position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,0.75);
        display:flex;align-items:center;justify-content:center;padding:20px;
      `;
      modal.innerHTML = `
        <div style="background:#181818;border:1px solid rgba(255,255,255,0.1);border-radius:14px;
          max-width:380px;width:100%;padding:28px;text-align:center;">
          <div style="font-size:32px;margin-bottom:8px;">🔒</div>
          <h3 style="color:white;font-size:18px;font-weight:800;margin-bottom:6px;">Nouveau mot de passe</h3>
          <p style="color:#888;font-size:13px;margin-bottom:18px;line-height:1.5;">
            Choisissez un nouveau mot de passe (8 caractères minimum).
          </p>
          <input id="resetPwNew" type="password" placeholder="Nouveau mot de passe"
            style="width:100%;padding:12px 14px;background:rgba(255,255,255,0.07);
            border:1px solid rgba(255,255,255,0.15);border-radius:8px;color:white;
            font-size:14px;margin-bottom:10px;outline:none;" />
          <input id="resetPwConfirm" type="password" placeholder="Confirmer le mot de passe"
            style="width:100%;padding:12px 14px;background:rgba(255,255,255,0.07);
            border:1px solid rgba(255,255,255,0.15);border-radius:8px;color:white;
            font-size:14px;margin-bottom:14px;outline:none;" />
          <div id="resetPwMsg" style="font-size:12px;margin-bottom:10px;min-height:16px;"></div>
          <button id="resetPwSaveBtn" onclick="savePasswordReset('${accessToken}')"
            style="width:100%;background:#e50914;color:white;border:none;border-radius:8px;
            padding:12px;font-size:14px;font-weight:700;cursor:pointer;">
            Enregistrer
          </button>
        </div>
      `;
      document.body.appendChild(modal);
    }

    async function savePasswordReset(accessToken) {
      const pw1 = document.getElementById('resetPwNew').value;
      const pw2 = document.getElementById('resetPwConfirm').value;
      const msg = document.getElementById('resetPwMsg');
      const btn = document.getElementById('resetPwSaveBtn');

      if (!pw1 || pw1.length < 8) {
        msg.style.color = '#e50914';
        msg.textContent = 'Le mot de passe doit contenir au moins 8 caractères.';
        return;
      }
      if (pw1 !== pw2) {
        msg.style.color = '#e50914';
        msg.textContent = 'Les mots de passe ne correspondent pas.';
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Enregistrement…';
      msg.textContent = '';

      try {
        await supa.updateUser(accessToken, pw1);
        msg.style.color = '#2ecc71';
        msg.textContent = '✓ Mot de passe mis à jour ! Connectez-vous.';
        setTimeout(() => {
          document.getElementById('resetPwModal').remove();
          // Netwaye hash la nan URL pou pa redekale modal la
          history.replaceState(null, '', window.location.pathname);
          showPage('loginPage');
        }, 1500);
      } catch(e) {
        msg.style.color = '#e50914';
        msg.textContent = 'Erreur : ' + e.message;
        btn.disabled = false;
        btn.textContent = 'Enregistrer';
      }
    }

    // Detekte lyen recovery Supabase nan URL hash (#access_token=...&type=recovery)
    function _checkPasswordRecoveryLink() {
      const hash = window.location.hash;
      if (hash && hash.includes('type=recovery')) {
        const params = new URLSearchParams(hash.substring(1));
        const accessToken = params.get('access_token');
        if (accessToken) {
          openResetPasswordModal(accessToken);
        }
      }
    }

    // ─── VOIR PLUS PAGE (universelle) ───
    // ─── PAJ KATEGORI SEPARE (Trending, Action, Comédie, Horreur, etc.) ───
    async function _fetchCategoryItems(mode, genreId, page) {
      const sort = `&sort_by=popularity.desc&page=${page}`;
      let movResults = [], serResults = [];
      try {
        if (mode === 'trending') {
          const [mov, ser] = await Promise.all([
            DEMO_MODE ? {results:DEMO_MOVIES} : tmdb('/trending/movie/week', `&page=${page}`),
            DEMO_MODE ? {results:DEMO_SERIES} : tmdb('/trending/tv/week', `&page=${page}`),
          ]);
          movResults = mov.results || [];
          serResults = ser.results || [];
        } else if (mode === 'genre' && genreId) {
          const [mov, ser] = await Promise.all([
            DEMO_MODE
              ? {results: DEMO_MOVIES.filter(m=>m.genre_ids && m.genre_ids.includes(genreId))}
              : tmdb('/discover/movie', `&with_genres=${genreId}${sort}`),
            DEMO_MODE
              ? {results: DEMO_SERIES.filter(m=>m.genre_ids && m.genre_ids.includes(genreId))}
              : tmdb('/discover/tv', `&with_genres=${genreId}${sort}`),
          ]);
          movResults = mov.results || [];
          serResults = ser.results || [];
        } else if (mode === 'lang') {
          const [mov, ser] = await Promise.all([
            DEMO_MODE ? {results:DEMO_MOVIES} : tmdb('/discover/movie', `&with_original_language=fr${sort}`),
            DEMO_MODE ? {results:DEMO_SERIES} : tmdb('/discover/tv', `&with_original_language=fr${sort}`),
          ]);
          movResults = mov.results || [];
          serResults = ser.results || [];
        }
      } catch(e) { /* silans, retounen lis vid */ }

      const cards = [];
      const max = Math.max(movResults.length, serResults.length);
      for (let i = 0; i < max; i++) {
        if (movResults[i]) cards.push(createMovieCard(movResults[i], 'movie'));
        if (serResults[i]) cards.push(createMovieCard(serResults[i], 'tv'));
      }
      return cards.join('');
    }

    async function openCategoryPage(label, mode, genreId) {
      const pageKey = 'cat_' + mode + '_' + (genreId||'');
      const existingPage = document.getElementById('categoryPage_' + pageKey);
      if (existingPage) { existingPage.remove(); }

      const page = document.createElement('div');
      page.id = 'categoryPage_' + pageKey;
      page.style.cssText = `
        position:fixed;inset:0;z-index:99999;background:#0a0a0a;
        overflow-y:auto;-webkit-overflow-scrolling:touch;
      `;
      page.innerHTML = `
        <div style="padding:0 0 60px">
          <div style="position:sticky;top:0;z-index:10;background:rgba(10,10,10,0.95);backdrop-filter:blur(12px);
            border-bottom:1px solid rgba(255,255,255,0.07);padding:14px 16px;
            display:flex;align-items:center;gap:14px;">
            <button onclick="document.getElementById('categoryPage_${pageKey}').remove()"
              style="width:36px;height:36px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);
              border-radius:8px;color:white;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            </button>
            <h2 style="color:white;font-family:'Bebas Neue',sans-serif;font-size:24px;letter-spacing:2px;margin:0;flex:1">${label}</h2>
          </div>
          <div id="categoryPage_grid_${pageKey}" style="
            display:grid;grid-template-columns:repeat(3,1fr);gap:10px;
            padding:16px;
          ">${skeletonCards(12)}</div>
          <div style="padding:0 16px 20px;text-align:center">
            <button id="categoryPage_loadBtn_${pageKey}" onclick="categoryPageLoadNext('${pageKey}','${mode}',${genreId||'null'})"
              style="background:rgba(229,9,20,0.12);border:1px solid rgba(229,9,20,0.35);color:#e50914;
              padding:12px 32px;border-radius:8px;font-family:'DM Sans',sans-serif;font-size:13px;
              font-weight:700;cursor:pointer;letter-spacing:0.5px;transition:all 0.2s;width:100%;max-width:300px;">
              Charger plus
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(page);
      window['_categoryPagePage_' + pageKey] = 1;

      const grid = document.getElementById('categoryPage_grid_' + pageKey);
      try {
        const html = await _fetchCategoryItems(mode, genreId, 1);
        grid.innerHTML = html || '<p style="color:#666;padding:20px;text-align:center;grid-column:1/-1">Aucun résultat trouvé.</p>';
        grid.querySelectorAll('.movie-card').forEach(c => {
          c.style.width = ''; c.style.minWidth = ''; c.style.flexShrink = '';
        });
        window['_categoryPagePage_' + pageKey] = 2;
      } catch(e) {
        grid.innerHTML = '<p style="color:#666;padding:20px;text-align:center;grid-column:1/-1">Erè chajman.</p>';
      }
    }

    async function categoryPageLoadNext(pageKey, mode, genreId) {
      const pg  = window['_categoryPagePage_' + pageKey] || 2;
      const grid = document.getElementById('categoryPage_grid_' + pageKey);
      const btn  = document.getElementById('categoryPage_loadBtn_' + pageKey);
      if (!grid) return;
      if (btn) { btn.textContent = 'Chargement…'; btn.disabled = true; }
      try {
        const html = await _fetchCategoryItems(mode, genreId, pg);
        grid.insertAdjacentHTML('beforeend', html);
        grid.querySelectorAll('.movie-card').forEach(c => {
          c.style.width = ''; c.style.minWidth = ''; c.style.flexShrink = '';
        });
        window['_categoryPagePage_' + pageKey] = pg + 1;
        if (btn) { btn.textContent = 'Charger plus'; btn.disabled = false; }
      } catch(e) {
        if (btn) { btn.textContent = 'Charger plus'; btn.disabled = false; }
      }
    }

    // ─── PAJ DRAMA (K-Drama, C-Drama, J-Drama, Thai Drama, Drama Short) ───
    let _dramaModalCountry = 'all';

    async function _fetchDramaItems(country, page) {
      const sort = `&sort_by=popularity.desc&page=${page}`;
      try {
        if (country === 'all') {
          const [cn, kr] = await Promise.all([
            tmdb('/discover/tv', `&with_genres=18&with_origin_country=CN${sort}`),
            tmdb('/discover/tv', `&with_genres=18&with_origin_country=KR${sort}`),
          ]);
          const a = cn.results || [], b = kr.results || [];
          const cards = [];
          const max = Math.max(a.length, b.length);
          for (let i = 0; i < max; i++) {
            if (a[i]) cards.push(createMovieCard(a[i], 'tv'));
            if (b[i]) cards.push(createMovieCard(b[i], 'tv'));
          }
          return cards.join('');
        } else if (country === 'SHORT') {
          // "Drama Short" — séries drama ak episod kout (≤ 30 min)
          const data = await tmdb('/discover/tv', `&with_genres=18&with_runtime.lte=30${sort}`);
          return (data.results || []).map(m => createMovieCard(m, 'tv')).join('');
        } else {
          const data = await tmdb('/discover/tv', `&with_genres=18&with_origin_country=${country}${sort}`);
          return (data.results || []).map(m => createMovieCard(m, 'tv')).join('');
        }
      } catch(e) { return ''; }
    }

    async function openDramaPage(country) {
      _dramaModalCountry = country || 'all';
      const existing = document.getElementById('dramaOverlay');
      if (existing) {
        // Deja louvri — jis chanje filtre a
        await _refreshDramaOverlay();
        return;
      }

      const page = document.createElement('div');
      page.id = 'dramaOverlay';
      page.style.cssText = `
        position:fixed;inset:0;z-index:99999;background:#0a0a0a;
        overflow-y:auto;-webkit-overflow-scrolling:touch;
      `;
      page.innerHTML = `
        <div style="padding:0 0 60px">
          <div style="position:sticky;top:0;z-index:10;background:rgba(10,10,10,0.95);backdrop-filter:blur(12px);
            border-bottom:1px solid rgba(255,255,255,0.07);padding:14px 16px;
            display:flex;align-items:center;gap:14px;">
            <button onclick="document.getElementById('dramaOverlay').remove()"
              style="width:36px;height:36px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);
              border-radius:8px;color:white;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            </button>
            <h2 style="color:white;font-family:'Bebas Neue',sans-serif;font-size:24px;letter-spacing:2px;margin:0;flex:1">🎭 Drama</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;padding:14px 16px 0;" id="dramaOverlayTabs">
            <button class="drama-filter-btn" data-c="all"   onclick="openDramaPage('all')">Tout</button>
            <button class="drama-filter-btn" data-c="CN"    onclick="openDramaPage('CN')">🇨🇳 C-Drama</button>
            <button class="drama-filter-btn" data-c="KR"    onclick="openDramaPage('KR')">🇰🇷 K-Drama</button>
            <button class="drama-filter-btn" data-c="JP"    onclick="openDramaPage('JP')">🇯🇵 J-Drama</button>
            <button class="drama-filter-btn" data-c="TH"    onclick="openDramaPage('TH')">🇹🇭 Thai Drama</button>
            <button class="drama-filter-btn" data-c="SHORT" onclick="openDramaPage('SHORT')">⏱️ Drama Short</button>
          </div>
          <div id="dramaOverlayGrid" style="
            display:grid;grid-template-columns:repeat(3,1fr);gap:10px;
            padding:16px;
          ">${skeletonCards(12)}</div>
          <div style="padding:0 16px 20px;text-align:center">
            <button id="dramaOverlayLoadBtn" onclick="dramaOverlayLoadNext()"
              style="background:rgba(229,9,20,0.12);border:1px solid rgba(229,9,20,0.35);color:#e50914;
              padding:12px 32px;border-radius:8px;font-family:'DM Sans',sans-serif;font-size:13px;
              font-weight:700;cursor:pointer;letter-spacing:0.5px;transition:all 0.2s;width:100%;max-width:300px;">
              Charger plus
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(page);
      window._dramaOverlayPage = 1;
      await _refreshDramaOverlay();
    }

    async function _refreshDramaOverlay() {
      // Mete ajou aktif sou bouton filtè
      document.querySelectorAll('#dramaOverlayTabs .drama-filter-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-c') === _dramaModalCountry);
      });
      const grid = document.getElementById('dramaOverlayGrid');
      if (!grid) return;
      grid.innerHTML = skeletonCards(12);
      window._dramaOverlayPage = 1;
      try {
        const html = await _fetchDramaItems(_dramaModalCountry, 1);
        grid.innerHTML = html || '<p style="color:#666;padding:20px;text-align:center;grid-column:1/-1">Aucun résultat trouvé.</p>';
        grid.querySelectorAll('.movie-card').forEach(c => {
          c.style.width = ''; c.style.minWidth = ''; c.style.flexShrink = '';
        });
        window._dramaOverlayPage = 2;
      } catch(e) {
        grid.innerHTML = '<p style="color:#666;padding:20px;text-align:center;grid-column:1/-1">Erè chajman.</p>';
      }
    }

    async function dramaOverlayLoadNext() {
      const pg = window._dramaOverlayPage || 2;
      const grid = document.getElementById('dramaOverlayGrid');
      const btn = document.getElementById('dramaOverlayLoadBtn');
      if (!grid) return;
      if (btn) { btn.textContent = 'Chargement…'; btn.disabled = true; }
      try {
        const html = await _fetchDramaItems(_dramaModalCountry, pg);
        grid.insertAdjacentHTML('beforeend', html);
        grid.querySelectorAll('.movie-card').forEach(c => {
          c.style.width = ''; c.style.minWidth = ''; c.style.flexShrink = '';
        });
        window._dramaOverlayPage = pg + 1;
        if (btn) { btn.textContent = 'Charger plus'; btn.disabled = false; }
      } catch(e) {
        if (btn) { btn.textContent = 'Charger plus'; btn.disabled = false; }
      }
    }

    function showMorePage(rowId, title, fetchFn) {
      // Collect existing cards from the row
      const row = document.getElementById(rowId);
      const existing = row ? row.innerHTML : '';

      const page = document.createElement('div');
      page.id = 'morePage_' + rowId;
      page.style.cssText = `
        position:fixed;inset:0;z-index:99999;background:#0a0a0a;
        overflow-y:auto;-webkit-overflow-scrolling:touch;
      `;
      page.innerHTML = `
        <div style="padding:0 0 60px">
          <!-- Header -->
          <div style="position:sticky;top:0;z-index:10;background:rgba(10,10,10,0.95);backdrop-filter:blur(12px);
            border-bottom:1px solid rgba(255,255,255,0.07);padding:14px 16px;
            display:flex;align-items:center;gap:14px;">
            <button onclick="document.getElementById('morePage_${rowId}').remove()"
              style="width:36px;height:36px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);
              border-radius:8px;color:white;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            </button>
            <h2 style="color:white;font-family:'Bebas Neue',sans-serif;font-size:24px;letter-spacing:2px;margin:0;flex:1">${title}</h2>
          </div>
          <!-- Grid -->
          <div id="morePage_grid_${rowId}" style="
            display:grid;grid-template-columns:repeat(3,1fr);gap:10px;
            padding:16px;
          ">${existing}</div>
          <!-- Load More btn -->
          <div style="padding:0 16px 20px;text-align:center">
            <button id="morePage_loadBtn_${rowId}" onclick="morePageLoadNext('${rowId}')"
              style="background:rgba(229,9,20,0.12);border:1px solid rgba(229,9,20,0.35);color:#e50914;
              padding:12px 32px;border-radius:8px;font-family:'DM Sans',sans-serif;font-size:13px;
              font-weight:700;cursor:pointer;letter-spacing:0.5px;transition:all 0.2s;width:100%;max-width:300px;">
              Charger plus
            </button>
          </div>
        </div>
      `;
      // Store fetch function reference
      if (fetchFn) window['_moreFetch_' + rowId] = fetchFn;
      window['_morePage_' + rowId] = 2;
      document.body.appendChild(page);
      // Fix card widths in grid
      const grid = document.getElementById('morePage_grid_' + rowId);
      if (grid) {
        grid.querySelectorAll('.movie-card').forEach(c => {
          c.style.width = '';
          c.style.minWidth = '';
          c.style.flexShrink = '';
        });
      }
    }

    async function morePageLoadNext(rowId) {
      const fn = window['_moreFetch_' + rowId];
      const pg = window['_morePage_' + rowId] || 2;
      const grid = document.getElementById('morePage_grid_' + rowId);
      const btn = document.getElementById('morePage_loadBtn_' + rowId);
      if (!grid || !fn) return;
      if (btn) { btn.textContent = 'Chargement…'; btn.disabled = true; }
      try {
        const html = await fn(pg);
        grid.insertAdjacentHTML('beforeend', html);
        grid.querySelectorAll('.movie-card').forEach(c => {
          c.style.width = ''; c.style.minWidth = ''; c.style.flexShrink = '';
        });
        window['_morePage_' + rowId] = pg + 1;
        if (btn) { btn.textContent = 'Charger plus'; btn.disabled = false; }
      } catch(e) {
        if (btn) { btn.textContent = 'Charger plus'; btn.disabled = false; }
      }
    }

    // ─── REGISTER ───
    // ─── VOIR PLUS ORIGINALS ───
    function showAllOriginals() {
      const modal = document.createElement('div');
      modal.id = 'originalsModal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0a0a0a;overflow-y:auto;-webkit-overflow-scrolling:touch;';
      const cards = LOCAL_VIDEOS.map(v => {
        const isSeries = v.type === 'tv' && v.seasons;
        const safeTitle = v.title.replace(/'/g, "\\'");
        const onclick = isSeries
          ? `openSeriesPage('${v.id}')`
          : `openPlayer('${v.archiveId||v.driveId||v.id}','${safeTitle}','${v.poster||''}','${v.year}','${v.rating}')`;
        const badge = isSeries
          ? '<div style="position:absolute;top:6px;right:6px;background:#1a1aff;color:white;font-size:9px;font-weight:700;padding:2px 6px;border-radius:3px">SÉRIE</div>'
          : '<div style="position:absolute;top:6px;right:6px;background:#e50914;color:white;font-size:9px;font-weight:700;padding:2px 6px;border-radius:3px">EXCLUSIF</div>';
        return `<div onclick="${onclick}" style="cursor:pointer">
          <div style="position:relative;border-radius:8px;overflow:hidden;aspect-ratio:2/3;background:#1a1a1a">
            <img src="${v.poster}" style="width:100%;height:100%;object-fit:cover">
            <div style="position:absolute;bottom:0;left:0;right:0;padding:8px;background:linear-gradient(transparent,rgba(0,0,0,0.9))">
              <div style="color:white;font-size:11px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${v.title}</div>
              <div style="color:rgba(255,255,255,0.5);font-size:10px"> ${v.rating} • ${v.year}</div>
            </div>
            ${badge}
          </div>
        </div>`;
      }).join('');
      modal.innerHTML = `<div style="padding:20px 16px 40px">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
          <button onclick="document.getElementById('originalsModal').remove()" style="background:none;border:none;color:white;cursor:pointer">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          </button>
          <h2 style="color:white;font-size:20px;font-weight:800;margin:0">DOBERTO Originals</h2>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${cards}</div>
      </div>`;
      document.body.appendChild(modal);
    }


    // ─── HERO TMDB SLIDESHOW (lè LOCAL_VIDEOS vid) ───
    function startHeroTmdbSlideshow(movies) {
      if (!movies || movies.length === 0) return;
      let idx = 0;
      const IMG = 'https://image.tmdb.org/t/p/original';

      function showSlide(i) {
        const m = movies[i];
        if (!m) return;
        const heroBg = document.getElementById('heroBg');
        const htitle = document.getElementById('heroTitle');
        const hmeta  = document.getElementById('heroMeta');
        const hdesc  = document.getElementById('heroDesc');
        const heroContent = document.querySelector('.hero-content');

        if (heroBg) {
          heroBg.style.transition = 'opacity 0.6s ease';
          heroBg.style.opacity = '0';
          setTimeout(() => {
            heroBg.style.backgroundImage = `url('${IMG}${m.backdrop_path}')`;
            heroBg.style.backgroundSize = 'cover';
            heroBg.style.backgroundPosition = 'center';
            heroBg.style.opacity = '1';
          }, 400);
        }
        if (heroContent) { heroContent.style.opacity = '0'; heroContent.style.transform = 'translateY(10px)'; }
        setTimeout(() => {
          if (htitle) htitle.textContent = m.title || m.name || 'DOBERTO-FLIX';
          const hbadges = document.getElementById('heroBadgeRow');
          if (hbadges) hbadges.innerHTML = buildHeroBadgeRow({
            isSeries: (m.media_type === 'tv') || !!m.name,
            rating: m.vote_average ? m.vote_average.toFixed(1) : null,
            year: (m.release_date||m.first_air_date||'').slice(0,4) || null,
            quality: heroQualityFromItem(m)
          });
          if (hdesc)  hdesc.textContent  = m.overview ? m.overview.slice(0,150)+'…' : '';
          // Update genre pills
          const genrePills = document.getElementById('heroGenrePills');
          if (genrePills && m.genre_ids && window._tmdbGenres) {
            const names = m.genre_ids.slice(0,3).map(id => window._tmdbGenres[id]).filter(Boolean);
            genrePills.innerHTML = names.map(n => `<span class="hero-genre-pill">${n}</span>`).join('');
          } else if (genrePills) {
            genrePills.innerHTML = '';
          }
          if (heroContent) { heroContent.style.transition = 'opacity 0.5s ease, transform 0.5s ease'; heroContent.style.opacity = '1'; heroContent.style.transform = 'translateY(0)'; }
          const hbtn = document.getElementById('heroWatchBtn');
          if (hbtn) hbtn.onclick = () => openMovieDetail(m.id, m.media_type||'movie');
          const hInfo = document.getElementById('heroInfoBtn');
          if (hInfo) hInfo.onclick = () => openMovieDetail(m.id, m.media_type||'movie');
        }, 450);
      }

      showSlide(0);
      setInterval(() => { idx = (idx + 1) % movies.length; showSlide(idx); }, 7000);
    }

    // ─── HERO SLIDESHOW ───
    let heroSlideIndex = 0;
    let heroSlideTimer = null;

    let _heroTrailerReqId = 0;
    let _heroMuted = true;

    let HERO_SLIDES = [];

    // ── Hero a: ranje "Popular Movie" nan homepage API a (ak videyo trailer pou chak) ──
    async function buildHeroTmdbSlides(limit = 4) {
      try {
        const data = await tmdb('/trending/all/week'); // -> ranje "Popular Movie"
        const items = (data && data.results ? data.results : []).slice(0, limit);
        return items.map((m) => {
          const isTv = m.media_type === 'tv' || (!!m.name && !m.title);
          return {
            id: 'api-' + m.id,
            tmdbId: m.id,
            type: isTv ? 'tv' : 'movie',
            title: m.title || m.name || '',
            description: m.overview || '',
            backdrop: m.backdrop_path || m.poster_path || '',
            poster: m.poster_path || '',
            blurHash: m.blur_hash || '',
            rating: m.vote_average ? m.vote_average.toFixed(1) : '—',
            ratingSource: 'tmdb',
            year: (m.release_date || m.first_air_date || '').slice(0,4) || '—',
            genre: m._genre || ''
          };
        });
      } catch(e) { return []; }
    }

    // ── Balaye (swipe) hero a agoch/adwat pou chanje slide ──
    function _setupHeroSwipe() {
      const heroEl = document.querySelector('.hero');
      if (!heroEl || heroEl._swipeBound) return;
      heroEl._swipeBound = true;
      const threshold = 50;
      let startX = 0, startY = 0, tracking = false, dragging = false;

      function onStart(x, y) { startX = x; startY = y; tracking = true; }
      function onEnd(x, y) {
        if (!tracking) return;
        tracking = false;
        const dx = x - startX, dy = y - startY;
        if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy) && HERO_SLIDES.length > 1) {
          const dir  = dx < 0 ? 1 : -1; // agoch -> pwochen, adwat -> anvan
          const next = (heroSlideIndex + dir + HERO_SLIDES.length) % HERO_SLIDES.length;
          heroGoTo(next);
        }
      }

      heroEl.addEventListener('touchstart', e => { const t = e.touches[0]; onStart(t.clientX, t.clientY); }, { passive: true });
      heroEl.addEventListener('touchend', e => { const t = e.changedTouches[0]; onEnd(t.clientX, t.clientY); }, { passive: true });

      // Glise ak souri sou desktop tou
      heroEl.addEventListener('mousedown', e => { dragging = true; onStart(e.clientX, e.clientY); });
      heroEl.addEventListener('mouseup', e => { if (dragging) { dragging = false; onEnd(e.clientX, e.clientY); } });
      heroEl.addEventListener('mouseleave', () => { dragging = false; tracking = false; });
    }

    async function startHeroSlideshow() {
      // Sèlman fim/seri TMDB pou hero a (ak videyo trailer pou chak)
      HERO_SLIDES = DEMO_MODE ? [] : await buildHeroTmdbSlides(8);
      if (HERO_SLIDES.length === 0) return;
      _setupHeroSwipe();

      // Kreye pwen indikatè
      const dotsEl = document.getElementById('heroDots');
      if (dotsEl) {
        dotsEl.innerHTML = HERO_SLIDES.map((_, i) => `
          <div class="hero-dot ${i===0?'active':''}" onclick="heroGoTo(${i})"
            style="width:${i===0?'20px':'6px'};height:6px;border-radius:99px;
            background:${i===0?'#e50914':'rgba(255,255,255,0.35)'};
            cursor:pointer;transition:all 0.3s ease;flex-shrink:0"></div>
        `).join('') + `<span id="heroDotsCounter" style="margin-left:6px;font-size:11px;color:rgba(255,255,255,0.5);font-weight:600;letter-spacing:0.5px">01 / ${String(HERO_SLIDES.length).padStart(2,'0')}</span>`;
      }

      showHeroSlide(0);
      heroSlideTimer = setInterval(() => {
        heroSlideIndex = (heroSlideIndex + 1) % HERO_SLIDES.length;
        showHeroSlide(heroSlideIndex);
        updateHeroDots(heroSlideIndex);
      }, 11000);
    }

    function heroGoTo(idx) {
      clearInterval(heroSlideTimer);
      heroSlideIndex = idx;
      showHeroSlide(idx);
      updateHeroDots(idx);
      heroSlideTimer = setInterval(() => {
        heroSlideIndex = (heroSlideIndex + 1) % HERO_SLIDES.length;
        showHeroSlide(heroSlideIndex);
        updateHeroDots(heroSlideIndex);
      }, 11000);
    }

    function updateHeroDots(activeIdx) {
      const dots = document.querySelectorAll('.hero-dot');
      dots.forEach((d, i) => {
        d.style.width       = i === activeIdx ? '20px' : '6px';
        d.style.background  = i === activeIdx ? '#e50914' : 'rgba(255,255,255,0.35)';
      });
      const counter = document.getElementById('heroDotsCounter');
      if (counter) counter.textContent = `${String(activeIdx+1).padStart(2,'0')} / ${String(HERO_SLIDES.length).padStart(2,'0')}`;
    }

    function showHeroSlide(idx) {
      const v = HERO_SLIDES[idx];
      if (!v) return;
      const heroBg = document.getElementById('heroBg');
      const htitle = document.getElementById('heroTitle');
      const hmeta = document.getElementById('heroMeta');
      const hdesc = document.getElementById('heroDesc');
      const heroContent = document.querySelector('.hero-content') || htitle?.parentElement;
      if (!heroBg) return;

      // Kòmanse telechaje imaj la an paralèl ak fondu a, pou l gen tan
      // rive nan cache navigatè a anvan n bezwen l — evite yon "twou nwa"
      // pandan imaj la ap telechaje.
      try { const _pre = new Image(); _pre.src = v.backdrop || v.poster; } catch(e) {}

      // Fondu soti — background
      heroBg.style.transition = 'opacity 0.6s ease';
      heroBg.style.opacity = '0';

      // Fondu soti — texte
      if (heroContent) { heroContent.style.transition = 'opacity 0.3s ease, transform 0.3s ease'; heroContent.style.opacity = '0'; heroContent.style.transform = 'translateY(10px)'; }

      setTimeout(() => {
        // Mete nouvo background ak gradient — kouvèti BlurHash kòm placeholder
        // anba backdrop la pandan imaj reyèl la ap telechaje.
        const heroBlur = blurDataUrl(v.blurHash || '', 64, 36);
        heroBg.style.background = `
          linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.55) 22%, transparent 48%),
          ${heroBlur ? `url('${heroBlur}') top center / cover no-repeat,` : ''}
          url('${v.backdrop || v.poster}') top center / cover no-repeat`;
        heroBg.style.opacity = '1';

        // Mete nouvo texte
        if (htitle) htitle.textContent = v.title;
        const hbadges = document.getElementById('heroBadgeRow');
        if (hbadges) hbadges.innerHTML = buildHeroBadgeRow({ isSeries: v.type === 'tv', rating: v.rating, year: v.year, quality: 'HD', ratingSource: v.ratingSource });
        if (hdesc)  hdesc.textContent  = v.description ? v.description.slice(0, 110) + '…' : '';
        // Update genre pills
        const genrePills = document.getElementById('heroGenrePills');
        if (genrePills && v.genre) {
          const genres = v.genre.split(',').map(g => g.trim()).slice(0, 3);
          genrePills.innerHTML = genres.map(g => `<span class="hero-genre-pill">${g}</span>`).join('');
        }

        // Antre texte
        if (heroContent) {
          heroContent.style.transition = 'opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s';
          heroContent.style.opacity = '1';
          heroContent.style.transform = 'translateY(0)';
        }
      }, 450);

      const hbtn = document.getElementById('heroWatchBtn');
      if (hbtn) {
        const isSeries = v.type === 'tv' && v.seasons;
        const isLocalPlayable = !!(v.archiveId || v.driveId || (!v.tmdbId && v.id));
        if (isSeries) {
          hbtn.onclick = () => openSeriesPage(v.id);
        } else if (isLocalPlayable) {
          hbtn.onclick = () => openPlayer(v.archiveId||v.driveId||v.id, v.title, v.poster||'', v.year, v.rating);
        } else if (v.tmdbId) {
          hbtn.onclick = () => openMovieDetail(v.tmdbId, v.type||'movie');
        }
      }

      // ── Trailer background dezaktive — nou rete sou imaj backdrop TMDB sèlman ──
      _heroTrailerReqId++;
      _clearHeroTrailer();
      const hInfo = document.getElementById('heroInfoBtn');
      if (hInfo) {
        if (v.tmdbId) {
          hInfo.onclick = () => openMovieDetail(v.tmdbId, v.type||'movie');
        } else {
          hInfo.onclick = () => openLocalDetail(v);
        }
      }
      const dots = document.querySelectorAll('.hero-dot');
      dots.forEach((d,i) => d.classList.toggle('active', i === idx));
    }

    function _clearHeroTrailer() {
      const box = document.getElementById('heroTrailerBox');
      const btn = document.getElementById('heroMuteBtn');
      if (box) { box.style.opacity = '0'; box.innerHTML = ''; }
      if (btn) { btn.style.display = 'none'; }
      _heroMuted = true;
    }

    // Dead code — trailer Hero soti nan TMDB. Ap re-vini ak nouvo API a.
    async function _loadHeroTrailer(v, reqId) {
      return;
    }

    function toggleHeroMute() {
      const iframe = document.getElementById('heroTrailerIframe');
      const btn = document.getElementById('heroMuteBtn');
      if (!iframe || !iframe.contentWindow) return;
      _heroMuted = !_heroMuted;
      iframe.contentWindow.postMessage(JSON.stringify({
        event: 'command',
        func: _heroMuted ? 'mute' : 'unMute',
        args: []
      }), '*');
      if (btn) btn.innerHTML = _heroMuted ? ICONS.mute(14) : ICONS.unmute(14);
    }

    // ─── SERIES PAGE ───
    function openSeriesPage(seriesId) {
      const series = LOCAL_VIDEOS.find(v => String(v.id) === String(seriesId));
      if (!series || !series.seasons) { showToast('Kontni sa a poko disponib.'); return; }
      // ── Limit 5 gratis, apre sa VIP (seri a konte kòm 1 sèl inite, tout episòd gratis apre) ──
      if (!_checkFreeLimitGate('series_' + seriesId, function () { openSeriesPage(seriesId); })) return;

      // Remove any existing modal
      const old = document.getElementById('seriesModal');
      if (old) old.remove();

      const modal = document.createElement('div');
      modal.id = 'seriesModal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:100001;background:#0a0a0a;overflow-y:auto;';

      const totalEps = series.seasons.reduce((acc, s) => acc + s.episodes.length, 0);
      const firstSeason = series.seasons[0].season;

      modal.innerHTML = `
        <div style="max-width:600px;margin:0 auto;padding:0 0 60px">
          <!-- Hero -->
          <div style="position:relative;height:280px;overflow:hidden">
            <img src="${series.poster}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">
            <div style="position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,#0a0a0a 100%)"></div>
            <button onclick="document.getElementById('seriesModal').remove()" style="position:absolute;top:16px;left:16px;background:rgba(0,0,0,0.6);border:none;color:white;width:36px;height:36px;border-radius:50%;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center"></button>
          </div>
          <!-- Info -->
          <div style="padding:0 16px">
            <h1 style="color:white;font-size:26px;font-weight:800;margin:0 0 6px">${series.title}</h1>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
              <span style="color:#f5c518;font-weight:700;display:inline-flex;align-items:center;gap:3px">${ICONS.star(12)} ${series.rating}</span>
              <span style="color:rgba(255,255,255,0.5)">${series.year}</span>
              <span style="background:rgba(229,9,20,0.2);color:#e50914;padding:2px 8px;border-radius:4px;font-size:12px;font-weight:600">${series.genre}</span>
              <span style="color:rgba(255,255,255,0.4);font-size:12px">${series.seasons.length} ${(typeof currentLang !== 'undefined' && currentLang === 'en') ? ('Season' + (series.seasons.length>1?'s':'')) : ('Saison' + (series.seasons.length>1?'s':''))} · ${totalEps} ${(typeof currentLang !== 'undefined' && currentLang === 'en') ? 'Episodes' : 'Épisodes'}</span>
            </div>
            <p style="color:rgba(255,255,255,0.7);font-size:14px;line-height:1.6;margin-bottom:20px">${series.description}</p>

            <!-- Saison Tabs -->
            <div id="seriesSeasonTabs" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:14px;margin-bottom:16px;scrollbar-width:none;-webkit-overflow-scrolling:touch;">
              ${series.seasons.map(s => `
                <button
                  class="series-season-tab"
                  data-season="${s.season}"
                  onclick="renderSeriesEps('${series.id}', ${s.season})"
                  style="background:${s.season===firstSeason?'#e50914':'rgba(255,255,255,0.08)'};color:${s.season===firstSeason?'white':'rgba(255,255,255,0.5)'};border:none;border-radius:20px;padding:8px 20px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:background 0.2s,color 0.2s">
                  ${(typeof currentLang !== 'undefined' && currentLang === 'en') ? 'Season' : 'Saison'} ${s.season}
                </button>
              `).join('')}
            </div>

            <!-- Episòd list -->
            <div id="seriesEpsList" style="display:flex;flex-direction:column;gap:10px"></div>
          </div>
        </div>`;

      document.body.appendChild(modal);
      // Load first season immediately
      renderSeriesEps(seriesId, firstSeason);
    }

    function renderSeriesEps(seriesId, seasonNum) {
      const series = LOCAL_VIDEOS.find(v => String(v.id) === String(seriesId));
      if (!series) return;
      const season = series.seasons.find(s => s.season === seasonNum);
      if (!season) return;

      // Update tab styles
      document.querySelectorAll('.series-season-tab').forEach(btn => {
        const active = parseInt(btn.dataset.season) === seasonNum;
        btn.style.background = active ? '#e50914' : 'rgba(255,255,255,0.08)';
        btn.style.color = active ? 'white' : 'rgba(255,255,255,0.5)';
      });

      const list = document.getElementById('seriesEpsList');
      if (!list) return;

      list.innerHTML = season.episodes.map(e => {
        const epNum = e.episode ?? e.ep ?? '';
        // Priyorite: vimeoId > archiveId > youtubeId > magnetURI > driveId
        const sourceType = e.vimeoId ? 'vimeo' : (e.archiveId ? 'archive' : (e.youtubeId ? 'youtube' : (e.magnetURI ? 'webtorrent' : 'drive')));
        const mediaId    = e.vimeoId || e.archiveId || e.youtubeId || e.magnetURI || e.driveId || '';
        const safeTitle  = (series.title + ' S' + seasonNum + 'E' + epNum).replace(/'/g, "\\'");
        const safePoster = (series.poster || '').replace(/'/g, "\\'");
        // Tit episòd la: si admin pa t bay youn, oswa si se yon ansyen tit
        // "Episòd N" an Kreyòl ki te rete anrejistre nan baz done a, n ap
        // jenere yon tit fre ki respekte lang sit la (FR/EN) olye n afiche l
        // toujou an Kreyòl kèlkeswa lang moun k ap gade a chwazi.
        const isAutoKreyol = /^Epis[oò]d\s*\d+$/i.test((e.title || '').trim());
        const isEnLbl = (typeof currentLang !== 'undefined' && currentLang === 'en');
        const epLabel = (!e.title || !e.title.trim() || isAutoKreyol)
          ? (isEnLbl ? ('Episode ' + epNum) : ('Épisode ' + epNum))
          : e.title;
        return `
          <div onclick="playSeriesEp('${mediaId}','${safeTitle}','${safePoster}','${series.year}','${series.rating}','${sourceType}','${series.id}',${seasonNum},${epNum})"
            style="display:flex;align-items:center;gap:14px;background:#141414;border-radius:10px;padding:12px 14px;cursor:pointer;transition:background 0.2s"
            onmouseover="this.style.background='#1e1e1e'" onmouseout="this.style.background='#141414'">
            <div style="width:44px;height:44px;background:#e50914;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;flex-direction:column">
              <span style="color:rgba(255,255,255,0.5);font-size:8px;font-weight:600;line-height:1">S${seasonNum}</span>
              <span style="color:white;font-weight:800;font-size:15px;line-height:1">${epNum}</span>
            </div>
            <div style="flex:1;min-width:0">
              <div style="color:white;font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${epLabel}</div>
              <div style="color:rgba(255,255,255,0.4);font-size:12px;margin-top:2px">${isEnLbl ? ('Season ' + seasonNum + ' · Episode ' + epNum) : ('Saison ' + seasonNum + ' · Épisode ' + epNum)}</div>
            </div>
            <span style="color:#e50914;font-size:20px;flex-shrink:0">▶</span>
          </div>`;
      }).join('');
    }

    function playSeriesEp(mediaId, title, poster, year, rating, sourceType, seriesId, seasonNum, epNum) {
      _safeCall(_clearUpNext); // netwaye rès yon ansyen sesyon "Pwochen..." si genyen
      const seriesModal = document.getElementById('seriesModal');
      if (seriesModal) seriesModal.style.display = 'none';

      // ── Louvri shell player la dirèkteman ──
      const vModal = document.getElementById('videoModal');
      if (!vModal) return;
      vModal.style.display = 'flex';
      vModal.style.flexDirection = 'column';
      // Pa bloke scroll body a — modal la deja fixed+inset:0, li kouvri tout ekran an pou kont li.
      currentMovieData = { movieId: mediaId, title, posterPath: poster, year, rating };
      try { closeTrailerModal(); } catch(e) {}
      try {
        document.getElementById('playerTitle').textContent = title;
        document.getElementById('playerMeta').textContent = `${year} ·  ${rating}`;
        document.getElementById('noVideoTitle').textContent = title;
      } catch(e) {}
      try { initAirPlay(); } catch(e) {}

      // ── Jwe dirèkteman selon sourceType nou deja konnen (pa gen pou devine) ──
      try {
        if (sourceType === 'vimeo') {
          playVimeo(mediaId, title, mediaId, poster);
        } else if (sourceType === 'archive') {
          (async function() {
            let _archResumeSec = 0;
            try { _archResumeSec = await getResumeSeconds(mediaId); } catch(e) {}
            playEmbed(getArchiveEmbedUrl(mediaId, _archResumeSec), title);
          })();
        } else if (sourceType === 'youtube') {
          playYoutube(mediaId, title);
        } else if (sourceType === 'webtorrent') {
          playTorrent(mediaId, title);
        } else if (sourceType === 'drive') {
          playGoogleDrive(mediaId, title, poster);
        } else {
          _startActualPlayback(mediaId, title, poster, year, rating);
        }
      } catch(e) {
        console.error('Erè lè l ap jwe episòd la:', e);
        try { playWithFallback(mediaId, title, poster); } catch(e2) {}
      }

      // Planifye "Pwochen Episòd" pou seri sa a (si nou gen kontèks seriesId/season/epNum)
      if (seriesId != null && seasonNum != null && epNum != null) {
        _safeCall(function () { _scheduleUpNextLocalEpisode(seriesId, seasonNum, epNum); });
      }
    }

    // ─── FEATURE MODALS ───
    function showFeatureModal(type) {
      const modal = document.getElementById('featureModal');
      const icon  = document.getElementById('featureModalIcon');
      const title = document.getElementById('featureModalTitle');
      const text  = document.getElementById('featureModalText');
      const data  = {
        appareils: {
          icon: '📱',
          title: 'Disponible partout',
          text: 'Regardez DOBERTO-FLIX sur votre téléphone, tablette, ordinateur ou smart TV. Une seule application, tous vos écrans.'
        },
        offline: {
          icon: '⬇',
          title: 'Mode hors ligne',
          text: 'Installez DOBERTO-FLIX comme application (PWA) sur votre téléphone. Accédez rapidement au contenu même avec une connexion lente.'
        }
      };
      if (!data[type]) return;
      icon.textContent  = data[type].icon;
      title.textContent = data[type].title;
      text.textContent  = data[type].text;
      modal.style.display = 'flex';
    }

    // ─── GOOGLE LOGIN ───
    async function loginWithGoogle() {
      // IMPORTANT: pa janm voye window.location.href konplè a (li ka gen yon
      // #loginPage/#registerPage ladan l). Si w fè sa, tokèn Supabase voye tounen
      // an (#access_token=...) antre an konfli ak hash ki te deja la a, epi
      // konneksyon an "pèdi" san erè vizib. Toujou voye URL rasin lan, san hash.
      const isNativeApp = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
      const cleanRedirect = isNativeApp
        ? 'com.dobertoflix.app://auth-callback'
        : window.location.origin + window.location.pathname + window.location.search;
      try {
        const res = await fetch(`${SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(cleanRedirect)}&lang=fr`, {
          method: 'GET',
          headers: { 'apikey': SUPABASE_KEY }
        });
        // Redirijye moun nan sou paj Google
        const data = await res.json();
        if (data.url) {
          window.location.href = data.url;
        } else {
          window.location.href = `${SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(cleanRedirect)}`;
        }
      } catch(e) {
        window.location.href = `${SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(cleanRedirect)}&hl=fr`;
      }
    }

    // Verifye si Google redirected back ak token
    async function checkGoogleCallback() {
      const hash = window.location.hash;
      if (hash.includes('access_token')) {
        const params = new URLSearchParams(hash.substring(1));
        const access_token = params.get('access_token');
        const refresh_token = params.get('refresh_token');
        if (access_token) {
          // Jwenn info itilizatè a
          try {
            const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
              headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': `Bearer ${access_token}`
              }
            });
            const user = await res.json();
            if (user && user.email) {
              const name = user.user_metadata?.full_name || user.email.split('@')[0];
              loginUser(name, user.email, access_token);
              // Netwaye URL a
              window.history.replaceState({}, document.title, window.location.pathname);
            }
          } catch(e) { console.error('Google callback error:', e); }
        }
      }
    }

    async function handleRegister(e) {
      e.preventDefault();
      const name     = document.getElementById('regName').value.trim();
      const email    = document.getElementById('regEmail').value.trim();
      const password = document.getElementById('regPassword').value;
      const confirm  = document.getElementById('regConfirm').value;
      const errorEl  = document.getElementById('registerError');
      const successEl= document.getElementById('registerSuccess');
      const btn      = e.target.querySelector('button[type=submit]');
      errorEl.style.display='none'; successEl.style.display='none';

      if (!name||!email||!password||!confirm) {
        errorEl.textContent='⚠ Veuillez remplir tous les champs.'; errorEl.style.display='block'; return;
      }
      if (password.length < 6) {
        errorEl.textContent='⚠ Minimum 6 caractères.'; errorEl.style.display='block'; return;
      }
      if (password !== confirm) {
        errorEl.textContent='⚠ Les mots de passe ne correspondent pas.'; errorEl.style.display='block'; return;
      }

      btn.textContent = ' Création en cours…'; btn.disabled = true;
      try {
        // Eseye Supabase — si li echwe, sove lokalman kanmenm
        let registered = false;
        let uid = null;
        try {
          const data = await supa.signUp(email, password, name);
          if (data.session) {
            setToken(data.session.access_token);
            uid = data.session.user?.id || data.user?.id || null;
            registered = true;
          } else if (data.user) {
            uid = data.user.id || null;
            registered = true; // email konfirmasyon — aksepte kanmenm
          }
        } catch(supaErr) {
          // Supabase echwe — kontinye ak enskripsyon lokèl
          registered = true;
        }
        if (registered) {
          localStorage.setItem('currentUser', JSON.stringify({ name, email, id: uid }));
          successEl.textContent = '✅ Compte créé! Bienvenue sur DOBERTO-FLIX!';
          successEl.style.display = 'block';
          setTimeout(() => loginUser(name, email), 1000);
        } else {
          throw new Error('Inscription impossible, réessayez.');
        }
      } catch(err) {
        // Dènye recours — sove lokalman san Supabase
        try {
          localStorage.setItem('currentUser', JSON.stringify({ name, email }));
          successEl.textContent = '✅ Compte créé! Bienvenue sur DOBERTO-FLIX!';
          successEl.style.display = 'block';
          setTimeout(() => loginUser(name, email), 1000);
        } catch(e2) {
          errorEl.textContent = '⚠ ' + (err.message || 'Erreur de connexion');
          errorEl.style.display = 'block';
        }
      } finally {
        btn.textContent = 'Créer mon compte'; btn.disabled = false;
      }
    }

    // ─── LOGIN ───
    async function handleLogin(e) {
      e.preventDefault();
      const email    = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;
      const errorEl  = document.getElementById('loginError');
      const successEl= document.getElementById('loginSuccess');
      const btn      = e.target.querySelector('button[type=submit]');
      errorEl.style.display='none'; successEl.style.display='none';

      // Kont demo lokèl
      if (email==='demo@doberto.com' && password==='demo123') {
        successEl.textContent='✅ Connexion réussie! Bienvenue!';
        successEl.style.display='block';
        setTimeout(()=>loginUser('Utilisateur Demo', email), 1000);
        return;
      }

      btn.textContent = ' Connexion…'; btn.disabled = true;
      try {
        const data = await supa.signIn(email, password);
        setToken(data.access_token);
        const name = data.user?.user_metadata?.full_name || email.split('@')[0];
        const uid  = data.user?.id || null;

        // Filè sekirite: si se yon KONT DIFERAN k ap konekte san moun nan
        // pa t dekonekte anvan (token ekspire, elatriye), pa kite VIP/foto
        // ansyen kont lan kole sou nouvo a.
        try {
          const prev = JSON.parse(localStorage.getItem('currentUser') || 'null');
          if (prev && prev.email && prev.email !== email) {
            ['dob_vip', 'dob_vip_expires', 'dob_vip_code',
             'dob_avatar_photo', 'dob_avatar_color',
             'dob_watchlist', 'dob_free_watched', 'dob_free_bonus'
            ].forEach(function(k) { localStorage.removeItem(k); });
          }
        } catch(e) {}

        localStorage.setItem('currentUser', JSON.stringify({ name, email, id: uid }));
        successEl.textContent = '✅ Connexion réussie! Bienvenue!';
        successEl.style.display = 'block';
        setTimeout(() => loginUser(name, email), 1000);
      } catch(err) {
        errorEl.textContent = '⚠ ' + (err.message || 'Email ou mot de passe incorrect');
        errorEl.style.display = 'block';
      } finally {
        btn.textContent = 'Se Connecter'; btn.disabled = false;
      }
    }

    // ─── LOGIN USER UI ───
    function loginUser(name, email) {
      // Filè sekirite: si se yon LÒT kont ki te konekte anvan sou menm
      // aparèy/navigatè a, retire VIP/foto/watchlist ansyen kont lan pou
      // yo pa "eritye" bay nouvo kont k ap konekte a.
      try {
        const prev = JSON.parse(localStorage.getItem('currentUser') || 'null');
        if (prev && prev.email && prev.email !== email) {
          ['dob_vip', 'dob_vip_expires', 'dob_vip_code',
           'dob_avatar_photo', 'dob_avatar_color',
           'dob_watchlist', 'dob_free_watched', 'dob_free_bonus'
          ].forEach(function(k) { localStorage.removeItem(k); });
        }
      } catch(e) {}

      localStorage.setItem('currentUser', JSON.stringify({ name, email }));
      document.getElementById('navAuth').style.display = 'none';
      document.getElementById('userProfile').style.display = 'flex';
      document.getElementById('userName').textContent = name.split(' ')[0];
      document.getElementById('userAvatar').textContent = name.charAt(0).toUpperCase();
      showPage('homePage');

      // Lye abònman OneSignal ak imel kont sa a (External ID) pou n ka
      // voye l notifikasyon pèsonèl (VIP apwouve/refize) pita.
      try {
        if (window.OneSignalDeferred) {
          window.OneSignalDeferred.push(function (OneSignal) {
            OneSignal.login(email).catch(function(e) { console.warn('OneSignal.login echwe:', e); });
          });
        }
      } catch (e) {}

      // Sous verite VIP la se Supabase (tab `profiles`), pa localStorage.
      // Chak koneksyon, re-senkronize estati VIP REYÈL kont sa a.
      if (typeof refreshVipStatusFromSupabase === 'function') {
        refreshVipStatusFromSupabase(email);
      }
      if (typeof loadAvatarFromSupabase === 'function') {
        loadAvatarFromSupabase(email);
      }
    }

    // ─── LOGOUT ───
    // ─── PROFIL PIBLIK ───
    function sharePublicProfile() {
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (!user.name) return;
      const handle = user.name.toLowerCase().replace(/\s+/g, '');
      const url = `${location.origin}/?user=${encodeURIComponent(handle)}`;
      const isNativeAppShare = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
      if (navigator.share && !isNativeAppShare) {
        navigator.share({ title: `Profil ${user.name} — DOBERTO-FLIX`, url });
      } else {
        navigator.clipboard.writeText(url).then(() => showToast('🔗 Lyen kopye!'));
      }
    }

    function loadPublicProfile(handle) {
      const page = document.getElementById('publicProfilePage');
      if (!page) return;
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      page.classList.add('active');
      window.scrollTo({ top: 0 });

      // Chèche done nan localStorage (pou pwòp itilizatè a) oswa Supabase
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const isOwn = user.name && user.name.toLowerCase().replace(/\s+/g, '') === handle;

      const name = isOwn ? (user.name || handle) : handle;
      const vip  = isOwn ? isVIP() : false;

      // Avatar
      const letter = name.charAt(0).toUpperCase();
      document.getElementById('pubAvatarLetter').textContent = letter;
      const photoSrc = isOwn ? localStorage.getItem(_avatarKey('dob_avatar_photo', user.email)) : '';
      const img = document.getElementById('pubAvatarImg');
      if (photoSrc) { img.src = photoSrc; img.style.display = 'block'; document.getElementById('pubAvatarLetter').style.display = 'none'; }
      else { img.style.display = 'none'; document.getElementById('pubAvatarLetter').style.display = ''; }

      document.getElementById('pubName').textContent = name;
      document.getElementById('pubHandle').textContent = '@' + handle;
      const badge = document.getElementById('pubVipBadge2');
      if (badge) badge.style.display = vip ? 'inline' : 'none';

      // Stats
      const hist = JSON.parse(localStorage.getItem('dob_history') || '[]');
      const wl   = isOwn ? getWatchlist().length : 0;
      const ratings = isOwn ? JSON.parse(localStorage.getItem('dob_ratings_count') || '0') : 0;
      document.getElementById('pubStatFilms').textContent  = isOwn ? hist.length : '—';
      document.getElementById('pubStatList').textContent   = isOwn ? wl : '—';
      document.getElementById('pubStatRating').textContent = isOwn && ratings ? ratings : '—';

      // Dènye fim gade
      const recentEl = document.getElementById('pubRecentFilms');
      const recent = hist.slice(0, 8);
      if (recent.length > 0) {
        recentEl.innerHTML = recent.map(h => `
          <div onclick="openMovieDetail('${h.id}','${h.type||'movie'}')" style="flex-shrink:0;width:80px;cursor:pointer;">
            <div style="height:110px;border-radius:8px;overflow:hidden;background:#1a1a1a;margin-bottom:5px;">
              ${h.posterPath ? `<img src="${h.posterPath}" alt="${h.title}" style="width:100%;height:100%;object-fit:cover;">` : iconFallback(24)}
            </div>
            <p style="font-size:9px;color:#888;text-align:center;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${h.title||''}</p>
          </div>`).join('');
      } else {
        recentEl.innerHTML = '<p style="color:#444;font-size:13px;">Aucun film regardé encore.</p>';
      }
    }

    // Chèche ?movie= nan URL la pou louvri fim dirèkteman (Deep Link)
    (function() {
      const params = new URLSearchParams(location.search);
      const movieId = params.get('movie');
      const movieType = params.get('type') || 'movie';
      if (movieId) {
        const isLocalId = String(movieId).startsWith('local_');
        // Si se yon ID "local_" (soti nan admin-dashboard/Supabase), n oblije
        // tann `syncLocalVideosFromSupabase()` fin chaje anvan n ouvri modal
        // la — otreman LOCAL_VIDEOS poko genyen tit la epi kòd la ap panse
        // se yon ID TMDB, sa ki bay "TMDB error" pou anyen.
        const waitForCatalog = () => {
          if (!isLocalId) return Promise.resolve();
          if (window._localVideosSynced) return Promise.resolve();
          if (window._localVideosSyncPromise) return window._localVideosSyncPromise;
          // Pwomès la poko menm kòmanse (ka rive si script lan pa fin egzekite
          // jiskaske init lan rele l) — tann jiska 6s pou li parèt.
          return new Promise((resolve) => {
            let waited = 0;
            const iv = setInterval(() => {
              waited += 200;
              if (window._localVideosSynced || window._localVideosSyncPromise || waited >= 6000) {
                clearInterval(iv);
                resolve(window._localVideosSyncPromise || Promise.resolve());
              }
            }, 200);
          });
        };
        // Tann sit la chaje anvan ouvri modal
        const tryOpen = (attempts) => {
          if (attempts <= 0) return;
          const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
          if (user && user.name) {
            setTimeout(() => {
              Promise.resolve(waitForCatalog()).finally(() => {
                openMovieDetail(movieId, movieType);
              });
            }, 800);
          } else {
            setTimeout(() => tryOpen(attempts - 1), 500);
          }
        };
        window.addEventListener('load', () => tryOpen(10));
      }
    })();

    // Chèche ?user= nan URL la pou chaje profil piblik
    (function() {
      const params = new URLSearchParams(location.search);
      const userHandle = params.get('user');
      if (userHandle) {
        window.addEventListener('DOMContentLoaded', () => {
          setTimeout(() => loadPublicProfile(userHandle), 300);
        });
      }
    })();
    // ─── FIN PROFIL PIBLIK ───

    async function logout() {
      if (!confirm('Voulez-vous vous déconnecter?')) return;
      const token = getToken();
      if (token) {
        try { await supa.signOut(token); } catch(e) {}
      }
      clearToken();

      try {
        if (window.OneSignalDeferred) {
          window.OneSignalDeferred.push(function (OneSignal) {
            OneSignal.logout().catch(function(e) { console.warn('OneSignal.logout echwe:', e); });
          });
        }
      } catch (e) {}

      // IMPÒTAN: VIP ak foto pwofil te konn estoke sèlman nan localStorage
      // (pou aparèy la, PA pou kont lan) — sa te lakòz yo "eritye" bay
      // nenpòt kont ki konekte apre sou menm telefòn/navigatè a. Efase yo
      // isit pou chak kont kòmanse pwòp.
      ['dob_vip', 'dob_vip_expires', 'dob_vip_code',
       'dob_avatar_photo', 'dob_avatar_color',
       'dob_watchlist', 'dob_free_watched', 'dob_free_bonus'
      ].forEach(function(k) { localStorage.removeItem(k); });

      document.getElementById('navAuth').style.display = 'flex';
      document.getElementById('userProfile').style.display = 'none';
      showPage('homePage');
    }

    // ─── WATCHLIST (Supabase + localStorage fallback) ───
    function getWatchlist() {
      return JSON.parse(localStorage.getItem('dob_watchlist') || '[]');
    }
    function isInWatchlist(id) {
      return getWatchlist().some(m => m.id === id);
    }
    function toggleWatchlist(id, type, title) {
      let wl  = getWatchlist();
      const idx = wl.findIndex(m => m.id === id);
      const added = idx === -1;
      if (!added) wl.splice(idx, 1);
      else wl.push({ id, type, title });
      localStorage.setItem('dob_watchlist', JSON.stringify(wl));
      // Sync Supabase si konekte
      syncWatchlist(wl);
      const btn = document.getElementById(`wlBtn${id}`);
      if (btn) btn.classList.toggle('active', isInWatchlist(id));
      showToast(added ? `✅ "${title}" ajouté à Ma Liste` : `🗑 "${title}" retiré de Ma Liste`);
    }
    async function syncWatchlist(wl) {
      const token = getToken();
      if (!token) return;
      try {
        const user = await supa.getUser(token);
        if (!user.id) return;
        await supa.upsert('watchlists', {
          user_id: user.id,
          items: JSON.stringify(wl),
          updated_at: new Date().toISOString(),
        }, token);
      } catch(e) {}
    }

    // ─── HISTORIQUE (localStorage + Supabase) ───
    function addToHistory(id, type, title, posterPath) {
      // 1) Sove nan localStorage (imedyatman)
      let hist = JSON.parse(localStorage.getItem('dob_history') || '[]');
      hist = hist.filter(h => h.id !== id);
      // Pran genre_ids si disponib nan TMDB cache (window._lastDetailGenres)
      const gids = (window._lastDetailGenres && window._lastDetailGenres.id === id)
        ? window._lastDetailGenres.genre_ids : [];
      hist.unshift({ id, type, title, posterPath, watchedAt: Date.now(), genre_ids: gids });
      hist = hist.slice(0, 30);
      localStorage.setItem('dob_history', JSON.stringify(hist));

      // 2b) Refresh seksyon rekòmandasyon si vizib
      setTimeout(async function() {
        const s = document.getElementById('forYouSection');
        if (s && s.style.display !== 'none') loadForYouSection();
        loadCatalogRecommendations();
        await loadViewCounts();
        renderLocalVideos();
        loadTrendingLocal();
      }, 1500);

      // 2) Sove nan Supabase (azyonn, pa bloke UI)
      const token = getToken();
      const user  = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (token && user.email) {
        fetch(`${SUPABASE_URL}/rest/v1/watch_history`, {
          method : 'POST',
          headers: {
            'apikey'       : SUPABASE_KEY,
            'Authorization': 'Bearer ' + token,
            'Content-Type' : 'application/json',
            'Prefer'       : 'resolution=merge-duplicates,return=minimal',
          },
          body: JSON.stringify({
            user_email  : user.email,
            movie_id    : String(id),
            movie_type  : type,
            movie_title : title,
            poster_path : posterPath || '',
            watched_at  : new Date().toISOString(),
          }),
        }).catch(() => {});
      }
    }

    // ── Formulaire contact "À propos" ──
    // ── Konplete applyLang: footer + newsletter + about + downloads + security ──
    function applyLangExtra() {
      // Newsletter
      const nlT = document.getElementById('nlTitle');       if(nlT) nlT.textContent = t('nl.title');
      const nlD = document.getElementById('nlDesc');        if(nlD) nlD.textContent = t('nl.desc');
      const nlE = document.getElementById('nlEmail');       if(nlE) nlE.placeholder  = t('nl.placeholder');
      const nlB = document.getElementById('nlBtn');         if(nlB) nlB.textContent  = t('nl.btn');
      const nlU = document.getElementById('nlUnsubBtn');    if(nlU) nlU.textContent  = t('nl.unsub');
      const sub = localStorage.getItem('dob_nl_email');
      if (sub) dobShowNlSubscribed(sub);

      // Footer
      const fTag  = document.getElementById('footerTagline');   if(fTag)  fTag.textContent  = t('footer.tagline');
      const fNav  = document.getElementById('footerNavTitle');  if(fNav)  fNav.textContent  = t('footer.nav');
      const fHelp = document.getElementById('footerHelpTitle'); if(fHelp) fHelp.textContent = t('footer.help');
      const fLeg  = document.getElementById('footerLegalTitle');if(fLeg)  fLeg.textContent  = t('footer.legal');
      const fH    = document.getElementById('footerHome');      if(fH)    fH.textContent    = t('footer.home');
      const fM    = document.getElementById('footerMovies');    if(fM)    fM.textContent    = t('footer.movies');
      const fS    = document.getElementById('footerSeries');    if(fS)    fS.textContent    = t('footer.series');
      const fL    = document.getElementById('footerMyList');    if(fL)    fL.textContent    = t('footer.mylist');
      const fO    = document.getElementById('footerOffline');   if(fO)    fO.textContent    = t('footer.offline');
      const fN    = document.getElementById('footerNew');       if(fN)    fN.textContent    = t('footer.new');
      const fA    = document.getElementById('footerAbout');     if(fA)    fA.textContent    = t('footer.about');
      const fC    = document.getElementById('footerContact');   if(fC)    fC.textContent    = t('footer.contact');
      const fF    = document.getElementById('footerFaq');       if(fF)    fF.textContent    = t('footer.faq');
      const fCgu  = document.getElementById('footerCgu');       if(fCgu)  fCgu.textContent  = t('footer.cgu');
      const fPr   = document.getElementById('footerPrivacy');   if(fPr)   fPr.textContent   = t('footer.privacy');
      const fCk   = document.getElementById('footerCookies');   if(fCk)   fCk.textContent   = t('footer.cookies');
      const fCp   = document.getElementById('footerCopy');      if(fCp)   fCp.textContent   = t('footer.copy');

      // About
      const abBack = document.getElementById('aboutBackBtn');   if(abBack) abBack.textContent = t('about.back');
      const abTitl = document.getElementById('aboutPageTitle'); if(abTitl) abTitl.innerHTML  = currentLang==='en' ? 'About <span style="color:#e50914">Us</span>' : 'À <span style="color:#e50914">Propos</span>';
      const abNB   = document.getElementById('aboutNotifBtn');  if(abNB)   abNB.textContent  = t('about.notif.btn');
      const abND   = document.getElementById('aboutNotifDesc'); if(abND)   abND.textContent  = t('about.notif.desc');
      const abSnd  = document.getElementById('aboutSendBtn');   if(abSnd)  abSnd.textContent = t('about.send');
      const abMPh  = document.getElementById('contactMessage'); if(abMPh)  abMPh.placeholder = t('about.msg.placeholder');

      // Downloads
      const dlT  = document.getElementById('dlPageTitle');  if(dlT)  dlT.textContent  = t('dl.title');
      const dlET = document.getElementById('dlEmptyTitle'); if(dlET) dlET.textContent = t('dl.empty.title');
      const dlED = document.getElementById('dlEmptyDesc');  if(dlED) dlED.textContent = t('dl.empty.desc');
      const dlEx = document.getElementById('dlExploreBtn');if(dlEx)  dlEx.textContent = t('dl.explore');
      const dlCl = document.getElementById('dlClearBtn');  if(dlCl)  dlCl.textContent = t('dl.clear');
      const dlSr = document.getElementById('dlSearch');    if(dlSr)  dlSr.placeholder = t('dl.search.ph');

      // Watchlist
      const wlT = document.getElementById('watchlistTitle'); if(wlT) wlT.innerHTML = currentLang==='en'
        ? 'My <span style="color:#e50914">List</span>'
        : 'Ma <span style="color:#e50914">Liste</span>';

      // Sekirite
      const secCh = document.getElementById('btnTogglePass'); if(secCh) secCh.textContent = t('sec.change.pass');
      const secOl = document.getElementById('passOld');        if(secOl) secOl.placeholder  = t('sec.pass.old');
      const secNw = document.getElementById('passNew');        if(secNw) secNw.placeholder  = t('sec.pass.new');
      const secCf = document.getElementById('passConfirm');    if(secCf) secCf.placeholder  = t('sec.pass.confirm');
      const secSb = document.getElementById('passSubmitBtn');  if(secSb) secSb.textContent  = t('sec.submit');
    }

    // ── Newsletter: abonnaman email → Supabase ──
    async function dobSubscribeNewsletter() {
      const input = document.getElementById('nlEmail');
      const btn   = document.getElementById('nlBtn');
      const email = (input?.value || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { dobShowNlMsg('err', t('nl.err')); return; }
      if (btn) { btn.textContent = ''; btn.disabled = true; }
      try {
        const checkRes = await fetch(
          `${SUPABASE_URL}/rest/v1/email_subscribers?email=eq.${encodeURIComponent(email)}&select=id,active`,
          { headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` } }
        );
        const existing = await checkRes.json();
        if (Array.isArray(existing) && existing.length > 0) {
          if (existing[0].active === false) {
            await fetch(`${SUPABASE_URL}/rest/v1/email_subscribers?id=eq.${existing[0].id}`, {
              method: 'PATCH',
              headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json' },
              body: JSON.stringify({ active: true, subscribed_at: new Date().toISOString() })
            });
            localStorage.setItem('dob_nl_email', email);
            dobShowNlSubscribed(email);
            dobShowNlMsg('ok', t('nl.ok'));
          } else {
            dobShowNlMsg('info', t('nl.already'));
          }
        } else {
          const lang = typeof currentLang !== 'undefined' ? currentLang : 'fr';
          await fetch(`${SUPABASE_URL}/rest/v1/email_subscribers`, {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
            body: JSON.stringify({ email, lang, active: true, subscribed_at: new Date().toISOString() })
          });
          localStorage.setItem('dob_nl_email', email);
          dobShowNlSubscribed(email);
          dobShowNlMsg('ok', t('nl.ok'));
          showToast('📬 ' + t('nl.ok'));
          // ── Voye email byenveni via EmailJS ──
          try {
            if (typeof emailjs !== 'undefined') {
              emailjs.send('service_uq2un0r', 'template_j7luk8i', {
                to_email: email,
                subject:  'Bienvenue sur DOBERTO-FLIX!',
                type:     '🎉 Bienvenue',
                title:    'Vous faites partie de la famille!',
                message:  'Merci pour votre inscription. Nous vous enverrons les dernières nouveautés directement dans votre boîte mail. Streaming gratuit, chaque jour!',
                link:     'https://dobertoflix.com'
              });
            }
          } catch(emailErr) {}
        }
      } catch(e) { dobShowNlMsg('err', t('nl.err2')); }
      finally { if (btn) { btn.textContent = t('nl.btn'); btn.disabled = false; } }
    }

    async function dobUnsubscribeNewsletter() {
      const email = localStorage.getItem('dob_nl_email');
      if (!email) return;
      try {
        await fetch(`${SUPABASE_URL}/rest/v1/email_subscribers?email=eq.${encodeURIComponent(email)}`, {
          method: 'PATCH',
          headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ active: false })
        });
        localStorage.removeItem('dob_nl_email');
        const wrap  = document.getElementById('nlFormWrap'); if(wrap)  wrap.style.display  = 'flex';
        const unsub = document.getElementById('nlUnsubBtn'); if(unsub) unsub.style.display = 'none';
        const input = document.getElementById('nlEmail');    if(input) input.value = '';
        dobShowNlMsg('info', currentLang === 'en' ? '👋 Unsubscribed.' : '👋 Désabonnement effectué.');
        setTimeout(() => { const m = document.getElementById('nlMsg'); if(m) m.style.display='none'; }, 3000);
      } catch(e) {}
    }

    function dobShowNlSubscribed(email) {
      const wrap  = document.getElementById('nlFormWrap'); if(wrap)  wrap.style.display  = 'none';
      const unsub = document.getElementById('nlUnsubBtn'); if(unsub) { unsub.style.display = 'inline-block'; unsub.textContent = t('nl.unsub'); }
    }

    function dobShowNlMsg(type, msg) {
      const el = document.getElementById('nlMsg');
      if (!el) return;
      if (type === 'ok')   el.style.cssText = 'display:block;background:rgba(0,190,80,0.1);border:1px solid rgba(0,210,80,0.3);color:#3dff86;padding:10px 14px;border-radius:8px;font-size:13px;font-weight:600;margin:8px auto 0;max-width:400px;';
      else if(type==='err') el.style.cssText = 'display:block;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.3);color:#ff6b6b;padding:10px 14px;border-radius:8px;font-size:13px;font-weight:600;margin:8px auto 0;max-width:400px;';
      else                  el.style.cssText = 'display:block;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:#aaa;padding:10px 14px;border-radius:8px;font-size:13px;font-weight:600;margin:8px auto 0;max-width:400px;';
      el.textContent = msg;
      if (type === 'ok') setTimeout(() => { el.style.display = 'none'; }, 5000);
    }

    function dobSendContact() {
      const email   = document.getElementById('contactEmail')?.value.trim() || '';
      const subject = document.getElementById('contactSubject')?.value || '';
      const message = document.getElementById('contactMessage')?.value.trim() || '';
      const msgEl   = document.getElementById('contactFormMsg');

      if (!subject) {
        if (msgEl) { msgEl.style.cssText='display:block;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.3);color:#ff6b6b;'; msgEl.textContent='⚠ Choisis un sujet.'; } return;
      }
      if (!message) {
        if (msgEl) { msgEl.style.cssText='display:block;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.3);color:#ff6b6b;'; msgEl.textContent='⚠ Écris ton message.'; } return;
      }
      const subjectLabels = { bug:'Bug Report', suggest:'Suggestion', content:'Demande de contenu', account:'Problème de compte', partner:'Partenariat', other:'Message' };
      const subjectLabel  = subjectLabels[subject] || 'Message';
      const body = `${message}${email ? '\n\nRépondre à: ' + email : ''}`;
      const mailto = `mailto:dobertoflix@gmail.com?subject=${encodeURIComponent('[DOBERTO-FLIX] ' + subjectLabel)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      if (msgEl) { msgEl.style.cssText='display:block;background:rgba(0,190,80,0.1);border:1px solid rgba(0,210,80,0.3);color:#3dff86;'; msgEl.textContent='✅ Ouverture de votre client email…'; }
      setTimeout(() => {
        document.getElementById('contactMessage').value = '';
        document.getElementById('contactEmail').value  = '';
        document.getElementById('contactSubject').value = '';
      }, 2000);
    }
    function toggleTheme() {
      const isLight = document.body.classList.toggle('light-mode');
      localStorage.setItem('dob_theme', isLight ? 'light' : 'dark');
      const moonIcon = document.getElementById('iconMoon');
      const sunIcon = document.getElementById('iconSun');
      if (moonIcon && sunIcon) {
        moonIcon.style.display = isLight ? 'none' : 'block';
        sunIcon.style.display = isLight ? 'block' : 'none';
      }
    }
    function initTheme() {
      // Fòse dark mode toujou — retire light-mode si li la
      localStorage.setItem('dob_theme', 'dark');
      document.body.classList.remove('light-mode');
      return;
      const saved = localStorage.getItem('dob_theme');
      // Detekte preferans sistèm
      const preferLight = window.matchMedia('(prefers-color-scheme: light)').matches;
      if (saved === 'light' || (!saved && preferLight)) {
        document.body.classList.add('light-mode');
        const moonIcon = document.getElementById('iconMoon');
        const sunIcon = document.getElementById('iconSun');
        if (moonIcon && sunIcon) { moonIcon.style.display = 'none'; sunIcon.style.display = 'block'; }
      }
    }

    // ─── PAGE TRANSITIONS ───
    function showPage(pageId, pushState = true) {
      try {
        if (pageId !== 'homePage' && typeof _clearHeroTrailer === 'function') {
          _heroTrailerReqId++; // anile nenpòt chajman trailer ki te an kou
          _clearHeroTrailer();
        }
        return _showPageInner(pageId, pushState);
      } catch(e) {
        console.error('showPage error:', e);
        // Sekirite: si yon erè rive, fòse paj la vizib kanmenm
        const target = document.getElementById(pageId);
        if (target) {
          document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
          target.classList.add('active');
        }
      }
    }

    function _showPageInner(pageId, pushState = true) {
      // ── Guard: moun deja konekte → pa kite l wè paj auth yo ──
      const authOnlyPages = ['welcomePage','loginPage','registerPage'];
      const protectedPages = ['profilePage','watchlistPage','downloadsPage'];
      try {
        const u = JSON.parse(localStorage.getItem('currentUser')||'null');
        const hasToken = !!localStorage.getItem('dob_token');
        const loggedIn = (u && u.name) || hasToken;
        if (loggedIn  && authOnlyPages.includes(pageId))  pageId = 'homePage';
        if (!loggedIn && protectedPages.includes(pageId)) pageId = 'loginPage';
      } catch(e) {}

      const current = document.querySelector('.page.active');
      const target  = document.getElementById(pageId);
      if (!target) { show404(); return; }

      // Pouse istwa navigatè a pou bouton Back la travay
      if (pushState) {
        try { history.pushState({ page: pageId }, '', '#' + pageId); } catch(e) {}
      }

      if (current && current !== target) {
        current.style.opacity = '0';
        current.style.transition = 'opacity 0.18s ease';
        setTimeout(() => {
          current.classList.remove('active');
          current.style.opacity = '';
          current.style.transition = '';
          target.classList.add('active');
          target.classList.add('page-enter');
          setTimeout(() => target.classList.remove('page-enter'), 400);
        }, 180);
      } else {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        target.classList.add('active');
        target.classList.add('page-enter');
        setTimeout(() => target.classList.remove('page-enter'), 400);
      }
      if (pageId === 'homePage') {
        renderLocalVideos();
        if (pushState || !window._homePageContentLoaded) {
          window._homePageContentLoaded = true;
          setTimeout(loadMovies, 50);
          setTimeout(() => { if(window.renderHomeSportsWidget) renderHomeSportsWidget(); }, 200);
          setTimeout(() => { if(window.renderHomeWorldCup) renderHomeWorldCup(); }, 250);
          setTimeout(() => { if(window.renderHomeWWE) renderHomeWWE(); }, 300);
        }
        // Restore ?q= and ?genre= from URL
        setTimeout(function() {
          try {
            var urlParams = new URLSearchParams(window.location.search);
            var qParam = urlParams.get('q');
            var genreParam = urlParams.get('genre');
            if (qParam) {
              toggleSearch();
              var inp = document.getElementById('searchInput');
              if (inp) { inp.value = qParam; handleSearch(qParam); }
            } else if (genreParam) {
              var tabBtns = document.querySelectorAll('#mainGenreTabs .tab-btn');
              tabBtns.forEach(function(btn) {
                if (btn.getAttribute('data-tab') === genreParam) { activateTab(btn); }
              });
            }
          } catch(e) {}
        }, 800);
        setTimeout(() => { if(window.renderHomeSportsWidget) renderHomeSportsWidget(); }, 200);
        setTimeout(() => { if(window.renderHomeWorldCup) renderHomeWorldCup(); }, 250);
        setTimeout(() => { if(window.renderHomeWWE) renderHomeWWE(); }, 300);
      }
      if (pageId === 'watchlistPage') setTimeout(renderWatchlist, 200);
      if (pageId === 'downloadsPage') setTimeout(renderDownloads, 200);
      if (pageId === 'profilePage') setTimeout(() => { renderProfileSelector(); renderAccountInfo(); renderWatchHistory(); dobRefreshHero(); refreshParentalUI(); }, 200);
      if (pageId === 'dramaPage') setTimeout(() => loadDramaFiltered('all'), 100);
      if (pageId === 'haitiPage')  setTimeout(() => { renderHaitiPage(); if (typeof loadHaitianTitlesFromSupabase === 'function') loadHaitianTitlesFromSupabase(); }, 100);
      if (pageId === 'liveTVPage') setTimeout(() => renderLiveTVPage(), 100);
      if (pageId === 'sportsPage') setTimeout(() => renderSportsPage(), 100);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Koute bouton Back / Forward navigatè a
    window.addEventListener('popstate', function(e) { if (window._skipNextPopstate) { window._skipNextPopstate = false; return; }
      // Si pleyè videyo a louvri, fèmen l olye navige (evite bug overlap)
      const vidModal = document.getElementById('videoModal');
      if (vidModal && vidModal.style.display !== 'none' && vidModal.style.display !== '') {
        closePlayer(true);
        return;
      }
      // If match modal is open, close it instead of navigating
      const matchModal = document.getElementById('matchDetailModal');
      if (matchModal && matchModal.classList.contains('md-open')) {
        closeMatchDetail(true); // true = called from popstate, don't call history.back()
        return;
      }
      if (e.state && e.state.page) {
        showPage(e.state.page, false); // false = pa pouse ankò nan istwa
      } else {
        // Si pa gen istwa — ale welcomePage oswa homePage
        const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
        showPage('homePage', false);
      }
    });

    // ── Filè sekirite: si yon pub/redirect vòlè paj la pandan videyo a t ap jwe,
    //    verifye REGULYÈMAN (pa sèlman lè yon evènman navigatè fyab deklanche)
    //    ke scroll la pa rete bloke pou gremesi ──
    function _unstickPageIfNeeded() {
      try {
        const vidModal   = document.getElementById('videoModal');
        const trailerModal = document.getElementById('trailerModal');
        const vidOpen    = vidModal && vidModal.style.display !== 'none' && vidModal.style.display !== '';
        const trailerOpen = trailerModal && trailerModal.classList.contains('open');
        const anyOpen = vidOpen || trailerOpen;
        if (!anyOpen && document.body.style.overflow === 'hidden') {
          document.body.style.overflow = '';
        }
      } catch(e) {}
    }
    window.addEventListener('pageshow', _unstickPageIfNeeded);
    window.addEventListener('focus', _unstickPageIfNeeded);
    document.addEventListener('visibilitychange', function() {
      if (document.visibilityState === 'visible') _unstickPageIfNeeded();
    });
    // Verifikasyon regilye — pa depann de okenn evènman, mache kèlkeswa jan redirect la rive
    setInterval(_unstickPageIfNeeded, 1500);

    // ─── LANGUAGE SYSTEM ───
    let currentLang = localStorage.getItem('dob_lang') || 'fr';

    const TRANSLATIONS = {
      fr: {
        'nav.home': 'Accueil', 'nav.films': 'Films', 'nav.series': 'Séries', 'nav.mylist': 'Ma liste',
        'nav.new': 'Nouveautés', 'nav.about': 'À propos',
        'nav.signin': "S'inscrire", 'nav.logout': 'Déconnexion',
        'drawer.nav': 'Navigation', 'drawer.social': 'Social', 'drawer.settings': 'Paramètres', 'drawer.lang': 'Langue',
        'welcome.sub': 'Streaming Illimité',
        'welcome.desc': "Des milliers de films, séries et documentaires. Regardez sur n'importe quel appareil, à tout moment, en qualité HD.",
        'welcome.signup': "S'inscrire Gratuitement", 'welcome.login': 'Se Connecter',
        'welcome.badge': 'Streaming Gratuit · HD',
        'welcome.desc2': 'Films, séries et documentaires en HD — regardez sur tous vos appareils.',
        'stat.titles': 'Titres', 'stat.quality': 'Qualité', 'stat.free': 'Gratuit',
        'feat1.title': 'Films & Séries', 'feat1.sub': 'Milliers de titres',
        'feat2.title': 'Tous appareils', 'feat2.sub': 'Mobile · Web · TV',
        'feat3.title': 'Inscription gratuite', 'feat3.sub': 'Sans carte bancaire',
        'feat4.title': 'VIP disponible', 'feat4.sub': 'Sans pub · $5/mois',
        'login.title': 'Connexion', 'login.subtitle': 'Bon retour parmi nous',
        'login.email.label': 'Adresse Email', 'login.email.ph': 'exemple@email.com',
        'login.pass.label': 'Mot de passe', 'login.pass.ph': 'Votre mot de passe',
        'login.remember': 'Se souvenir de moi', 'login.forgot': 'Mot de passe oublié?',
        'login.btn': 'Se Connecter', 'login.google': 'Se connecter avec Google',
        'login.noaccount': 'Pas encore de compte?', 'login.signup.link': 'S\'inscrire',
        'login.back': "Retour à l'accueil",
        'register.title': 'Créer un compte', 'register.subtitle': 'Commencez à regarder en quelques secondes',
        'register.name.label': 'Nom complet', 'register.name.ph': 'Jean Dupont',
        'register.email.label': 'Adresse Email', 'register.email.ph': 'exemple@email.com',
        'register.pass.label': 'Mot de passe', 'register.pass.ph': 'Minimum 6 caractères',
        'register.confirm.label': 'Confirmer le mot de passe', 'register.confirm.ph': 'Répétez votre mot de passe',
        'register.btn': 'Créer mon compte', 'register.google': "S'inscrire avec Google",
        'register.haveaccount': 'Déjà un compte?', 'register.login.link': 'Se connecter',
        'register.back': "Retour à l'accueil",
        'auth.or': 'ou',
        'hero.badge': 'DOBERTO ORIGINAL', 'hero.watch': '▶ Regarder', 'hero.info': 'ℹ Plus d\'infos',
        'search.placeholder': 'Films, séries...',
        'install.title': 'Installer DOBERTO-FLIX', 'install.desc': "Accès rapide depuis ton écran d'accueil, sans navigateur",
        'install.btn': 'Installer', 'install.later': 'Plus tard',
        'profile.title': 'Mon Profil', 'profile.back': ' Retour',
        'profile.choose': 'CHOISIR UN PROFIL', 'profile.add': '+ Ajouter un profil',
        'profile.name': 'NOM', 'profile.email': 'EMAIL',
        'profile.plan': 'ABONNEMENT', 'profile.since': 'MEMBRE DEPUIS',
        'profile.active': 'PROFIL ACTIF', 'profile.list': 'FILMS DANS MA LISTE',
        'player.close': '✕ Fermer', 'player.nodesc': "Ce film n'a pas encore de fichier vidéo associé.",
        'player.demo': '▶ Jouer une démo', 'player.back': ' Retour',
        'watchlist.empty': 'Ta liste est vide', 'section.similar': 'Titres Similaires',
        'modal.watch': '▶ Regarder', 'modal.mylist': '+ Ma Liste', 'modal.inlist': '✓ Dans Ma Liste',
        // Newsletter
        'nl.title': '📬 Restez informé',
        'nl.desc': 'Recevez les nouvelles sorties directement dans votre boîte mail. Gratuit, sans spam.',
        'nl.placeholder': 'Votre adresse email…',
        'nl.btn': 'S\'abonner',
        'nl.ok': '✅ Abonnement confirmé! Merci 🎬',
        'nl.already': 'Vous êtes déjà abonné(e)!',
        'nl.err': 'Email invalide. Réessayez.',
        'nl.err2': 'Erreur. Réessayez plus tard.',
        'nl.unsub': 'Se désabonner',
        // Footer
        'footer.tagline': 'Le meilleur du cinéma mondial, directement chez vous.',
        'footer.nav': 'Navigation', 'footer.help': 'Aide', 'footer.legal': 'Légal',
        'footer.home': 'Accueil', 'footer.movies': 'Films', 'footer.series': 'Séries',
        'footer.mylist': 'Ma Liste', 'footer.offline': '⬇ Offline', 'footer.new': 'Nouveautés',
        'footer.about': 'Centre d\'aide', 'footer.contact': 'Nous contacter', 'footer.faq': 'FAQ',
        'footer.cgu': 'Conditions d\'utilisation', 'footer.privacy': 'Confidentialité',
        'footer.cookies': 'Cookies',
        'footer.copy': '© 2026 DOBERTO-FLIX. Tous droits réservés.',
        // About page
        'about.title': 'À Propos',
        'about.mission': '🎯 Notre Mission',
        'about.team': '👥 L\'Équipe',
        'about.tech': '⚙ Technologies',
        'about.features': '✨ Fonctionnalités',
        'about.contact': '📬 Nous Contacter',
        'about.notif': '🔔 Notifications Push',
        'about.notif.desc': 'Sois le premier informé des nouvelles sorties et des films ajoutés chaque semaine.',
        'about.notif.btn': '🔔 Activer les notifications',
        'about.msg.placeholder': 'Décrivez votre message ici…',
        'about.send': '✉ Envoyer via Email',
        'about.back': ' Retour',
        // Security
        'sec.change.pass': 'Changer le mot de passe',
        'sec.cancel': '✕ Annuler',
        'sec.submit': 'Mettre à jour le mot de passe',
        'sec.pass.old': 'Mot de passe actuel',
        'sec.pass.new': 'Nouveau mot de passe',
        'sec.pass.confirm': 'Confirmer le nouveau mot de passe',
        // Downloads
        'dl.title': '⬇ Mes Téléchargements',
        'dl.empty.title': 'Aucun film sauvegardé',
        'dl.empty.desc': 'Appuie sur ⬇ Offline dans la fiche d\'un film pour le sauvegarder ici.',
        'dl.explore': '🎬 Explorer les films',
        'dl.clear': '🗑 Tout effacer',
        'dl.search.ph': 'Rechercher dans mes downloads…',
        // Watchlist
        'wl.title': 'Ma Liste',
        // Rating section
        'rating.title': 'Évaluation de la communauté',
        'rating.loading': 'Chargement...',
        'rating.none': 'Aucune évaluation encore',
        'rating.count': 'évaluation(s)',
        'rating.error': 'Erreur de chargement',
        'rating.give': 'Donnez votre étoile:',
        'rating.submit': 'Soumettre',
        'rating.submitting': 'Envoi...',
        'rating.saved': '✓ Étoile sauvegardée!',
        'rating.already': 'Vous avez déjà noté ce film',
        'rating.login': 'Connectez-vous avant d\'évaluer.',
        'rating.min': 'Choisissez au moins 1 étoile.',
        'rating.err.conn': 'Erreur de connexion.',
        // Comments section
        'comment.title': '💬 Commentaires',
        'comment.placeholder': 'Écrire un commentaire...',
        'comment.cancel': 'Annuler',
        'comment.btn': 'Commenter',
        'comment.loading': 'Chargement des commentaires...',
        'comment.err': 'Erreur de chargement des commentaires',
        'comment.none': 'Aucun commentaire encore. Soyez le premier!',
        'comment.error': 'Impossible de charger les commentaires.',
        'vip.chooseplan': 'Choisir un plan', 'vip.payWith': 'Payer avec', 'vip.amountToPay': 'Montant à payer',
        'vip.afterPay.title': '📧 Après le paiement :',
        'vip.afterPay.desc': 'Envoyez une capture d\'écran de la preuve de paiement à',
        'vip.afterPay.desc2': ', avec : votre email de compte et le plan choisi. Vous recevrez votre code VIP par email.',
        'vip.havecode': "J'ai déjà un code VIP",
        'vip.meru.copy': '(appuyez pour copier)', 'vip.meru.copied': 'copié — ouvrez Meru pour envoyer le paiement',
        'vip.plan.week': '1 Semaine', 'vip.plan.month': '1 Mois', 'vip.plan.quarter': '3 Mois', 'vip.plan.year': '1 An',
        'notifprompt.title': 'Activer les notifications ?',
        'notifprompt.sub': 'Restez informé des nouveautés DOBERTO-FLIX directement sur votre téléphone',
        'notifprompt.f1': 'Alertes quand de nouveaux titres trending arrivent',
        'notifprompt.f2': 'Annonces importantes du site (mises à jour, nouveautés)',
        'notifprompt.f3': 'Zéro spam — uniquement du contenu utile',
        'notifprompt.btn': 'Activer les notifications', 'notifprompt.later': 'Pas maintenant',
        'hero.smarttv.title': 'Disponible sur Smart TV',
        'hero.smarttv.sub': 'Fire TV · Android TV · Samsung · LG — ouvrez dobertoflix.com dans le navigateur TV',
        'smarttv.modal.badge': 'DOBERTO-FLIX TV',
        'smarttv.modal.title': 'Votre écran, amélioré',
        'smarttv.modal.desc': "Le mode TV fonctionne uniquement sur le navigateur de votre télévision. Ouvrez l'adresse ci-dessous sur Fire TV, Android TV, Samsung ou LG — pas sur téléphone ou PC.",
        'smarttv.modal.copy': "Copier l'adresse TV",
        'smarttv.modal.continue': 'Continuer la navigation',
        'genre.all': 'Tout', 'genre.adventure': 'Aventure', 'genre.comedy': 'Comédie',
        'genre.drama': 'Drame', 'genre.horror': 'Horreur', 'genre.scifi': 'Science-Fiction',
        'promo.eyebrow': 'Cinéma Haïtien, Sans Limite',
        'promo.tagline': 'Films, séries et documentaires — tout en un seul endroit.',
        'promo.cta': 'Regarder Maintenant',
      },
      en: {
        'nav.home': 'Home', 'nav.films': 'Movies', 'nav.series': 'Series', 'nav.mylist': 'My List',
        'nav.new': 'New', 'nav.about': 'About',
        'nav.signin': 'Sign Up', 'nav.logout': 'Sign Out',
        'drawer.nav': 'Navigation', 'drawer.social': 'Social', 'drawer.settings': 'Settings', 'drawer.lang': 'Language',
        'welcome.sub': 'Unlimited Streaming',
        'welcome.desc': 'Thousands of movies, series and documentaries. Watch on any device, anytime, in HD quality.',
        'welcome.signup': 'Sign Up Free', 'welcome.login': 'Sign In',
        'welcome.badge': 'Free Streaming · HD',
        'welcome.desc2': 'Movies, series and documentaries in HD — watch on any device, anytime.',
        'stat.titles': 'Titles', 'stat.quality': 'Quality', 'stat.free': 'Free',
        'feat1.title': 'Movies & Series', 'feat1.sub': 'Thousands of titles',
        'feat2.title': 'All devices', 'feat2.sub': 'Mobile · Web · TV',
        'feat3.title': 'Free signup', 'feat3.sub': 'No credit card needed',
        'feat4.title': 'VIP available', 'feat4.sub': 'Ad-free · $5/month',
        'login.title': 'Sign In', 'login.subtitle': 'Welcome back',
        'login.email.label': 'Email Address', 'login.email.ph': 'example@email.com',
        'login.pass.label': 'Password', 'login.pass.ph': 'Your password',
        'login.remember': 'Remember me', 'login.forgot': 'Forgot password?',
        'login.btn': 'Sign In', 'login.google': 'Continue with Google',
        'login.noaccount': 'No account yet?', 'login.signup.link': 'Sign Up',
        'login.back': ' Back to home',
        'register.title': 'Create Account', 'register.subtitle': 'Start watching in seconds',
        'register.name.label': 'Full Name', 'register.name.ph': 'John Doe',
        'register.email.label': 'Email Address', 'register.email.ph': 'example@email.com',
        'register.pass.label': 'Password', 'register.pass.ph': 'Minimum 6 characters',
        'register.confirm.label': 'Confirm password', 'register.confirm.ph': 'Repeat your password',
        'register.btn': 'Create my account', 'register.google': 'Sign up with Google',
        'register.haveaccount': 'Already have an account?', 'register.login.link': 'Sign In',
        'register.back': ' Back to home',
        'auth.or': 'or',
        'hero.badge': 'DOBERTO ORIGINAL', 'hero.watch': '▶ Watch', 'hero.info': 'ℹ More info',
        'search.placeholder': 'Movies, series...',
        'install.title': 'Install DOBERTO-FLIX', 'install.desc': 'Quick access from your home screen, no browser needed',
        'install.btn': 'Install', 'install.later': 'Later',
        'profile.title': 'My Profile', 'profile.back': ' Back',
        'profile.choose': 'CHOOSE A PROFILE', 'profile.add': '+ Add a profile',
        'profile.name': 'NAME', 'profile.email': 'EMAIL',
        'profile.plan': 'SUBSCRIPTION', 'profile.since': 'MEMBER SINCE',
        'profile.active': 'ACTIVE PROFILE', 'profile.list': 'FILMS IN MY LIST',
        'player.close': '✕ Close', 'player.nodesc': 'This movie has no video file yet.',
        'player.demo': '▶ Play demo', 'player.back': ' Back',
        'watchlist.empty': 'Your list is empty', 'section.similar': 'Similar Titles',
        'modal.watch': '▶ Watch', 'modal.mylist': '+ My List', 'modal.inlist': '✓ In My List',
        // Newsletter
        'nl.title': '📬 Stay Informed',
        'nl.desc': 'Get new releases directly in your inbox. Free, no spam.',
        'nl.placeholder': 'Your email address…',
        'nl.btn': 'Subscribe',
        'nl.ok': '✅ Subscription confirmed! Thank you 🎬',
        'nl.already': 'You\'re already subscribed!',
        'nl.err': 'Invalid email. Please try again.',
        'nl.err2': 'Error. Please try again later.',
        'nl.unsub': 'Unsubscribe',
        // Footer
        'footer.tagline': 'The best of world cinema, right at your fingertips.',
        'footer.nav': 'Navigation', 'footer.help': 'Help', 'footer.legal': 'Legal',
        'footer.home': 'Home', 'footer.movies': 'Movies', 'footer.series': 'Series',
        'footer.mylist': 'My List', 'footer.offline': '⬇ Offline', 'footer.new': 'New',
        'footer.about': 'Help Center', 'footer.contact': 'Contact us', 'footer.faq': 'FAQ',
        'footer.cgu': 'Terms of Use', 'footer.privacy': 'Privacy Policy',
        'footer.cookies': 'Cookies',
        'footer.copy': '© 2026 DOBERTO-FLIX. All rights reserved.',
        // About page
        'about.title': 'About',
        'about.mission': '🎯 Our Mission',
        'about.team': '👥 The Team',
        'about.tech': '⚙ Technologies',
        'about.features': '✨ Features',
        'about.contact': '📬 Contact Us',
        'about.notif': '🔔 Push Notifications',
        'about.notif.desc': 'Be the first to know about new releases and films added every week.',
        'about.notif.btn': '🔔 Enable notifications',
        'about.msg.placeholder': 'Describe your message here…',
        'about.send': '✉ Send via Email',
        'about.back': ' Back',
        // Security
        'sec.change.pass': 'Change password',
        'sec.cancel': '✕ Cancel',
        'sec.submit': 'Update password',
        'sec.pass.old': 'Current password',
        'sec.pass.new': 'New password',
        'sec.pass.confirm': 'Confirm new password',
        // Downloads
        'dl.title': '⬇ My Downloads',
        'dl.empty.title': 'No saved movies',
        'dl.empty.desc': 'Tap ⬇ Offline on a movie page to save it here.',
        'dl.explore': '🎬 Explore movies',
        'dl.clear': '🗑 Clear all',
        'dl.search.ph': 'Search my downloads…',
        // Watchlist
        'wl.title': 'My List',
        // Rating section
        'rating.title': 'Community Rating',
        'rating.loading': 'Loading...',
        'rating.none': 'No ratings yet',
        'rating.count': 'rating(s)',
        'rating.error': 'Loading error',
        'rating.give': 'Give your star:',
        'rating.submit': 'Submit',
        'rating.submitting': 'Submitting...',
        'rating.saved': '✓ Star saved!',
        'rating.already': 'You already rated this film',
        'rating.login': 'Sign in before rating.',
        'rating.min': 'Choose at least 1 star.',
        'rating.err.conn': 'Connection error.',
        // Comments section
        'comment.title': '💬 Comments',
        'comment.placeholder': 'Write a comment...',
        'comment.cancel': 'Cancel',
        'comment.btn': 'Comment',
        'comment.loading': 'Loading comments...',
        'comment.err': 'Error loading comments',
        'comment.none': 'No comments yet. Be the first!',
        'comment.error': 'Unable to load comments.',
        'vip.chooseplan': 'Choose a plan', 'vip.payWith': 'Pay with', 'vip.amountToPay': 'Amount to pay',
        'vip.afterPay.title': '📧 After paying:',
        'vip.afterPay.desc': 'Send a screenshot of your payment proof to',
        'vip.afterPay.desc2': ', along with: your account email and the plan you chose. You\'ll receive your VIP code by email.',
        'vip.havecode': 'I already have a VIP code',
        'vip.meru.copy': '(tap to copy)', 'vip.meru.copied': 'copied — open Meru to send the payment',
        'vip.plan.week': '1 Week', 'vip.plan.month': '1 Month', 'vip.plan.quarter': '3 Months', 'vip.plan.year': '1 Year',
        'notifprompt.title': 'Enable notifications?',
        'notifprompt.sub': 'Stay updated on DOBERTO-FLIX news right on your phone',
        'notifprompt.f1': 'Alerts when new trending titles arrive',
        'notifprompt.f2': 'Important site announcements (updates, new releases)',
        'notifprompt.f3': 'Zero spam — useful content only',
        'notifprompt.btn': 'Enable notifications', 'notifprompt.later': 'Not now',
        'hero.smarttv.title': 'Available on Smart TV',
        'hero.smarttv.sub': 'Fire TV · Android TV · Samsung · LG — open dobertoflix.com in the TV browser',
        'smarttv.modal.badge': 'DOBERTO-FLIX TV',
        'smarttv.modal.title': 'Your screen, upgraded',
        'smarttv.modal.desc': 'TV mode only works on your television browser. Open the address below on Fire TV, Android TV, Samsung, or LG — not on phone or PC.',
        'smarttv.modal.copy': 'Copy TV address',
        'smarttv.modal.continue': 'Continue browsing',
        'genre.all': 'All', 'genre.adventure': 'Adventure', 'genre.comedy': 'Comedy',
        'genre.drama': 'Drama', 'genre.horror': 'Horror', 'genre.scifi': 'Sci-Fi',
        'promo.eyebrow': 'Haitian Cinema, No Limits',
        'promo.tagline': 'Movies, series and documentaries — all in one place.',
        'promo.cta': 'Watch Now',
      }
    };

    function t(key) {
      return TRANSLATIONS[currentLang]?.[key] || TRANSLATIONS['fr'][key] || key;
    }

    function toggleLang() {
      currentLang = currentLang === 'fr' ? 'en' : 'fr';
      localStorage.setItem('dob_lang', currentLang);
      updateSEOLang(currentLang);
      applyLang();
      // Rechaje tout kontni ak nouvo lang
      const btn = document.getElementById('langBtn');
      if (btn) btn.textContent = currentLang.toUpperCase();
      document.documentElement.lang = currentLang;
      // Reload paj ki louvri a
      const activePage = document.querySelector('.page.active');
      if (activePage && activePage.id === 'homePage') {
        loadMovies();
      }
    }

    function applyLang() {
      const btn = document.getElementById('langBtn');
      if (btn) btn.textContent = currentLang.toUpperCase();
      document.documentElement.lang = currentLang;

      // ── Generic data-dk elements ──
      document.querySelectorAll('[data-dk]').forEach(el => {
        const key = el.getAttribute('data-dk');
        const val = t(key);
        if (val && val !== key) el.textContent = val;
      });

      // ── Navbar links (6) ──
      const navKeys = ['nav.home','nav.films','nav.series','nav.mylist','nav.new','nav.about'];
      document.querySelectorAll('.nav-links a').forEach((a,i) => { if(navKeys[i]) a.textContent = t(navKeys[i]); });
      const loginBtn = document.querySelector('.btn-login');
      if (loginBtn) loginBtn.textContent = t('login.btn');
      const snBtn = document.querySelector('.btn-register-nav');
      if (snBtn) snBtn.textContent = t('nav.signin');
      const logoutLbl = document.querySelector('.logout-label');
      if (logoutLbl) logoutLbl.textContent = t('nav.logout');

      // ── Hero ──
      const hInfo = document.getElementById('heroInfoBtn');
      if (hInfo) hInfo.innerHTML = 'ⓘ ' + (currentLang === 'en' ? 'Details' : 'Détails');
      const hWatch = document.getElementById('heroWatchBtn');
      if (hWatch) hWatch.innerHTML = '▶ ' + (currentLang === 'en' ? 'Play Now' : 'Regarder');

      // ── Profile page ──
      const profileBackBtn = document.getElementById('profileBackBtn');
      if (profileBackBtn) profileBackBtn.textContent = t('profile.back');
      const profilePageTitle = document.getElementById('profilePageTitle');
      if (profilePageTitle) profilePageTitle.innerHTML = currentLang==='en'
        ? 'My <span style="color:#e50914">Profile</span>'
        : 'Mon <span style="color:#e50914">Profil</span>';
      const profileChooseLabel = document.getElementById('profileChooseLabel');
      if (profileChooseLabel) profileChooseLabel.textContent = t('profile.choose');
      const profileAddBtn = document.getElementById('profileAddBtn');
      if (profileAddBtn) profileAddBtn.textContent = t('profile.add');
      // Re-render si paj profil aktif
      if (document.querySelector('#profilePage.active')) renderAccountInfo();

      // ── Welcome page ──
      const eyebrow = document.querySelector('.welcome-eyebrow');
      if (eyebrow) eyebrow.textContent = '✦ ' + t('welcome.sub');
      const wDesc = document.querySelector('.welcome-content p');
      if (wDesc) wDesc.textContent = t('welcome.desc');
      const wSignup = document.querySelector('.welcome-buttons .btn-primary');
      if (wSignup) { const svg = wSignup.querySelector('svg'); wSignup.textContent = ''; if(svg) wSignup.appendChild(svg); wSignup.appendChild(document.createTextNode(' '+t('welcome.signup'))); }
      const wLogin = document.querySelector('.welcome-buttons .btn-secondary');
      if (wLogin) { const svg = wLogin.querySelector('svg'); wLogin.textContent = ''; if(svg) wLogin.appendChild(svg); wLogin.appendChild(document.createTextNode(' '+t('welcome.login'))); }

      // ── Welcome page hardcoded elements ──
      const wb = document.getElementById('welcomeBadge');       if(wb) wb.textContent = t('welcome.badge');
      const wd = document.getElementById('welcomeDesc');        if(wd) wd.textContent = t('welcome.desc2');
      const ws = document.getElementById('welcomeSignupBtn');   if(ws) ws.textContent = t('welcome.signup');
      const wl = document.getElementById('welcomeLoginBtn');    if(wl) wl.textContent = t('welcome.login');
      const st = document.getElementById('statTitles');         if(st) st.textContent = t('stat.titles');
      const sq = document.getElementById('statQuality');        if(sq) sq.textContent = t('stat.quality');
      const sf = document.getElementById('statFree');           if(sf) sf.textContent = t('stat.free');
      const f1t = document.getElementById('feat1Title');        if(f1t) f1t.textContent = t('feat1.title');
      const f1s = document.getElementById('feat1Sub');          if(f1s) f1s.textContent = t('feat1.sub');
      const f2t = document.getElementById('feat2Title');        if(f2t) f2t.textContent = t('feat2.title');
      const f2s = document.getElementById('feat2Sub');          if(f2s) f2s.textContent = t('feat2.sub');
      const f3t = document.getElementById('feat3Title');        if(f3t) f3t.textContent = t('feat3.title');
      const f3s = document.getElementById('feat3Sub');          if(f3s) f3s.textContent = t('feat3.sub');
      const f4t = document.getElementById('feat4Title');        if(f4t) f4t.textContent = t('feat4.title');
      const f4s = document.getElementById('feat4Sub');          if(f4s) f4s.textContent = t('feat4.sub');

      // ── Login page ──
      const loginTitle = document.querySelector('#loginPage h2');
      if (loginTitle) loginTitle.textContent = t('login.title');
      const loginSub = document.querySelector('#loginPage .auth-subtitle');
      if (loginSub) loginSub.textContent = t('login.subtitle');
      const loginLabels = document.querySelectorAll('#loginPage .form-group label');
      if (loginLabels[0]) loginLabels[0].textContent = t('login.email.label');
      if (loginLabels[1]) loginLabels[1].textContent = t('login.pass.label');
      const loginEmailIn = document.getElementById('loginEmail');
      if (loginEmailIn) loginEmailIn.placeholder = t('login.email.ph');
      const loginPassIn = document.getElementById('loginPassword');
      if (loginPassIn) loginPassIn.placeholder = t('login.pass.ph');
      const loginRemember = document.querySelector('#loginPage .remember-me');
      if (loginRemember) { const cb = loginRemember.querySelector('input'); loginRemember.textContent = ''; if(cb) loginRemember.appendChild(cb); loginRemember.appendChild(document.createTextNode(' '+t('login.remember'))); }
      const loginForgot = document.querySelector('#loginPage .forgot-link');
      if (loginForgot) loginForgot.textContent = t('login.forgot');
      const loginSubmit = document.querySelector('#loginForm button[type=submit]');
      if (loginSubmit) loginSubmit.textContent = t('login.btn');
      const loginGoogleBtn = document.querySelector('#loginPage .btn-google');
      if (loginGoogleBtn) { const svg = loginGoogleBtn.querySelector('svg'); loginGoogleBtn.textContent = ''; if(svg) loginGoogleBtn.appendChild(svg); loginGoogleBtn.appendChild(document.createTextNode(' '+t('login.google'))); }
      const loginDivider = document.querySelector('#loginPage .auth-divider');
      if (loginDivider) loginDivider.textContent = t('auth.or');
      const loginFooterLinks = document.querySelectorAll('#loginPage .auth-footer a');
      const loginFooterP = document.querySelector('#loginPage .auth-footer p');
      if (loginFooterP) loginFooterP.innerHTML = t('login.noaccount') + ' <a onclick="showPage(\'registerPage\')" style="color:#e50914;text-decoration:none;font-weight:600;cursor:pointer">' + t('login.signup.link') + '</a>';
      if (loginFooterLinks[1]) loginFooterLinks[1].textContent = t('login.back');

      // ── Register page ──
      const regTitle = document.querySelector('#registerPage h2');
      if (regTitle) regTitle.textContent = t('register.title');
      const regSub = document.querySelector('#registerPage .auth-subtitle');
      if (regSub) regSub.textContent = t('register.subtitle');
      const regLabels = document.querySelectorAll('#registerPage .form-group label');
      if (regLabels[0]) regLabels[0].textContent = t('register.name.label');
      if (regLabels[1]) regLabels[1].textContent = t('register.email.label');
      if (regLabels[2]) regLabels[2].textContent = t('register.pass.label');
      if (regLabels[3]) regLabels[3].textContent = t('register.confirm.label');
      const regNameIn = document.getElementById('regName');
      if (regNameIn) regNameIn.placeholder = t('register.name.ph');
      const regEmailIn = document.getElementById('regEmail');
      if (regEmailIn) regEmailIn.placeholder = t('register.email.ph');
      const regPassIn = document.getElementById('regPassword');
      if (regPassIn) regPassIn.placeholder = t('register.pass.ph');
      const regConfIn = document.getElementById('regConfirm');
      if (regConfIn) regConfIn.placeholder = t('register.confirm.ph');
      const regSubmit = document.querySelector('#registerForm button[type=submit]');
      if (regSubmit) regSubmit.textContent = t('register.btn');
      const regGoogleBtn = document.querySelector('#registerPage .btn-google');
      if (regGoogleBtn) { const svg = regGoogleBtn.querySelector('svg'); regGoogleBtn.textContent = ''; if(svg) regGoogleBtn.appendChild(svg); regGoogleBtn.appendChild(document.createTextNode(' '+t('register.google'))); }
      const regDivider = document.querySelector('#registerPage .auth-divider');
      if (regDivider) regDivider.textContent = t('auth.or');
      const regFooterP = document.querySelector('#registerPage .auth-footer p');
      if (regFooterP) regFooterP.innerHTML = t('register.haveaccount') + ' <a onclick="showPage(\'loginPage\')" style="color:#e50914;text-decoration:none;font-weight:600;cursor:pointer">' + t('register.login.link') + '</a>';
      const regBackLink = document.querySelector('#registerPage .auth-footer > a');
      if (regBackLink) regBackLink.textContent = t('register.back');

      // ── Search ──
      const si = document.getElementById('searchInput');
      if (si) si.placeholder = t('search.placeholder');

      // ── Profile ──
      const profileBackBtnEl = document.getElementById('profileBackBtn');
      if (profileBackBtnEl) profileBackBtnEl.textContent = t('profile.back');

      // ── Install banner ──
      const installT = document.querySelector('#installBanner .install-title');
      if (installT) installT.textContent = t('install.title');
      const installD = document.querySelector('#installBanner .install-desc');
      if (installD) installD.textContent = t('install.desc');
      const installBtn = document.querySelector('#installBanner button:first-of-type');
      if (installBtn) installBtn.textContent = t('install.btn');

      // ── Rating & Comment section ──
      const ratingSectionTitle = document.getElementById('ratingSectionTitle');
      if (ratingSectionTitle) ratingSectionTitle.textContent = t('rating.title');
      const ratingGiveLabel = document.getElementById('ratingGiveLabel');
      if (ratingGiveLabel) ratingGiveLabel.textContent = t('rating.give');
      const submitRatingBtn = document.getElementById('submitRatingBtn');
      if (submitRatingBtn && !submitRatingBtn.disabled) submitRatingBtn.textContent = t('rating.submit');
      const commentSectionTitle = document.getElementById('commentSectionTitle');
      if (commentSectionTitle) {
        const badge = document.getElementById('commentCountBadge');
        const badgeHTML = badge ? badge.outerHTML : '';
        commentSectionTitle.innerHTML = t('comment.title') + ' ' + badgeHTML;
      }
      const commentInput = document.getElementById('commentInput');
      if (commentInput) commentInput.placeholder = t('comment.placeholder');
      const commentCancelBtn = document.getElementById('commentCancelBtn');
      if (commentCancelBtn) commentCancelBtn.textContent = t('comment.cancel');
      const commentSubmitBtn = document.getElementById('commentSubmitBtn');
      if (commentSubmitBtn) commentSubmitBtn.textContent = t('comment.btn');
      const commentsLoading = document.getElementById('commentsLoading');
      if (commentsLoading && commentsLoading.textContent.trim() !== '') commentsLoading.textContent = t('comment.loading');
      const ratingCount = document.getElementById('ratingCount');
      if (ratingCount && (ratingCount.textContent === 'Chaje...' || ratingCount.textContent === '...' || ratingCount.textContent === 'Chargement...')) {
        ratingCount.textContent = t('rating.loading');
      }
    }

    // ─── PWA INSTALL ───
    let deferredPrompt = null;

    // Verifye si deja enstale kòm PWA (standalone mode)
    const isAlreadyInstalled =
      window.navigator.standalone === true ||
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches;

    // Si deja enstale ouswa itilizatè te rejte banner a, kache li
    if (isAlreadyInstalled || localStorage.getItem('dob_install_dismissed')) {
      const b = document.getElementById('installBanner');
      if (b) b.style.display = 'none';
    }

    // Ekout evènman browser — sèlman montre si pa enstale epi pa rejte
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (!isAlreadyInstalled && !localStorage.getItem('dob_install_dismissed')) {
        const m = document.getElementById('installModal');
        if (m) m.style.display = 'flex';
      }
    });

    // Bouton Installer
    function installApp() {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(result => {
          if (result.outcome === 'accepted') {
            dismissInstall();
          }
          deferredPrompt = null;
        });
      } else {
        dismissInstall();
        alert('Pou enstale: Menu navigatè → "Ajouter à l\'écran d\'accueil"');
      }
    }

    function installPWA() { installApp(); }

    function dismissInstall() {
      localStorage.setItem('dob_install_dismissed', '1');
      const m = document.getElementById('installModal');
      if (m) m.style.display = 'none';
      const b = document.getElementById('installBanner');
      if (b) b.style.display = 'none';
      maybeShowNotifPrompt(); // eseye montre popup notifikasyon apre enstalasyon an fèmen
    }

    // ─── NOTIFICATION PROMPT (auto) ───
    function dismissNotifPrompt(permanent) {
      if (permanent !== false) localStorage.setItem('dob_notif_dismissed', '1');
      const m = document.getElementById('notifPromptModal');
      if (m) m.style.display = 'none';
    }

    function maybeShowNotifPrompt() {
      try {
        if (!('Notification' in window)) return;              // pa sipòte
        if (Notification.permission !== 'default') return;    // deja aksepte/refize
        if (localStorage.getItem('dob_notif_dismissed')) return;
        if (document.getElementById('installModal')?.style.display === 'flex') return; // pa chevoche ak install modal
        const m = document.getElementById('notifPromptModal');
        if (m) m.style.display = 'flex';
      } catch(e) {}
    }

    // iOS — pa gen beforeinstallprompt, montre instruksyon manyèl
    function checkiOSInstall() {
      const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const isStandalone = window.navigator.standalone;
      if (isIOS && !isStandalone && !localStorage.getItem('dob_install_dismissed')) {
        const modal = document.getElementById('installModal');
        if (modal) modal.style.display = 'flex';
      }
    }

    // ─── PARTAJ SOSYAL ───
    function shareMovie(title, movieId, type) {
      const url   = `${window.location.origin}/info?movie=${encodeURIComponent(movieId)}&type=${encodeURIComponent(type||'movie')}`;
      const text  = currentLang==='en' ? `🎬 Watch "${title}" on DOBERTO-FLIX!` : `🎬 Regarder "${title}" sur DOBERTO-FLIX !`;
      const sheet = document.createElement('div');
      sheet.id = 'shareSheet';
      sheet.innerHTML = `
        <div onclick="document.getElementById('shareSheet').remove()" style="position:fixed;inset:0;z-index:100100;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px)"></div>
        <div style="position:fixed;bottom:0;left:0;right:0;z-index:100101;background:#1a1a1a;
          border-radius:20px 20px 0 0;padding:24px 20px 36px;animation:slideUp 0.3s ease">
          <div style="width:40px;height:4px;background:#333;border-radius:2px;margin:0 auto 20px"></div>
          <p style="font-size:13px;color:#888;margin-bottom:16px;text-align:center">${currentLang==='en'?'Share':'Partager'} <strong style="color:white">"${title}"</strong></p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px">
            ${[
              { icon:'<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#25D366" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.79.47 3.48 1.29 4.94L2 22l5.28-1.38a9.87 9.87 0 0 0 4.76 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.06c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.11.11-1.79-.11-.41-.13-.94-.31-1.62-.6-2.85-1.23-4.71-4.1-4.85-4.29-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.08 1-2.37.24-.26.53-.32.71-.32h.5c.16 0 .38-.03.58.44.24.57.79 1.96.86 2.1.07.14.11.31.02.5-.09.19-.14.31-.28.47-.14.16-.29.36-.42.48-.14.14-.28.29-.12.57.16.28.71 1.17 1.53 1.9 1.05.93 1.94 1.22 2.22 1.36.28.14.44.12.6-.07.16-.19.68-.79.87-1.06.19-.28.37-.23.63-.14.26.09 1.63.77 1.91.91.28.14.47.21.54.33.07.12.07.68-.17 1.36z"/></svg>', name:'WhatsApp', url:`https://wa.me/?text=${encodeURIComponent(text+' '+url)}` },
              { icon:'<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#1877F2" d="M22 12a10 10 0 1 0-11.5 9.9v-7H7.9V12h2.6V9.8c0-2.6 1.5-4 3.9-4 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 2.9h-2.4v7A10 10 0 0 0 22 12z"/></svg>', name:'Facebook', url:`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}` },
              { icon:'<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#fff" d="M18.9 2H22l-7.6 8.7L23 22h-6.9l-5.4-6.6L4.4 22H1.3l8.1-9.3L1 2h7l4.9 6z"/></svg>', name:'Twitter',  url:`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}` },
              { icon:'<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#8E8E93" d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13zm2 .7v.3l8 5.8 8-5.8v-.3H4zm16 2.4-7.4 5.4a1 1 0 0 1-1.2 0L4 8.6V18h16V8.6z"/></svg>', name:'Email', url:`mailto:?subject=${encodeURIComponent('DOBERTO-FLIX — '+title)}&body=${encodeURIComponent(text+'\n\n'+url)}` },
              { icon:'<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#29B6F6" d="M22 4.5 19 20c-.2.9-.8 1.1-1.6.7l-4.4-3.3-2.1 2c-.2.2-.4.4-.9.4l.3-4.6L18.9 7c.4-.3-.1-.5-.6-.2L7.4 13.6l-4.4-1.4c-1-.3-1-1 .2-1.4L20.6 3.7c.8-.3 1.5.2 1.4.8z"/></svg>', name:'Telegram', url:`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}` },
              { icon:'<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#8E8E93" d="M4 3.5A1.5 1.5 0 0 0 2.5 5v11A1.5 1.5 0 0 0 4 17.5h2v3.3c0 .4.5.7.8.4l4.2-3.7H20a1.5 1.5 0 0 0 1.5-1.5V5A1.5 1.5 0 0 0 20 3.5H4z"/></svg>', name:'SMS', url:`sms:?body=${encodeURIComponent(text+' '+url)}` },
            ].map(s=>`
              <a href="${s.url}" target="_blank" onclick="document.getElementById('shareSheet').remove()"
                style="display:flex;flex-direction:column;align-items:center;gap:8px;
                background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08);
                border-radius:12px;padding:16px 8px;text-decoration:none;transition:background 0.2s"
                onmouseover="this.style.background='rgba(255,255,255,0.1)'"
                onmouseout="this.style.background='rgba(255,255,255,0.05)'">
                <span style="display:flex;align-items:center;justify-content:center;width:28px;height:28px">${s.icon}</span>
                <span style="font-size:11px;color:#888">${s.name}</span>
              </a>`).join('')}
          </div>
          <button onclick="copyShareLink('${url}','${title}')" style="width:100%;background:rgba(255,255,255,0.06);
            border:1px solid rgba(255,255,255,0.1);color:white;padding:13px;border-radius:10px;
            font-family:'DM Sans',sans-serif;font-size:14px;cursor:pointer;display:flex;
            align-items:center;justify-content:center;gap:8px;transition:background 0.2s"
            onmouseover="this.style.background='rgba(255,255,255,0.1)'"
            onmouseout="this.style.background='rgba(255,255,255,0.06)'">
            <svg viewBox="0 0 24 24" width="16" height="16" style="vertical-align:-3px;margin-right:4px"><path fill="none" stroke="white" stroke-width="2" d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.4"/><path fill="none" stroke="white" stroke-width="2" d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.4-1.4"/></svg>${currentLang==='en'?'Copy link':'Copier le lien'}
          </button>
          <button onclick="document.getElementById('shareSheet').remove()" style="width:100%;margin-top:10px;
            background:none;border:none;color:#555;font-family:'DM Sans',sans-serif;font-size:13px;cursor:pointer;padding:8px">
            ${currentLang==='en'?'Cancel':'Annuler'}
          </button>
        </div>`;

      // Essaye Web Share API natif (Android/iOS)
      const isNativeAppShare = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
      if (navigator.share && !isNativeAppShare) {
        navigator.share({ title: 'DOBERTO-FLIX — '+title, text, url }).catch(()=>{});
        return;
      }
      document.body.appendChild(sheet);
    }

    function copyShareLink(url, title) {
      navigator.clipboard.writeText(url).then(() => {
        const btn = document.querySelector('#shareSheet button');
        if (btn) { btn.textContent = '✅ Lien copié!'; setTimeout(()=>{ const s=document.getElementById('shareSheet'); if(s)s.remove(); },1200); }
      }).catch(()=>{ alert('Copie le lien manyèlman:\n'+url); });
    }

    const slideUpStyle = document.createElement('style');
    slideUpStyle.textContent = `@keyframes slideUp { from{transform:translateY(100%)} to{transform:translateY(0)} }`;
    document.head.appendChild(slideUpStyle);
    const shimmerStyle = document.createElement('style');
    shimmerStyle.textContent = `@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }`;
    document.head.appendChild(shimmerStyle);

    // ─── SPLASH SCREEN ───
    function hideSplash() {
      const splash = document.getElementById('splashScreen');
      if (!splash) return;
      if (splash._hiding) return; // evite double appel
      splash._hiding = true;
      // Stoppe toutes les animations infinies immediatement
      splash.style.animation = 'none';
      splash.querySelectorAll('*').forEach(el => el.style.animation = 'none');
      // Rend non-cliquable immediatement (critique sur mobile)
      splash.style.pointerEvents = 'none';
      splash.style.touchAction = 'none';
      splash.style.opacity = '0';
      splash.style.visibility = 'hidden';
      // Remove apres transition (+ display:none comme backup)
      setTimeout(() => {
        splash.style.display = 'none';
        splash.remove();
      }, 650);
    }

    // ─── NOTIFICATIONS PUSH ───
    // ── DOBERTO-FLIX — Web Push VAPID (san Firebase) ──
    const VAPID_PUBLIC_KEY  = 'BPSid0bOKYklg9tz1UVjUDm-9I9EEAEpfpwd3rKNHf_Ll_oFMxDGrkA6YXW8twsPnleMMIh4R_rQNEychRgkCpw';
    const SUPABASE_PUSH_URL = 'https://sviymzflfhyvqlyxkabq.supabase.co/functions/v1/save-push-token';

    function urlBase64ToUint8Array(base64String) {
      const padding = '='.repeat((4 - base64String.length % 4) % 4);
      const base64  = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
      const raw     = window.atob(base64);
      return Uint8Array.from([...raw].map(c => c.charCodeAt(0)));
    }

    async function subscribeToPush() {
      if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
        console.warn('Push: SW oswa PushManager pa disponib');
        return null;
      }
      try {
        // Enskri SW si li pa t enskri toujou
        let reg = await navigator.serviceWorker.getRegistration('/');
        if (!reg) {
          reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
          // Tann li aktive
          await new Promise(resolve => {
            if (reg.active) { resolve(null); return; }
            reg.addEventListener('updatefound', () => {
              const sw = reg.installing;
              sw && sw.addEventListener('statechange', () => {
                if (sw.state === 'activated') resolve(null);
              });
            });
            setTimeout(resolve, 3000); // max 3s timeout
          });
        }
        // Tann SW ready
        const readyReg = await Promise.race([
          navigator.serviceWorker.ready,
          new Promise((_, reject) => setTimeout(() => reject(new Error('SW timeout')), 5000))
        ]);
        // Verifye si déjà abonnen
        let sub = await readyReg.pushManager.getSubscription();
        if (sub) { console.log('Push: déjà abonné'); return sub; }
        // Nouvo subscription
        sub = await readyReg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
        });
        console.log('Push: nouvo subscription', sub.endpoint.slice(0, 50));
        return sub;
      } catch(e) {
        console.error('Push subscribe error:', e.message);
        return null;
      }
    }

    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN2aXltemZsZmh5dnFseXhrYWJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1MjU5OTMsImV4cCI6MjA5NTEwMTk5M30.ih16oYJcIUxz6kSFBAoOaTc4tc5f-XItIBQoQA5_ixU';

    async function savePushSubscription(sub) {
      try {
        // Ajoute user_email si itilizatè konekte — nesesè pou "Kontinye gade" push
        const user       = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const userEmail  = user.email || null;

        const res = await fetch(SUPABASE_PUSH_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
            'apikey': SUPABASE_ANON_KEY
          },
          body: JSON.stringify({ subscription: sub.toJSON(), user_email: userEmail })
        });
        const data = await res.json();
        console.log('Push: subscription sovgade', data);
      } catch(e) {
        console.error('Save subscription error:', e.message);
      }
    }

    function dbg(msg) {
      ['notifStatus','aboutNotifStatus'].forEach(id => {
        const s = document.getElementById(id);
        if (s) s.innerHTML += '<br><small style="color:#aaa">' + msg + '</small>';
      });
    }

    async function requestNotifications() {
      const btns    = ['notifBtn','aboutNotifBtn','notifPromptBtn'].map(id => document.getElementById(id)).filter(Boolean);
      const statuses = ['notifStatus','aboutNotifStatus','notifPromptStatus'].map(id => document.getElementById(id)).filter(Boolean);
      try {
        btns.forEach(btn => { btn.textContent = ' Activation...'; btn.disabled = true; });
        await new Promise(resolve => {
          window.OneSignalDeferred = window.OneSignalDeferred || [];
          OneSignalDeferred.push(async function(OneSignal) {
            await OneSignal.Notifications.requestPermission();
            resolve();
          });
        });
        const granted = window.Notification?.permission === 'granted';
        if (granted) {
          btns.forEach(btn => { btn.textContent = '✅ Notifications activées'; btn.style.background = '#1a6b3a'; btn.disabled = false; });
          statuses.forEach(status => { status.innerHTML = '<span style="color:#4dff91">✅ Tu recevras toutes les nouveautés!</span>'; });
          showToast('🔔 Notifications activées!');
          localStorage.setItem('dob_notif_dismissed', '1');
          setTimeout(dismissNotifPrompt, 900);
        } else {
          btns.forEach(btn => { btn.textContent = '🔔 Activer les notifications'; btn.disabled = false; });
          statuses.forEach(status => { status.innerHTML = '<span style="color:#ff6b6b"> Permission refusée.</span>'; });
        }
      } catch(e) {
        btns.forEach(btn => { btn.textContent = '🔔 Activer les notifications'; btn.disabled = false; });
        statuses.forEach(status => { status.innerHTML = '<span style="color:#ff6b6b"> Erreur: ' + e.message + '</span>'; });
      }
    }

    function checkNotifStatus() {
      ['notifBtn','aboutNotifBtn'].forEach((btnId, i) => {
        const statusId = i === 0 ? 'notifStatus' : 'aboutNotifStatus';
        const btn    = document.getElementById(btnId);
        const status = document.getElementById(statusId);
        if (!btn || !status) return;
        if (!('Notification' in window)) {
          btn.textContent = ' Non supporté';
          btn.style.background = '#333';
          btn.disabled = true;
          return;
        }
        if (Notification.permission === 'granted') {
          btn.textContent = '✅ Notifications activées';
          btn.style.background = '#1a6b3a';
          status.innerHTML = '<span style="color:#4dff91">Tu recevras toutes les nouveautés!</span>';
        } else if (Notification.permission === 'denied') {
          btn.textContent = '🚫 Notifications bloquées';
          btn.style.background = '#333';
          status.innerHTML = '<span style="color:#ff6b6b">Active-les dans les paramètres du navigateur.</span>';
        }
      });
    }

    // ─── INIT ───
    window.onload = async function () {
      initTheme();
      checkiOSInstall();
      checkGoogleCallback();
    if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
      window.Capacitor.Plugins.App.addListener('appUrlOpen', async (event) => {
        const hashIndex = event.url.indexOf('#');
        if (hashIndex === -1) return;
        const params = new URLSearchParams(event.url.substring(hashIndex + 1));
        const access_token = params.get('access_token');
        if (!access_token) return;
        try {
          const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
            headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${access_token}` }
          });
          const user = await res.json();
          if (user && user.email) {
            const name = user.user_metadata?.full_name || user.email.split('@')[0];
            loginUser(name, user.email, access_token);
          }
        } catch (e) { console.error('Google callback error (native):', e); }
        if (window.Capacitor.Plugins.Browser) window.Capacitor.Plugins.Browser.close();
      });
    }
      applyLang();
      _checkPasswordRecoveryLink();

      // Chaje katalòg admin la (film/seri ajoute nan admin-dashboard) —
      // an paralèl, san bloke rès inisyalizasyon an.
      if (typeof syncLocalVideosFromSupabase === 'function') syncLocalVideosFromSupabase();

      // Toujou kache splash apre 2.5s — kèlkeswa sa ki pase
      setTimeout(hideSplash, 1500); // kache splash apre 1.5s GARANTI - pa depann de API
      setTimeout(startHeroSlideshow, 3000);
      // Si install modal la pa t deklanche (deja enstale, oswa browser pa sipòte),
      // eseye montre popup notifikasyon an apre yon ti delè kanmenm.
      setTimeout(maybeShowNotifPrompt, 6000);

      // Service Worker — OneSignal ap jere ServiceWorker li menm (OneSignalSDKWorker.js)

      // Scroll navbar
      window.addEventListener('scroll', () => {
        document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
      });

      // Rande videyo lokal imedyatman
      setTimeout(renderLocalVideos, 100);
      // Init Sports / World Cup / WWE widgets sou Home
      setTimeout(() => { if(window.renderHomeSportsWidget) renderHomeSportsWidget(); }, 600);
      setTimeout(() => { if(window.renderHomeWorldCup) renderHomeWorldCup(); }, 700);
      setTimeout(() => { if(window.renderHomeWWE) renderHomeWWE(); }, 800);
      // Init downloads
      renderDownloads();
      // Notifikasyon "Nouvo fim" — dezaktive (pa pro)

      // ── Verifye sesyon lokèl DABÒ (rapid, pa bloke) ──
      try {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        if (currentUser && currentUser.name) {
          document.getElementById('navAuth').style.display = 'none';
          document.getElementById('userProfile').style.display = 'flex';
          document.getElementById('userName').textContent = currentUser.name.split(' ')[0];
          document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
          dobInitAvatar(); // Aplika foto/kolè sove
          showPage('homePage');
          setTimeout(loadMovies, 200); // Asire filme yo chaje apre DOM aktif
          // Re-senkronize estati VIP REYÈL kont sa a soti nan Supabase —
          // sa a anpeche VIP yon ansyen kont rete "kole" sou aparèy la.
          if (typeof refreshVipStatusFromSupabase === 'function') {
            refreshVipStatusFromSupabase(currentUser.email);
          }
          if (typeof loadAvatarFromSupabase === 'function') {
            loadAvatarFromSupabase(currentUser.email);
          }
          // Verifye Supabase token an background (pa bloke UI)
          const token = getToken();
          if (token) {
            supa.getUser(token).then(user => {
              if (!user || !user.email) clearTokenOnly(); // token ekspire — kenbe sesyon lokal la
            }).catch(() => {}); // ignore erè réseau
          }
          return;
        }
      } catch(e) {}

      // ── Si pa gen sesyon lokèl, eseye Supabase token ──
      const token = getToken();
      if (token) {
        // Montre homePage IMEDYATMAN - pa tann Supabase (evite ekran nwa)
        showPage('homePage');
        setTimeout(loadMovies, 100); // Asire filme yo chaje menm si currentUser pa nan localStorage
        // Verifye token an background san bloke UI
        supa.getUser(token).then(user => {
          if (user && user.email) {
            const name = user.user_metadata?.full_name || user.email.split('@')[0];
            try {
              document.getElementById('navAuth').style.display = 'none';
              document.getElementById('userProfile').style.display = 'flex';
              document.getElementById('userName').textContent = name.split(' ')[0];
              document.getElementById('userAvatar').textContent = name.charAt(0).toUpperCase();
            } catch(e) {}
          } else {
            clearToken();
          }
        }).catch(() => { clearToken(); });
        return;
      }

      // ── Nouvo vizitè — montre akèy la dirèkteman (kreyasyon kont dezaktive tanporèman) ──
      try {
        showPage('homePage');
        setTimeout(loadMovies, 100);
      } catch(e) { console.error(e); }
    };
