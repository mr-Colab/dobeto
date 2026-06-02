  (function() {
    var ADS = [
      { icon:'🌐', bg:'#673de6', title:'🚀 Héberge ton site avec Hostinger', titleEN:'🚀 Host your site with Hostinger', desc:'À partir de $1.99/mois — Rapide, fiable, pas cher!', descEN:'Starting at $1.99/month — Fast, reliable, cheap!', url:'https://hostinger.com?REFERRALCODE=DOBERTO', btn:'Commencer →' }
    ];
    var idx = 0;
    function showAd(i) {
      var ad = ADS[i], lang = localStorage.getItem('lang') || 'fr';
      document.getElementById('bnrIcon').textContent = ad.icon;
      document.getElementById('bnrIcon').style.background = ad.bg;
      document.getElementById('bnrTitle').textContent = lang==='en' ? ad.titleEN : ad.title;
      document.getElementById('bnrDesc').textContent  = lang==='en' ? ad.descEN  : ad.desc;
      document.getElementById('bnrLink').href = ad.url;
      document.getElementById('bnrBtn').href  = ad.url;
      document.getElementById('bnrBtn').textContent = ad.btn;
      document.getElementById('bnrBtn').style.background = ad.bg;
    }
    showAd(0);
    setInterval(function(){ idx=(idx+1)%ADS.length; showAd(idx); }, 8000);
  })();

// ============================================================
// MAIN APP
// ============================================================
    // ─── TMDB CONFIG ───
    // 🔑 Ranplase ak pwòp kle API ou a: https://www.themoviedb.org/settings/api
    const TMDB_PROXY  = 'https://sviymzflfhyvqlyxkabq.supabase.co/functions/v1/tmdb-proxy';
    const FANART_PROXY = 'https://sviymzflfhyvqlyxkabq.supabase.co/functions/v1/fanart-proxy';
    const TMDB_BASE  = 'https://api.themoviedb.org/3';
    const IMG_BASE   = 'https://image.tmdb.org/t/p';
    let   DEMO_MODE  = false; // Pral otomatikman pase true si TMDB echwe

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

    // ─── TMDB FETCH ───
    // ── Fanart.tv — jwenn imaj HD pou yon fim ──
    async function fanart(imdbId, type='movies') {
      try {
        const url = `${FANART_PROXY}?type=${type}&id=${imdbId}`;
        const res = await fetch(url);
        if (!res.ok) return null;
        return await res.json();
      } catch(e) { return null; }
    }

    async function tmdb(endpoint, params='') {
      const apiLang = (typeof currentLang !== 'undefined' && currentLang === 'en') ? 'en-US' : 'fr-FR';
      const url = `${TMDB_PROXY}?endpoint=${encodeURIComponent(endpoint)}&language=${apiLang}&params=${encodeURIComponent(params)}`;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('TMDB ' + res.status);
        const data = await res.json();
        return data;
      } catch(e) {
        try {
          const url2 = `${TMDB_PROXY}?endpoint=${encodeURIComponent(endpoint)}&params=${encodeURIComponent(params)}`;
          const res2 = await fetch(url2);
          if (!res2.ok) throw new Error('TMDB error');
          return res2.json();
        } catch(e2) {
          DEMO_MODE = true;
          throw e2;
        }
      }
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
    ];
    const DEMO_SERIES = [
      { id:1396,  name:"Breaking Bad",   poster_path:"/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",   vote_average:9.5, first_air_date:"2008-01-20", genre_ids:[18,80,53] },
      { id:1399,  name:"Game of Thrones",poster_path:"/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",  vote_average:9.3, first_air_date:"2011-04-17", genre_ids:[18,14,28] },
      { id:66732, name:"Stranger Things",poster_path:"/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",   vote_average:8.7, first_air_date:"2016-07-15", genre_ids:[18,9648,878] },
      { id:63174, name:"Lucifer",         poster_path:"/4EYPN5mVIhKLfxGruy7Dy41dTVn.jpg", vote_average:8.1, first_air_date:"2016-01-25", genre_ids:[18,9648,35] },
      { id:60625, name:"Rick and Morty",  poster_path:"/gdIrmf2DdY5mgN6ycVP0XlzKzbE.jpg", vote_average:9.2, first_air_date:"2013-12-02", genre_ids:[16,35,878] },
      { id:1418,  name:"The Big Bang Theory", poster_path:"/ooBGRQBdbGzBV6ZZ70rsFHjivkk.jpg", vote_average:8.1, first_air_date:"2007-09-24", genre_ids:[35] },
    ];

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

    // ─── VIDEYO LOKAL — Rende HTML dirèkteman ───
    function renderLocalVideos() {
      const localEl = document.getElementById('localVideos');
      if (!localEl || LOCAL_VIDEOS.length === 0) return;
      localEl.innerHTML = LOCAL_VIDEOS.map(v => {
        const isSeries = v.type === 'tv' && v.seasons;
        const onclick = isSeries
          ? `openSeriesPage('${v.id}')`
          : `openPlayer('${v.archiveId||v.driveId}','${v.title.replace(/'/g,"\\'")}','${v.poster||''}','${v.year}','${v.rating}')`;
        return `
        <div class="movie-card" onclick="${onclick}">
          <div class="card-thumb" style="background:linear-gradient(135deg,#1a0008,#3d0010);position:relative;overflow:hidden">
            ${v.poster
              ? `<img src="${v.poster}" style="width:100%;height:270px;object-fit:cover" alt="${v.title}">`
              : `<div style="width:100%;height:270px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px">
                   <span style="font-size:52px">🎬</span>
                   <span style="font-size:11px;color:rgba(255,255,255,0.4);text-align:center;padding:0 12px">${v.title}</span>
                 </div>`}
            <span class="card-hd" style="background:#e50914;color:white;border:none;font-size:9px">EXCLUSIF</span>
            ${isSeries ? '<span class="card-genre-tag" style="background:#1a1aff">SÉRIE</span>' : `<span class="card-genre-tag">${v.genre}</span>`}
            <div class="card-overlay"><div class="play-circle">${isSeries ? '▶ EP' : '▶'}</div></div>
          </div>
          <div class="card-info">
            <h4 title="${v.title}">${v.title}</h4>
            <div class="card-meta">
              <span class="rating">⭐ ${v.rating}</span>
              <span class="dot">•</span>
              <span>${v.year}</span>
              <span class="dot">•</span>
              <span style="color:#e50914;font-size:10px;font-weight:700">${isSeries ? `${v.seasons[0].episodes.length} EP` : '▶ DISPO'}</span>
            </div>
          </div>
        </div>`;
      }).join('');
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
      return `${IMG_BASE}/${size}${path}`;
    }

    function createMovieCard(item, type='movie') {
      const title   = item.title || item.name || 'Inconnu';
      const date    = item.release_date || item.first_air_date || '';
      const year    = date ? date.slice(0,4) : '—';
      const rating  = item.vote_average ? item.vote_average.toFixed(1) : '—';
      const genre   = genreNames(item.genre_ids);
      const poster  = posterUrl(item.poster_path);
      const safeTitle = title.replace(/'/g,"&apos;").replace(/"/g,"&quot;");

      const thumb = poster
        ? `<img src="${poster}" alt="${safeTitle}" style="width:100%;height:270px;object-fit:cover;display:block;" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
        : '';
      const fallback = `<div style="width:100%;height:270px;background:linear-gradient(135deg,#1a1a2e,#16213e);display:${poster?'none':'flex'};align-items:center;justify-content:center;font-size:44px">🎬</div>`;

      // Verifye si gen fim lokal ki matche ak titre sa a
      const normalize = s => (s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
      const localV = LOCAL_VIDEOS.find(v => {
        const vk = normalize(v.title); const tk = normalize(title);
        return vk === tk || vk.includes(tk.slice(0,10)) || tk.includes(vk.slice(0,10));
      });
      const dispo = localV ? `<span style="color:#e50914;font-size:10px;font-weight:700">▶ DISPO</span>` : '';
      const clickAction = localV
        ? (localV.type==='tv' && localV.seasons
            ? `openSeriesPage('${localV.id}')`
            : `openPlayer('${localV.archiveId||localV.driveId}','${localV.title.replace(/'/g,"\\'")}','${localV.poster||''}','${localV.year}','${localV.rating}')`)
        : `openMovieDetail(${item.id},'${type}')`;

      return `
        <div class="movie-card" onclick="${clickAction}">
          <div class="card-thumb" style="position:relative;overflow:hidden">
            ${thumb}${fallback}
            <span class="card-hd">HD</span>
            ${genre ? `<span class="card-genre-tag">${genre}</span>` : ''}
            ${localV ? `<span style="position:absolute;top:6px;left:6px;background:#e50914;color:white;font-size:9px;font-weight:700;padding:2px 6px;border-radius:3px;letter-spacing:0.5px">DISPO</span>` : ''}
          </div>
          <div class="card-info">
            <h4 title="${safeTitle}">${title}</h4>
            <div class="card-meta">
              <span class="rating">⭐ ${rating}</span>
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
        : `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:36px">🎬</div>`;
      return `
        <div class="top10-card" onclick="openMovieDetail(${item.id},'${type}')">
          <div class="top10-num">${index+1}</div>
          <div class="top10-thumb">${thumb}</div>
        </div>`;
    }

    function createProgressCard(item, type='movie') {
      const title  = item.title || item.name || '';
      const poster = item.backdrop_path ? `${IMG_BASE}/w500${item.backdrop_path}` : posterUrl(item.poster_path,'w342');
      const prog   = item._progress || Math.floor(Math.random()*70)+15;
      const safeTitle = title.replace(/'/g,"&apos;");
      const thumb = poster
        ? `<img src="${poster}" alt="${safeTitle}" style="width:100%;height:100%;object-fit:cover;" loading="lazy">`
        : `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:36px">🎬</div>`;

      // Verifye si gen videyo lokal ki koresponn
      const normalize = s => (s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
      const localV = LOCAL_VIDEOS.find(v => {
        const vk = normalize(v.title); const tk = normalize(title);
        return vk.includes(tk.slice(0,8)) || tk.includes(vk.slice(0,8));
      });
      const clickAction = localV
        ? (localV.type==='tv' && localV.seasons
            ? `openSeriesPage('${localV.id}')`
            : `openPlayer('${localV.archiveId||localV.driveId}','${localV.title.replace(/'/g,"\\'")}','${localV.poster||''}','${localV.year}','${localV.rating}')`)
        : `openMovieDetail(${item.id},'${type}')`;

      return `
        <div class="progress-card" onclick="${clickAction}">
          <div class="progress-thumb" style="position:relative">
            ${thumb}
            <div class="progress-bar-container">
              <div class="progress-bar" style="width:${prog}%"></div>
            </div>
          </div>
          <div class="progress-info">
            <h4>${title}</h4>
            <span>${prog}% regardé</span>
          </div>
        </div>`;
    }

    // ─── LOAD SECTIONS ───
    async function loadSection(elId, data, type='movie', builder=createMovieCard) {
      const el = document.getElementById(elId);
      if (!el) return;
      el.innerHTML = skeletonCards();
      await new Promise(r => setTimeout(r, 300)); // laisser skeleton apparaître
      el.innerHTML = data.map(m => builder(m, type)).join('');
    }

    async function loadMovies() {
      const ids = ['popularMovies','newMovies','trendingSeries','top10Movies','continueWatching'];
      ids.forEach(id => { const el=document.getElementById(id); if(el) el.innerHTML=skeletonCards(); });

      try {
        let popular, nowPlaying, trending, topRated, tvTrending;

        if (DEMO_MODE) {
          // Utilise les données de démo si pas de clé
          popular    = { results: DEMO_MOVIES };
          nowPlaying = { results: [...DEMO_MOVIES].reverse() };
          trending   = { results: DEMO_MOVIES.slice(0,8) };
          topRated   = { results: [...DEMO_MOVIES].sort((a,b) => b.vote_average - a.vote_average) };
          tvTrending = { results: DEMO_SERIES };
        } else {
          [popular, nowPlaying, trending, topRated, tvTrending] = await Promise.all([
            tmdb('/movie/popular'),
            tmdb('/movie/now_playing'),
            tmdb('/trending/all/week'),
            tmdb('/movie/top_rated'),
            tmdb('/tv/popular'),
          ]);
        }

        // Hero — Chaje ak TMDB trending si LOCAL_VIDEOS vid
        if (LOCAL_VIDEOS.length === 0 && trending?.results?.length > 0) {
          const heroMovies = trending.results.filter(m => m.backdrop_path).slice(0, 5);
          heroMovies.forEach(m => {
            if (!m.title) m.title = m.name;
            if (!m.release_date) m.release_date = m.first_air_date;
          });
          startHeroTmdbSlideshow(heroMovies);
        }

        // Videyo lokal — deja rele nan showPage, pa bezwen repete
        const popHtml = popular.results.slice(0,12).map(m => createMovieCard(m,'movie')).join('');
        revealSection('popularMovies', popHtml);

        const newHtml = nowPlaying.results.slice(0,12).map(m => createMovieCard(m,'movie')).join('');
        setTimeout(() => revealSection('newMovies', newHtml), 150);

        const serHtml = tvTrending.results.slice(0,12).map(m => createMovieCard(m,'tv')).join('');
        setTimeout(() => revealSection('trendingSeries', serHtml), 300);

        const top10Html = topRated.results.slice(0,10).map((m,i) => createTop10Card(m,i,'movie')).join('');
        setTimeout(() => revealSection('top10Movies', top10Html), 450);

        // Chaje Black Shows
        setTimeout(() => initBlackShowsSection(), 380);
        // Chaje Top 2024
        setTimeout(() => initTop2024Section(), 420);
        // Chaje seksyon Anime
        setTimeout(() => loadAnimeSection(), 500);
        // Chaje seksyon Drama
        setTimeout(() => loadDramaSection(), 650);
        // Chaje seksyon Òrè
        setTimeout(() => initHorrorSection(), 800);
        // Chaje seksyon Fighters on Screen
        setTimeout(() => initFightersSection(), 950);
        // Chaje seksyon Séries Courtes
        setTimeout(() => initShortSeriesSection(), 1100);
        // Chaje seksyon Kids / Cartoons
        setTimeout(() => initKidsSection(), 1250);
        // Chaje Upcoming Calendar
        setTimeout(() => initUpcomingSection(), 1400);
        // Chaje Zone de combat Shorts
        setTimeout(() => initCombatShortsSection(), 1550);
        // Chaje Anime Dubbed (English)
        setTimeout(() => initAnimeDubbedSection(), 1700);
        // Chaje Romance
        setTimeout(() => initRomanceSection(), 1850);
        // Chaje Hot Short TV
        setTimeout(() => initHotShortTVSection(), 2000);
        // Chaje Fantasy World
        setTimeout(() => initFantasyWorldSection(), 2150);
        // Chaje Live-Action Animated Fantasy
        setTimeout(() => initLiveActionFantasySection(), 2300);
        // Chaje Zombies Attacking
        setTimeout(() => initZombiesSection(), 2450);
        // Chaje Marvel Movies
        setTimeout(() => initMarvelSection(), 2600);
        // Chaje DC Movies
        setTimeout(() => initDCSection(), 2750);
        // Chaje Adventure
        setTimeout(() => initAdventureSection(), 2900);
        // Chaje Epic Fantasy
        setTimeout(() => initEpicFantasySection(), 3050);
        // Chaje Christmas Films
        setTimeout(() => initChristmasSection(), 3200);
        // Chaje End of The World
        setTimeout(() => initEndOfWorldSection(), 3350);
        // Chaje Sex Love & Crime
        setTimeout(() => initSexLoveCrimeSection(), 3500);
        // Chaje Lurking Monsters
        setTimeout(() => initLurkingMonstersSection(), 3650);

        const contMovies = popular.results.slice(1,5).map(m => ({...m, _progress: Math.floor(Math.random()*70)+15}));
        const contHtml = contMovies.map(m => createProgressCard(m,'movie')).join('');
        setTimeout(() => revealSection('continueWatching', contHtml), 100);

      } catch(err) {
        console.error('TMDB Error:', err);
        DEMO_MODE = true;
        // Fallback konplè nan done statik si API echwe
        revealSection('popularMovies', DEMO_MOVIES.map(m => createMovieCard(m,'movie')).join(''));
        revealSection('trendingSeries', DEMO_SERIES.map(m => createMovieCard(m,'tv')).join(''));
        revealSection('top10Movies', DEMO_MOVIES.slice(0,8).map((m,i) => createTop10Card(m,i,'movie')).join(''));
        revealSection('newMovies', [...DEMO_MOVIES].reverse().map(m => createMovieCard(m,'movie')).join(''));
        revealSection('continueWatching', DEMO_MOVIES.slice(0,4).map(m => createProgressCard(m,'movie')).join(''));
        renderLocalVideos();
      }
    }

    // ─── ANIME SECTION ───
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
          ? { results: DEMO_SERIES }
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
        const [kDrama, cDrama] = await Promise.all([
          tmdb('/discover/tv', '&with_genres=18&with_origin_country=KR&sort_by=popularity.desc'),
          tmdb('/discover/tv', '&with_genres=18&with_origin_country=CN&sort_by=popularity.desc')
        ]);
        const kr = (kDrama.results||[]).filter(m=>m.poster_path).slice(0,12);
        const cn = (cDrama.results||[]).filter(m=>m.poster_path).slice(0,12);
        revealSection('kDramaRow', kr.length ? kr.map(m=>createMovieCard(m,'tv')).join('') : DEMO_SERIES.map(m=>createMovieCard(m,'tv')).join(''));
        setTimeout(()=>revealSection('cDramaRow', cn.length ? cn.map(m=>createMovieCard(m,'tv')).join('') : DEMO_SERIES.map(m=>createMovieCard(m,'tv')).join('')), 200);
      } catch(e) {
        if(kEl) revealSection('kDramaRow', DEMO_SERIES.map(m=>createMovieCard(m,'tv')).join(''));
        if(cEl) revealSection('cDramaRow', DEMO_SERIES.map(m=>createMovieCard(m,'tv')).join(''));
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
          ? { results: DEMO_MOVIES }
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
          ? { results: DEMO_MOVIES }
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
          ? { results: DEMO_SERIES }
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
          ? [{ results: DEMO_MOVIES }, { results: DEMO_SERIES }]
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
        const combined = [
          ...(movies.results||[]).slice(0,8).map(m=>({...m,_type:'movie'})),
          ...(series.results||[]).slice(0,8).map(m=>({...m,_type:'tv'}))
        ].filter(m=>m.poster_path)
         .sort((a,b)=>{
           const da=a.release_date||a.first_air_date||'9999';
           const db=b.release_date||b.first_air_date||'9999';
           return da.localeCompare(db);
         })
         .slice(0,14);

        const html = (combined.length ? combined : DEMO_MOVIES).map(m => {
          const raw   = m.release_date || m.first_air_date || '';
          let dateTag = '';
          if (raw) {
            const d = new Date(raw);
            const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
            dateTag = `<div style="position:absolute;top:8px;left:8px;background:linear-gradient(135deg,#00c6ff,#0072ff);color:white;font-size:11px;font-weight:800;padding:4px 8px;border-radius:8px;line-height:1.2;text-align:center;z-index:2">
              <div>${months[d.getMonth()]}</div><div style="font-size:15px">${d.getDate()}</div>
            </div>`;
          }
          const title = m.title||m.name||'';
          const poster = m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : '';
          return `<div class="movie-card" onclick="showToast('📅 ${title.replace(/'/g,"\\'")} bientôt disponible!')" style="flex-shrink:0;width:140px">
            <div class="card-thumb" style="position:relative;overflow:hidden">
              <img src="${poster}" alt="${title}" style="width:100%;height:210px;object-fit:cover;display:block" onerror="this.style.display='none'">
              ${dateTag}
              <div style="position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,rgba(0,0,0,0.85));padding:20px 8px 8px">
                <div style="color:rgba(255,100,100,0.9);font-size:11px;font-weight:700">🔥 ${Math.floor(Math.random()*15000+3000).toLocaleString()} booked</div>
              </div>
            </div>
            <div class="card-info">
              <h4 style="font-size:12px">${title}</h4>
              <div style="color:#00c6ff;font-size:11px;font-weight:600;margin-top:4px;cursor:pointer">☰+ Rappel!</div>
            </div>
          </div>`;
        }).join('');
        revealSection('upcomingRow', html);
      } catch(e) {
        revealSection('upcomingRow', DEMO_MOVIES.map(m => createMovieCard(m,'movie')).join(''));
      }
    }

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
          ? { results: DEMO_MOVIES }
          : await tmdb('/discover/movie', '&with_genres=28&sort_by=popularity.desc&vote_count.gte=50&with_runtime.lte=60');
        const list = (data.results||DEMO_MOVIES).filter(m=>m.poster_path).slice(0,14);
        revealSection('combatShortsRow', (list.length?list:DEMO_MOVIES).map(m=>{
          const title = m.title||m.name||'';
          const poster = m.poster_path?`https://image.tmdb.org/t/p/w342${m.poster_path}`:'';
          return `<div class="movie-card" onclick="openMovieModal(${m.id},'movie')" style="flex-shrink:0;width:140px">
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
              <div class="card-meta"><span class="rating">⭐ ${m.vote_average ? m.vote_average.toFixed(1) : '—'}</span></div>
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
          ? { results: DEMO_MOVIES }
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
              <div class="card-meta"><span class="rating">⭐ ${rating}</span><span class="dot">•</span><span>${year}</span></div>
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
          ? { results: DEMO_SERIES }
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
          ? { results: DEMO_MOVIES }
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
          ? [{ results: DEMO_MOVIES }, { results: DEMO_SERIES }]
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
          ? [{ results: DEMO_MOVIES }, { results: DEMO_SERIES }]
          : await Promise.all([
              tmdb('/discover/movie', '&with_keywords=180547|186547|10539&sort_by=popularity.desc&vote_count.gte=50'),
              tmdb('/discover/tv', '&with_keywords=180547|186547&sort_by=popularity.desc&vote_count.gte=30')
            ]);
        const combined = [
          ...(mov.results || []).slice(0, 8).map(m => ({...m, _mediaType: 'movie'})),
          ...(ser.results || []).slice(0, 6).map(m => ({...m, _mediaType: 'tv'}))
        ].filter(m => m.poster_path);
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
        const data = await tmdb('/discover/movie', `&with_keywords=180547|186547|10539&sort_by=popularity.desc&vote_count.gte=50&page=${_zombiesPage}`);
        if (data.results && data.results.length)
          el.insertAdjacentHTML('beforeend', data.results.slice(0,14).map(m=>createMovieCard(m,'movie')).join(''));
      } catch(e) {}
    }

    // ─── MARVEL MOVIES ───
    async function initMarvelSection() {
      const el = document.getElementById('marvelRow');
      if (!el) return;
      el.innerHTML = skeletonCards();
      try {
        const data = DEMO_MODE
          ? { results: DEMO_MOVIES }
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
          ? { results: DEMO_MOVIES }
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
          ? { results: DEMO_MOVIES }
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
          ? { results: DEMO_MOVIES }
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
          ? { results: DEMO_MOVIES }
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
              <div class="card-meta"><span class="rating">⭐ ${rating}</span><span class="dot">•</span><span>${year}</span></div>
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
          ? { results: DEMO_MOVIES }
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
          ? { results: DEMO_MOVIES }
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
              <div class="card-meta"><span class="rating">⭐ ${rating}</span><span class="dot">•</span><span>${year}</span></div>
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
          ? [{ results: DEMO_MOVIES }, { results: DEMO_MOVIES }]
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
              ${poster ? `<img src="${poster}" alt="${safeTitle}" style="width:100%;height:270px;object-fit:cover;display:block" loading="lazy" onerror="this.style.display='none'">` : '<div style="width:100%;height:270px;background:linear-gradient(135deg,#0a0f0a,#0d2010);display:flex;align-items:center;justify-content:center;font-size:44px">👁️</div>'}
              <span class="card-hd">HD</span>
              <span class="card-genre-tag" style="background:rgba(0,80,20,0.85)">Monster</span>
              <div class="card-overlay"><div class="play-circle">▶</div></div>
            </div>
            <div class="card-info">
              <h4 title="${safeTitle}">${title}</h4>
              <div class="card-meta"><span class="rating">⭐ ${rating}</span><span class="dot">•</span><span>${year}</span></div>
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
          ? { results: DEMO_MOVIES }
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
        'kdrama': { fn: () => showPage('dramaPage'), label: 'K-Drama' },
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
        closeModal();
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
      // Eseye Fanart pou hero background
      let bg = movie.backdrop_path ? `${IMG_BASE}/original${movie.backdrop_path}` : '';
      try {
        if (movie.imdb_id) {
          const fa = await fanart(movie.imdb_id, 'movies');
          const hdBg = fa?.moviebackground?.[0]?.url;
          if (hdBg) bg = hdBg;
        }
      } catch(e) {}
      const heroBg = document.querySelector('.hero-bg');
      if (heroBg && bg) {
        heroBg.style.background = `
          linear-gradient(to right, rgba(0,0,0,0.92) 35%, rgba(0,0,0,0.2) 70%, transparent),
          linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.5) 30%, transparent 60%),
          url('${bg}') center/cover`;
      }
      const titleEl = document.querySelector('.hero-title');
      if (titleEl) titleEl.innerHTML = movie.title || movie.name || 'DOBERTO';
      const descEl = document.querySelector('.hero p');
      if (descEl && movie.overview) descEl.textContent = movie.overview.slice(0,180) + '…';
      const ratingEl = document.querySelector('.hero-rating');
      if (ratingEl) ratingEl.textContent = `⭐ ${movie.vote_average?.toFixed(1)||'—'}`;
      const yearEl = document.querySelectorAll('.hero-meta span')[2];
      if (yearEl) yearEl.textContent = (movie.release_date||'').slice(0,4)||'—';
      // Bouton "Regarder" → ouvre détail
      const playBtn = document.querySelector('.btn-play');
      if (playBtn) playBtn.onclick = () => openMovieDetail(movie.id,'movie');
      const infoBtn = document.querySelector('.btn-info');
      if (infoBtn) infoBtn.onclick = () => openMovieDetail(movie.id,'movie');
    }

    // ─── MODAL DÉTAIL ───
    async function openMovieDetail(id, type='movie') {
      // ── 1. Chèche lokal pa ID ──
      let localMatch = LOCAL_VIDEOS.find(v =>
        String(v.driveId) === String(id) ||
        String(v.archiveId) === String(id) || String(v.id) === String(id)
      );

      if (localMatch) {
        if (localMatch.type === 'tv' && localMatch.seasons) openSeriesPage(localMatch.id);
        else openPlayer(localMatch.archiveId||localMatch.driveId, localMatch.title, localMatch.poster||'', localMatch.year, localMatch.rating);
        return;
      }

      // ── 2. Ouvè modal TMDB — bouton Regarder ap chèche lokal pa titre ──

      const modal = document.getElementById('movieModal');
      const content = document.getElementById('modalContent');
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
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
        const year    = (movie.release_date || movie.first_air_date || '').slice(0,4);
        const rating  = movie.vote_average?.toFixed(1) || '—';
        const runtime = movie.runtime ? `${Math.floor(movie.runtime/60)}h ${movie.runtime%60}m` : '';
        const genres  = (movie.genres||[]).map(g=>g.name).join(' · ') || genreNames(movie.genre_ids);
        const poster  = posterUrl(movie.poster_path,'w500');
        let backdrop  = movie.backdrop_path ? `${IMG_BASE}/w1280${movie.backdrop_path}` : '';

        // ── Fanart.tv — chèche imaj HD ──
        try {
          const imdbId = movie.imdb_id || (movie.external_ids?.imdb_id) || '';
          if (imdbId) {
            const fanartType = type === 'tv' ? 'tv' : 'movies';
            const fa = await fanart(imdbId, fanartType);
            if (fa) {
              // Backdrop HD
              const hdBg = fa.moviebackground?.[0]?.url || fa.showbackground?.[0]?.url;
              if (hdBg) backdrop = hdBg;

              // Logo fim (si disponib)
              const logoUrl = fa.hdmovielogo?.[0]?.url || fa.hdtvlogo?.[0]?.url || fa.movielogo?.[0]?.url;
              if (logoUrl) {
                window._fanartLogo = logoUrl;
              } else {
                window._fanartLogo = null;
              }

              // Poster HD
              const hdPoster = fa.movieposter?.[0]?.url || fa.tvposter?.[0]?.url;
              if (hdPoster && !movie.poster_path) backdrop = hdPoster;
            }
          }
        } catch(e) { window._fanartLogo = null; }
        const cast    = (credits.cast||[]).slice(0,6);
        const trailer = (videos.results||[]).find(v=>v.type==='Trailer'&&v.site==='YouTube');
        const similarMovies = (similar.results||[]).slice(0,6);

        // Ajoute nan istwa visionnage
        addToHistory(id, type, title, movie.poster_path||'');
        // Aktive bouton sous-titres
        setTimeout(function(){ if(typeof activateSubtitleBtn==='function') activateSubtitleBtn(id); }, 500);

        content.innerHTML = `
          <!-- Backdrop -->
          <div id="modalBackdropArea" style="position:relative;height:320px;overflow:hidden;border-radius:14px 14px 0 0">
            ${window._fanartLogo ? `<img src="${window._fanartLogo}" style="position:absolute;bottom:60px;left:24px;max-height:60px;max-width:200px;object-fit:contain;z-index:3;filter:drop-shadow(0 2px 8px rgba(0,0,0,0.8));">` : ''}
            ${backdrop ? `<img src="${backdrop}" style="width:100%;height:100%;object-fit:cover;object-position:top" alt="${title}">` : '<div style="height:320px;background:linear-gradient(135deg,#1a1a2e,#16213e)"></div>'}
            <div style="position:absolute;inset:0;background:linear-gradient(to top,#111 0%,transparent 60%)"></div>
          </div>

          <!-- Info principale -->
          <div style="display:flex;gap:24px;padding:0 28px 24px;margin-top:-80px;position:relative">
            <div style="flex-shrink:0">
              ${poster ? `<img src="${poster}" alt="${title}" style="width:130px;border-radius:8px;box-shadow:0 8px 30px rgba(0,0,0,0.8);display:block">` : ''}
            </div>
            <div style="padding-top:50px">
              <h2 style="font-family:'Bebas Neue',sans-serif;font-size:32px;letter-spacing:1px;margin-bottom:8px">${title}</h2>
              <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:13px;color:#888;margin-bottom:16px">
                <span style="color:#f5c518;font-weight:700">⭐ ${rating}</span>
                ${year ? `<span>• ${year}</span>` : ''}
                ${runtime ? `<span>• ${runtime}</span>` : ''}
                <span style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);padding:1px 8px;border-radius:3px;font-size:11px">HD</span>
              </div>
              ${genres ? `<div style="font-size:12px;color:#e50914;font-weight:600;margin-bottom:12px;letter-spacing:0.5px">${genres}</div>` : ''}
              ${movie.tagline ? `<p style="font-style:italic;color:#666;font-size:14px;margin-bottom:12px">"${movie.tagline}"</p>` : ''}
            </div>
          </div>

          <!-- Boutons action -->
          <div style="display:flex;gap:12px;padding:0 28px 24px;flex-wrap:wrap">
            <button onclick="closeModal();(type==='tv'?openVidsrcSeries:openPlayer)(${id},'${title.replace(/'/g,"\\'").replace(/"/g,'\\"')}','${movie.poster_path||''}','${year}','${rating}')"
              style="background:white;color:black;padding:11px 28px;border-radius:4px;font-weight:700;font-size:15px;border:none;cursor:pointer;display:flex;align-items:center;gap:8px">
              ▶ Regarder
            </button>
            ${trailer ? `<button onclick="playTrailerInModal('${trailer.key}','${title.replace(/'/g,"\\'").replace(/"/g,'\\"')}')"
              style="background:rgba(229,9,20,0.15);color:#e50914;padding:11px 22px;border-radius:4px;font-weight:700;font-size:15px;border:1px solid rgba(229,9,20,0.4);cursor:pointer;display:flex;align-items:center;gap:8px;transition:all 0.2s"
              onmouseover="this.style.background='rgba(229,9,20,0.28)'" onmouseout="this.style.background='rgba(229,9,20,0.15)'">
              🎬 Trailer
            </button>` : ''}
            <button onclick="toggleWatchlist(${id},'${type}','${title.replace(/'/g,"\\'")}')" id="wlBtn${id}" style="background:rgba(255,255,255,0.08);color:white;padding:11px 24px;border-radius:4px;font-size:15px;border:1px solid rgba(255,255,255,0.2);cursor:pointer">
              ${isInWatchlist(id) ? '✓ Dans Ma Liste' : '+ Ma Liste'}
            </button>
            <button id="offlineBtn${id}" onclick="saveForOffline(${id},'${type}','${title.replace(/'/g,"\\'")}','${movie.poster_path||''}','${year}')"
              style="background:rgba(0,200,100,0.1);color:#00c864;padding:11px 18px;border-radius:4px;font-size:15px;border:1px solid rgba(0,200,100,0.25);cursor:pointer;transition:all 0.2s" title="Sauvegarder hors-ligne">
              ${_downloads&&_downloads.find(d=>d.id===id) ? '✓ Sauvegardé' : '⬇ Offline'}
            </button>
            <button onclick="shareMovie('${title.replace(/'/g,"\\'").replace(/"/g,'\\"')}',${id},'${type}')" style="background:rgba(255,255,255,0.08);color:white;padding:11px 18px;border-radius:4px;font-size:15px;border:1px solid rgba(255,255,255,0.2);cursor:pointer" title="Partager">
              📤
            </button>
          </div>

          <!-- Synopsis -->
          <div style="padding:0 28px 24px">
            <h4 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#888;margin-bottom:10px">Synopsis</h4>
            <p style="font-size:14px;line-height:1.7;color:rgba(255,255,255,0.75)">${movie.overview || 'Pas de description disponible.'}</p>
          </div>

          <!-- Cast -->
          ${cast.length ? `
          <div style="padding:0 28px 24px">
            <h4 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#888;margin-bottom:12px">Casting</h4>
            <div style="display:flex;gap:10px;overflow-x:auto;padding-bottom:8px">
              ${cast.map(a => `
                <div onclick="closeModal();openActorPage(${a.id},'${(a.name||'').replace(/'/g,"\\'")}')" style="flex-shrink:0;text-align:center;width:80px;cursor:pointer;transition:transform 0.2s" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                  <div style="width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,#1a1a2e,#333);margin:0 auto 6px;overflow:hidden;border:2px solid rgba(229,9,20,0.3)">
                    ${a.profile_path ? `<img src="${IMG_BASE}/w185${a.profile_path}" style="width:100%;height:100%;object-fit:cover" alt="${a.name}">` : '<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:24px">👤</div>'}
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
                return `<div onclick="closeModal();setTimeout(()=>openMovieDetail(${m.id},'${type}'),100)" style="flex-shrink:0;width:90px;cursor:pointer">
                  <div style="height:130px;border-radius:6px;overflow:hidden;background:#1a1a1a;margin-bottom:6px">
                    ${p ? `<img src="${p}" alt="${t}" style="width:100%;height:100%;object-fit:cover">` : '<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:28px">🎬</div>'}
                  </div>
                  <p style="font-size:10px;color:#ccc;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.title||m.name}</p>
                </div>`;
              }).join('')}
            </div>
          </div>` : ''}
        `;
      } catch(err) {
        content.innerHTML = `<div style="padding:40px;text-align:center;color:#888">Erè: pa kapab chaje detay fim nan.<br><small>${err.message}</small></div>`;
      }
    }

    function closeModal() {
      document.getElementById('movieModal').style.display = 'none';
      document.body.style.overflow = '';
    }
    document.getElementById('movieModal').addEventListener('click', function(e) {
      if (e.target === this) closeModal();
    });

    // ─── WATCHLIST RENDER ───

    // ─── GENRE TABS (fix — filtre tout seksyon yo) ───
    const GENRE_IDS = { 'Action':28, 'Comédie':35, 'Horreur':27, 'Romance':10749, 'Sci-Fi':878 };

    async function activateTab(btn) {
      document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      const label = btn.textContent.replace(/^[\s\S]*?(\w)/,'$1').trim().split(' ')[0];
      const fullLabel = btn.textContent.replace(/^[^\w]+/,'').trim();

      if (fullLabel === 'Tout') { loadMovies(); return; }

      if (fullLabel === 'Séries') {
        await filterAllSections('tv', null);
        return;
      }
      if (fullLabel === 'Anime') {
        await filterAllSections('anime', null);
        return;
      }
      if (fullLabel === 'Top 10') {
        await filterAllSections('top10', null);
        return;
      }
      const genreId = GENRE_IDS[fullLabel.replace(/^(Action|Comédie|Horreur|Romance|Sci-Fi).*/, '$1')];
      if (genreId) await filterAllSections('genre', genreId);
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
          const data = DEMO_MODE ? {results:DEMO_MOVIES} : await tmdb('/movie/top_rated');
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
        if (av) { av.textContent = p.name.charAt(0); av.style.background = p.color; }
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
                <div style="color:#f5c518;font-size:26px;font-weight:900;line-height:1;">$10</div>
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
              <a href="mailto:dobertojean35@gmail.com?subject=Abonnement%20VIP%20DOBERTO-FLIX&body=Bonjour%20Doberto%2C%20je%20souhaite%20m%27abonner%20VIP%20sur%20DOBERTO-FLIX%20pour%2010%24%2Fmois."
                style="display:flex;align-items:center;justify-content:center;gap:8px;background:#e50914;color:white;padding:13px;border-radius:8px;font-weight:700;font-size:14px;text-decoration:none;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg>
                S'abonner — $10 / mois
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
      const el = document.getElementById('watchHistory');
      if (!el) return;
      const hist = JSON.parse(localStorage.getItem('dob_history')||'[]');
      if (!hist.length) {
        el.innerHTML = '<p style="color:#555;font-size:13px;padding:8px 0">Aucun film regardé récemment.</p>';
        return;
      }
      el.innerHTML = hist.map(h => {
        const poster = h.posterPath ? `${IMG_BASE}/w185${h.posterPath}` : '';
        const ago = timeAgo(h.watchedAt);
        return `<div onclick="openMovieDetail(${h.id},'${h.type}')" style="flex-shrink:0;width:90px;cursor:pointer;transition:transform 0.2s"
          onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
          <div style="height:130px;border-radius:6px;overflow:hidden;background:#1a1a1a;margin-bottom:6px">
            ${poster?`<img src="${poster}" style="width:100%;height:100%;object-fit:cover">`:'<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:28px">🎬</div>'}
          </div>
          <p style="font-size:10px;color:#ccc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${h.title}</p>
          <p style="font-size:9px;color:#555;margin-top:2px">${ago}</p>
        </div>`;
      }).join('');
    }

    function clearHistory() {
      if (!confirm('Effacer tout l\'historique?')) return;
      localStorage.removeItem('dob_history');
      renderWatchHistory();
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
            { q:"Comment contacter le support?", a:"Envoie un email à dobertojean35@gmail.com par email à dobertojean35@gmail.com." },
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
          <p><strong>Dernière mise à jour:</strong> 2025</p>
          <p>En utilisant DOBERTO-FLIX, vous acceptez les présentes conditions.</p>
          <h4>1. Utilisation du service</h4>
          <p>DOBERTO-FLIX est une plateforme de streaming personnelle. Le contenu est fourni à titre informatif et de divertissement.</p>
          <h4>2. Compte utilisateur</h4>
          <p>Vous êtes responsable de la confidentialité de votre mot de passe. Ne partagez pas vos identifiants.</p>
          <h4>3. Propriété intellectuelle</h4>
          <p>Tout le contenu affiché appartient à leurs propriétaires respectifs. DOBERTO-FLIX respecte les droits d'auteur.</p>
          <h4>4. Limitation de responsabilité</h4>
          <p>DOBERTO-FLIX ne peut être tenu responsable des interruptions de service ou des contenus tiers.</p>
          <h4>5. Contact</h4>
          <p>Pour toute question: dobertojean35@gmail.com</p>`
      },
      privacy: {
        title: "Politique de confidentialité",
        content: `
          <p><strong>Dernière mise à jour:</strong> 2025</p>
          <h4>Données collectées</h4>
          <p>Nous collectons uniquement: votre email, votre nom d'affichage, et vos préférences de visionnage.</p>
          <h4>Utilisation des données</h4>
          <p>Vos données sont utilisées uniquement pour: personnaliser votre expérience, sauvegarder votre liste et historique.</p>
          <h4>Stockage</h4>
          <p>Vos données sont stockées de façon sécurisée via Supabase (chiffrement AES-256).</p>
          <h4>Vos droits</h4>
          <p>Vous pouvez demander la suppression de votre compte à tout moment en contactant: dobertojean35@gmail.com</p>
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
            📧 dobertojean35@gmail.com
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
          Email : dobertojean35@gmail.com</p>`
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
      handleSearch('');
    }

    function renderSearchDefault() {
      // Recent
      const recents = getRecentSearches();
      const recentSec = document.getElementById('recentSection');
      const recentList = document.getElementById('recentList');
      if (recents.length && recentSec && recentList) {
        recentSec.style.display = 'block';
        recentList.innerHTML = recents.map(r => `
          <div onclick="document.getElementById('searchInput').value='${r.replace(/'/g,"\'")}';handleSearch('${r.replace(/'/g,"\'")}');"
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
      document.getElementById('searchOverlay').style.display = 'none';
    }

    async function handleSearch(query) {
      clearTimeout(searchTimer);
      const clearBtn = document.getElementById('searchClearBtn');
      const defaultView = document.getElementById('searchDefaultView');
      const resultsView = document.getElementById('searchResultsView');
      const results = document.getElementById('searchResults');
      const noResult = document.getElementById('searchNoResult');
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
          const items = (data.results||[]).filter(m => m.media_type !== 'person').slice(0,36);
          _lastSearchResults = items;
          if (!items.length) {
            results.innerHTML = '';
            noResult.style.display = 'block';
            return;
          }
          addRecentSearch(query);
          applySearchFilters();
        } catch(e) {
          results.innerHTML = `<div style="color:#666;font-size:14px;padding:20px;grid-column:1/-1;">Erreur de recherche.</div>`;
        }
      }, 350);
    }
    // ─── FILTRE AVANSE ───
    var _lastSearchResults = [];

    function applySearchFilters() {
      const year    = document.getElementById('filterYear')?.value || '';
      const rating  = document.getElementById('filterRating')?.value || '';
      const lang    = document.getElementById('filterLang')?.value || '';
      const type    = document.getElementById('filterType')?.value || '';
      const resetBtn = document.getElementById('resetFiltersBtn');
      const infoEl   = document.getElementById('searchFilterInfo');
      const hasFilter = year || rating || lang || type;
      if (resetBtn) resetBtn.style.display = hasFilter ? 'block' : 'none';

      let filtered = [..._lastSearchResults];
      if (year) {
        if (year === '2010s') filtered = filtered.filter(m => { const y = parseInt((m.release_date||m.first_air_date||'').slice(0,4)); return y>=2010&&y<=2019; });
        else if (year === '2000s') filtered = filtered.filter(m => { const y = parseInt((m.release_date||m.first_air_date||'').slice(0,4)); return y>=2000&&y<=2009; });
        else if (year === 'classic') filtered = filtered.filter(m => parseInt((m.release_date||m.first_air_date||'').slice(0,4)) < 2000);
        else filtered = filtered.filter(m => (m.release_date||m.first_air_date||'').startsWith(year));
      }
      if (rating) filtered = filtered.filter(m => (m.vote_average||0) >= parseFloat(rating));
      if (lang)   filtered = filtered.filter(m => m.original_language === lang);
      if (type)   filtered = filtered.filter(m => (m.media_type||'movie') === type);

      const results = document.getElementById('searchResults');
      const noResult = document.getElementById('searchNoResult');
      if (infoEl) {
        if (hasFilter) {
          infoEl.style.display = 'block';
          infoEl.textContent = `${filtered.length} résultat(s) avec filtres`;
        } else { infoEl.style.display = 'none'; }
      }
      if (!filtered.length) { results.innerHTML=''; noResult.style.display='block'; return; }
      noResult.style.display='none';
      results.innerHTML = filtered.map(m => {
        const t = m.title||m.name||'';
        const p = posterUrl(m.poster_path,'w185');
        const y = (m.release_date||m.first_air_date||'').slice(0,4);
        const mt = m.media_type||(m.title?'movie':'tv');
        return `<div onclick="closeSearch();openMovieDetail(${m.id},'${mt}')" style="cursor:pointer;transition:transform 0.2s"
          onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'">
          <div style="position:relative;height:155px;border-radius:8px;overflow:hidden;background:#1a1a1a;margin-bottom:6px">
            ${p?`<img src="${p}" style="width:100%;height:100%;object-fit:cover" alt="${t}">`:'<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:28px">🎬</div>'}
            <div style="position:absolute;bottom:0;left:0;right:0;padding:6px;background:linear-gradient(transparent,rgba(0,0,0,0.85));">
              <div style="color:rgba(255,255,255,0.5);font-size:9px;">${y}${y?' · ':''}${mt==='tv'?'Série':'Film'}</div>
            </div>
          </div>
          <p style="font-size:11px;font-weight:600;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.3;color:white;">${t}</p>
        </div>`;
      }).join('');
    }

    function resetSearchFilters() {
      ['filterYear','filterRating','filterLang','filterType'].forEach(id => {
        const el = document.getElementById(id); if(el) el.value='';
      });
      applySearchFilters();
    }

    // ─── PAJ AKTÈ ───
    async function openActorPage(personId, personName) {
      closeModal();
      const page = document.getElementById('actorPage');
      if (!page) return;
      page.style.display = 'block';
      document.getElementById('actorName').textContent = personName || '';
      document.getElementById('actorMovies').innerHTML = skeletonCards ? skeletonCards() : '';
      showPage('actorPage');
      try {
        const [details, credits] = await Promise.all([
          tmdb(`/person/${personId}`),
          tmdb(`/person/${personId}/combined_credits`)
        ]);
        // Foto aktè
        const photo = details.profile_path ? `${IMG_BASE}/w342${details.profile_path}` : '';
        document.getElementById('actorPhoto').src = photo;
        document.getElementById('actorPhoto').style.display = photo ? 'block' : 'none';
        document.getElementById('actorBio').textContent = details.biography ? details.biography.slice(0,300) + (details.biography.length>300?'…':'') : '';
        document.getElementById('actorBday').textContent = details.birthday ? `🎂 ${details.birthday}` : '';
        document.getElementById('actorPlace').textContent = details.place_of_birth ? `📍 ${details.place_of_birth}` : '';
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
                  <img src="${IMG_BASE}/w185${m.poster_path}" style="width:100%;height:100%;object-fit:cover" alt="${t}" loading="lazy">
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
      const poster = posterPath ? `${IMG_BASE}/w92${posterPath}` : '';
      const notif = document.createElement('div');
      notif.id = 'newMovieNotif';
      notif.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          ${poster?`<img src="${poster}" style="width:44px;height:60px;border-radius:6px;object-fit:cover;flex-shrink:0;" alt="">`:'<div style="width:44px;height:60px;border-radius:6px;background:#1a1a1a;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">🎬</div>'}
          <div>
            <div style="font-size:10px;color:#e50914;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:3px;">🔔 Nouveau film ajouté</div>
            <div style="font-size:13px;font-weight:700;color:white;line-height:1.2;">${title}</div>
          </div>
          <button onclick="this.closest('#newMovieNotif').remove()" style="margin-left:auto;background:none;border:none;color:rgba(255,255,255,0.4);font-size:18px;cursor:pointer;flex-shrink:0;padding:0;">✕</button>
        </div>`;
      Object.assign(notif.style, {
        position:'fixed', bottom:'80px', left:'50%', transform:'translateX(-50%) translateY(20px)',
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
          notif.style.opacity='0'; notif.style.transform='translateX(-50%) translateY(20px)';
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
        if (btn) { btn.textContent='✓ Sauvegardé'; btn.style.background='rgba(0,200,100,0.2)'; btn.style.borderColor='rgba(0,200,100,0.5)'; }
        renderDownloads();
        setTimeout(function(){ if(modal) modal.style.display='none'; }, 1800);
      });
    }

    function removeDownload(id) {
      _downloads = _downloads.filter(d=>d.id!==id);
      localStorage.setItem('dob_downloads', JSON.stringify(_downloads));
      renderDownloads();
      showToast('Supprimé des téléchargements');
    }

    function renderDownloads() {
      const grid = document.getElementById('downloadsGrid');
      const empty = document.getElementById('downloadsEmpty');
      if (!grid) return;
      if (!_downloads.length) {
        grid.innerHTML=''; if(empty) empty.style.display='block'; return;
      }
      if(empty) empty.style.display='none';
      grid.innerHTML = _downloads.map(d=>`
        <div style="position:relative;">
          <div onclick="openMovieDetail(${d.id},'${d.type}')" style="cursor:pointer;">
            <div style="height:155px;border-radius:8px;overflow:hidden;background:#1a1a1a;margin-bottom:6px;position:relative;">
              ${d.poster?`<img src="${IMG_BASE}/w185${d.poster}" style="width:100%;height:100%;object-fit:cover" loading="lazy" alt="">`:'<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:28px">🎬</div>'}
              <div style="position:absolute;bottom:6px;right:6px;background:rgba(0,200,100,0.9);border-radius:4px;padding:2px 6px;font-size:9px;font-weight:700;color:white;">✓ Sauvegardé</div>
            </div>
            <p style="font-size:11px;font-weight:600;color:white;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${d.title}</p>
            <p style="font-size:10px;color:#666;">${d.year||''}</p>
          </div>
          <button onclick="removeDownload(${d.id})" style="position:absolute;top:6px;right:6px;background:rgba(229,9,20,0.85);border:none;color:white;width:22px;height:22px;border-radius:50%;font-size:11px;cursor:pointer;">✕</button>
        </div>`).join('');
    }

    function showToast(msg) {
      const t = document.getElementById('notifToast');
      if (!t) return;
      t.textContent = msg;
      t.classList.add('show');
      setTimeout(()=>t.classList.remove('show'), 2500);
    }

    // Fermer recherche avec Escape
    document.addEventListener('keydown', e => { if(e.key==='Escape') { closeSearch(); closePlayer(); } });

    // ─── KATALÒG VIDEYO LOKAL ───
    const LOCAL_VIDEOS = [
      // ── Ajoute plis fim isit ──
      // {
      //   id: 'local_2',
      //   title: "Non fim",
      //   type: 'movie',  // oswa 'tv'
      //   genre: 'Action',
      //   year: '2024',
      //   driveId: 'GOOGLE_DRIVE_ID_ICI',
      //   poster: '',
      //   description: "Deskripsyon fim nan...",
      //   rating: '7.5',
      // },
      // ── Egzanp seri ──
      // {
      //   id: 'local_s1',
      //   title: "Non Seri",
      //   type: 'tv',
      //   genre: 'Drame',
      //   year: '2024',
      //   driveId: '', // Drive ID premye episòd
      //   poster: '',
      //   description: "Deskripsyon seri a...",
      //   rating: '8.0',
      //   episodes: [
      //     { season: 1, episode: 1, title: "Pilote", driveId: 'ID_S01E01' },
      //     { season: 1, episode: 2, title: "Épisode 2", driveId: 'ID_S01E02' },
      //   ]
      // },

    ]; // Fèmen LOCAL_VIDEOS

    function getArchiveEmbedUrl(archiveId) {
      return `https://archive.org/embed/${archiveId}`;
    }



    function openPlayer(movieId, title, posterPath, year, rating) {
      // Si fim lokal (Google Drive / Archive), pa montre lang selector
      const isLocal = LOCAL_VIDEOS.some(v =>
        String(v.driveId) === String(movieId) ||
        String(v.archiveId) === String(movieId) ||
        String(v.id) === String(movieId)
      );
      if (isLocal) {
        _openPlayerDirect(movieId, title, posterPath, year, rating);
        return;
      }
      showLangSelector('movie', [movieId, title, posterPath, year, rating]);
    }

    function _openPlayerDirect(movieId, title, posterPath, year, rating) {
      // ── Fèmen trailer si li louvri ──
      closeTrailerModal();

      currentMovieData = { movieId, title, posterPath, year, rating };
      const modal = document.getElementById('videoModal');
      modal.style.display = 'flex';
      modal.style.flexDirection = 'column';
      document.body.style.overflow = 'hidden';
      if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock();

      document.getElementById('playerTitle').textContent = title;
      document.getElementById('playerMeta').textContent = `${year} · ⭐ ${rating}`;
      document.getElementById('noVideoTitle').textContent = title;

      // ── Montre pub anvan fim kòmanse ──
      showAdOverlay(() => {
        _startActualPlayback(movieId, title, posterPath, year, rating);
      });
    }

    function _startActualPlayback(movieId, title, posterPath, year, rating) {
      const video    = document.getElementById('mainVideo');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');
      const posterEl = document.getElementById('playerPoster');

      // ── 1. Si movieId se yon Vimeo ID dirèkteman (7-11 chif) ──
      if (movieId && /^[0-9]{7,11}$/.test(String(movieId))) {
        return;
      }

      // ── 2. Chèche nan LOCAL_VIDEOS pa ID egzak ──
      let local = LOCAL_VIDEOS.find(v =>
        String(v.driveId) === String(movieId) ||
        String(v.archiveId) === String(movieId) ||
        String(v.id) === String(movieId)
      );

      // ── 3. Si pa jwenn pa ID, eseye match pa titre (pi fleksib) ──
      if (!local && title) {
        const normalize = s => (s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
        const searchKey = normalize(title).slice(0, 10);
        local = LOCAL_VIDEOS.find(v => {
          const vKey = normalize(v.title);
          return vKey.includes(searchKey) || searchKey.includes(normalize(v.title).slice(0,10));
        });
      }

      if (local) {
        if (local.type === 'tv' && local.seasons) {
          closePlayer();
          openSeriesPage(local.id);
          return;
        } else if (local.sourceType === 'archive' && local.archiveId) {
          playEmbed(getArchiveEmbedUrl(local.archiveId), local.title);
        } else if (local.driveId) {
          playGoogleDrive(local.driveId, local.title, posterPath);
        }
        return;
      }

      // ── 4. Eseye vidsrc.me → 2embed.cc → montre "indisponib" ──
      playWithFallback(movieId, title, posterPath);
    }

    // ── SISTÈM PUB ANVAN VIDEO (Adsterra sèlman) ──
    var _adCallback      = null;
    var _adTimer         = null;
    var _adCountdown     = null;
    var AD_PRE_DURATION  = 8;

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
          if (skipBtn) skipBtn.style.display = 'block';
          if (countdown) countdown.style.display = 'none';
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

    // ── PUB PAUSE (Adsterra) ──
    var _pauseAdShown = false;

    function initPauseAd() {
      const video = document.getElementById('mainVideo');
      if (!video) return;
      video.addEventListener('pause', function() {
        if (video.ended) return;
        const adOverlay = document.getElementById('adOverlay');
        if (adOverlay && adOverlay.style.display !== 'none') return;
        showPauseAd();
      });
      // Kanpe pub otomatikman lè moun reprann fim nan
      video.addEventListener('play', function() {
        const overlay = document.getElementById('pauseAdOverlay');
        if (overlay) overlay.style.display = 'none';
      });
    }

    function showPauseAd() {
      const overlay = document.getElementById('pauseAdOverlay');
      if (!overlay) return;
      // Reset banner pou li chaje ankò
      const bannerZone = document.getElementById('adsterraBannerPause');
      if (bannerZone) {
        delete bannerZone.dataset.adLoaded;
        _injectAdsterraNative('adsterraBannerPause');
      }
      overlay.style.display = 'flex';
    }

    function closePauseAd() {
      const overlay = document.getElementById('pauseAdOverlay');
      if (overlay) overlay.style.display = 'none';
      // Reprann fim lan
      const video = document.getElementById('mainVideo');
      if (video && video.paused && !video.ended) video.play();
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
      epList.innerHTML = '<div style="color:rgba(255,255,255,0.3);text-align:center;padding:30px;"><div style="font-size:28px;margin-bottom:8px">⏳</div>Chargement épisodes...</div>';
      try {
        const res = await fetch(TMDB_PROXY + '?endpoint=' + encodeURIComponent('/tv/' + tmdbId + '/season/' + s) + '&language=' + ((typeof currentLang!=='undefined'&&currentLang==='en')?'en-US':'fr-FR'));
        const data = await res.json();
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

    async function openVidsrcSeries(tmdbId, title, posterPath, year, rating) {
      showLangSelector('tv', [tmdbId, title, posterPath, year, rating]);
    }

    async function _openVidsrcSeriesDirect(tmdbId, title, posterPath, year, rating) {
      var oldModal = document.getElementById('vidsrcSeriesModal');
      if (oldModal) oldModal.remove();

      var modal = document.createElement('div');
      modal.id = 'vidsrcSeriesModal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0a0a0a;overflow-y:auto;-webkit-overflow-scrolling:touch;';

      var imgSrc = posterPath
        ? (posterPath.startsWith('http') ? posterPath : 'https://image.tmdb.org/t/p/w500' + posterPath)
        : '';
      var safeTitle = title.replace(/'/g, ' ');

      modal.innerHTML = '<div style="max-width:600px;margin:0 auto;padding:0 0 60px">'
        + '<div style="position:relative;height:260px;overflow:hidden">'
        + (imgSrc ? '<img src="' + imgSrc + '" style="width:100%;height:100%;object-fit:cover">' : '<div style="height:260px;background:linear-gradient(135deg,#1a1a2e,#16213e)"></div>')
        + '<div style="position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,#0a0a0a 100%)"></div>'
        + '<button onclick="document.getElementById(\'vidsrcSeriesModal\').remove()" style="position:absolute;top:16px;left:16px;background:rgba(0,0,0,0.7);border:none;color:white;width:38px;height:38px;border-radius:50%;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2">←</button>'
        + '</div>'
        + '<div style="padding:0 16px 20px">'
        + '<h1 style="color:white;font-size:24px;font-weight:800;margin:12px 0 6px">' + title + '</h1>'
        + '<div style="display:flex;align-items:center;gap:10px;margin-bottom:20px"><span style="color:#f5c518;font-weight:700">⭐ ' + rating + '</span><span style="color:rgba(255,255,255,0.5)">' + year + '</span><span style="background:rgba(229,9,20,0.2);color:#e50914;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600">SÉRIE</span></div>'
        + '<div id="seasonTabs" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:14px;margin-bottom:16px;scrollbar-width:none;-webkit-overflow-scrolling:touch;"><div style="color:rgba(255,255,255,0.4);font-size:13px;padding:8px 0;">⏳ Chargement des saisons...</div></div>'
        + '<div id="episodeList" style="display:flex;flex-direction:column;gap:10px;"><div style="color:rgba(255,255,255,0.3);text-align:center;padding:40px;"><div style="font-size:32px;margin-bottom:8px">⏳</div>Chargement...</div></div>'
        + '</div></div>';

      document.body.appendChild(modal);

      try {
        var res = await fetch(TMDB_PROXY + '?endpoint=' + encodeURIComponent('/tv/' + tmdbId) + '&language=' + ((typeof currentLang!=='undefined'&&currentLang==='en')?'en-US':'fr-FR'));
        var info = await res.json();
        var numSeasons = info.number_of_seasons || 1;

        var seasonTabs = document.getElementById('seasonTabs');
        if (!seasonTabs) return;

        seasonTabs.innerHTML = Array.from({length: numSeasons}, function(_, i) {
          var sNum = i + 1;
          return '<button class="season-tab" data-s="' + sNum + '" onclick="window.loadSeasonEps(' + tmdbId + ',' + sNum + ',\'' + imgSrc + '\',\'' + safeTitle + '\')" style="background:' + (sNum===1?'#e50914':'rgba(255,255,255,0.08)') + ';color:' + (sNum===1?'white':'rgba(255,255,255,0.5)') + ';border:none;border-radius:20px;padding:8px 20px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:background 0.2s">Saison ' + sNum + '</button>';
        }).join('');

        await window.loadSeasonEps(tmdbId, 1, imgSrc, title);

      } catch(err) {
        console.error('TMDB series error:', err);
        var seasonTabs = document.getElementById('seasonTabs');
        if (seasonTabs) {
          seasonTabs.innerHTML = [1,2,3].map(function(sNum) {
            return '<button class="season-tab" data-s="' + sNum + '" onclick="window.loadSeasonEps(' + tmdbId + ',' + sNum + ',\'' + imgSrc + '\',\'' + safeTitle + '\')" style="background:' + (sNum===1?'#e50914':'rgba(255,255,255,0.08)') + ';color:' + (sNum===1?'white':'rgba(255,255,255,0.5)') + ';border:none;border-radius:20px;padding:8px 20px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;flex-shrink:0;">Saison ' + sNum + '</button>';
          }).join('');
          await window.loadSeasonEps(tmdbId, 1, imgSrc, title);
        }
      }
    }
    // Jwe yon episòd vidsrc
    function playVidsrcEp(tmdbId, season, episode, epTitle, seriesTitle, poster) {
      const modal = document.getElementById('vidsrcSeriesModal');
      if (modal) modal.style.display = 'none';

      currentMovieData = { movieId: tmdbId, title: `${seriesTitle} S${season}E${episode}`, posterPath: poster };
      const videoModal = document.getElementById('videoModal');
      videoModal.style.display = 'flex';
      videoModal.style.flexDirection = 'column';
      document.body.style.overflow = 'hidden';

      document.getElementById('playerTitle').textContent = seriesTitle;
      document.getElementById('playerMeta').textContent = `Saison ${season} · Épisode ${episode} — ${epTitle}`;

      const video    = document.getElementById('mainVideo');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');
      video.style.display = 'none';
      noScreen.style.display = 'none';
      controls.style.display = 'none';

      ['driveFrame','driveLoader','iframeShield','seriesPicker'].forEach(id=>{
        const el = document.getElementById(id);
        if(el) el.remove();
      });

      const playerArea = video.parentElement;

      // Bouton retou nan list episòd
      const backBtn = document.createElement('button');
      backBtn.id = 'seriesPicker';
      backBtn.style.cssText = 'position:absolute;top:8px;left:12px;z-index:20;background:rgba(0,0,0,0.7);border:none;color:white;padding:6px 14px;border-radius:20px;font-size:13px;cursor:pointer;backdrop-filter:blur(4px);';
      backBtn.innerHTML = '← Épisodes';
      backBtn.onclick = () => {
        videoModal.style.display = 'none';
        document.body.style.overflow = 'hidden';
        if (modal) modal.style.display = 'block';
      };
      playerArea.appendChild(backBtn);

      // Eseye 7 sous youn apre lòt
      const urls = [
        addLangParam(`https://vidsrc.me/embed/tv?tmdb=${tmdbId}&season=${season}&episode=${episode}`, _selectedLang),
        addLangParam(`https://vidsrc.to/embed/tv/${tmdbId}/${season}/${episode}`, _selectedLang),
        addLangParam(`https://vidsrc.xyz/embed/tv?tmdb=${tmdbId}&season=${season}&episode=${episode}`, _selectedLang),
        `https://multiembed.mov/directstream.php?video_id=${tmdbId}&tmdb=1&s=${season}&e=${episode}`,
        `https://2embed.cc/embedtv/${tmdbId}&s=${season}&e=${episode}`,
        `https://player.autoembed.cc/embed/tv/${tmdbId}/${season}/${episode}`,
        `https://embedsu.com/tv/${tmdbId}/${season}/${episode}`
      ];

      // Kontè pou montre sous kap eseye
      const srcCounter = document.createElement('div');
      srcCounter.id = 'srcCounter';
      srcCounter.style.cssText = 'position:absolute;bottom:8px;right:12px;z-index:25;background:rgba(0,0,0,0.6);color:rgba(255,255,255,0.4);font-size:10px;padding:3px 8px;border-radius:10px;';
      playerArea.appendChild(srcCounter);

      function tryUrl(i) {
        if (i >= urls.length) {
          ['srcCounter'].forEach(id=>{ const el=document.getElementById(id); if(el) el.remove(); });
          noScreen.style.display = 'flex';
          return;
        }
        const oldF = document.getElementById('driveFrame');
        if(oldF) oldF.remove();
        const oldS = document.getElementById('epShield');
        if(oldS) oldS.remove();

        const sc = document.getElementById('srcCounter');
        if(sc) sc.textContent = `Source ${i+1}/${urls.length}`;

        const iframe = document.createElement('iframe');
        iframe.id = 'driveFrame';
        iframe.src = urls[i];
        iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
        iframe.allowFullscreen = true;
        iframe.sandbox = 'allow-scripts allow-same-origin allow-forms allow-popups allow-presentation';
        iframe.style.cssText = 'width:100%;border:none;position:absolute;inset:0;background:#000;z-index:4;top:44px;height:calc(100% - 44px);';
        iframe.onerror = () => tryUrl(i+1);

        // Shield pou bloke redirectyon — retire lè moun klike pou jwe
        const shield = document.createElement('div');
        shield.id = 'epShield';
        shield.style.cssText = 'position:absolute;left:0;right:0;top:44px;bottom:0;z-index:5;cursor:pointer;';
        shield.title = 'Appuyez pour lancer la vidéo';
        shield.onclick = () => { shield.remove(); };

        // Si apre 8s iframe pa chaje, eseye pwochen sous
        const timer = setTimeout(() => {
          if (document.getElementById('driveFrame') === iframe) {
            iframe.remove();
            tryUrl(i + 1);
          }
        }, 8000);

        iframe.onload = () => clearTimeout(timer);
        playerArea.appendChild(iframe);
        playerArea.appendChild(shield);
      }
      tryUrl(0);
    }

    // ── SISTÈM FALLBACK: vidsrc → 2embed → indisponib ──
    function playWithFallback(movieId, title, posterPath) {
      const video    = document.getElementById('mainVideo');
      const noScreen = document.getElementById('noVideoScreen');
      const controls = document.getElementById('playerControls');

      // Retire vye iframe si genyen
      const oldFrame = document.getElementById('driveFrame');
      if (oldFrame) oldFrame.remove();
      const oldLoader = document.getElementById('driveLoader');
      if (oldLoader) oldLoader.remove();

      video.style.display = 'none';
      noScreen.style.display = 'none';
      controls.style.display = 'none';

      // Kreye iframe vidsrc (sous 1)
      const playerArea = video.parentElement;

      // Loader pandan chajman
      const loader = document.createElement('div');
      loader.id = 'driveLoader';
      loader.style.cssText = `position:absolute;inset:0;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;z-index:5;`;
      loader.innerHTML = `
        <div style="width:48px;height:48px;border:4px solid rgba(229,9,20,0.3);border-top-color:#e50914;border-radius:50%;animation:spin 0.8s linear infinite;"></div>
        <div style="color:rgba(255,255,255,0.7);font-size:14px;">Chargement en cours...</div>
        <div id="srcLabel" style="color:rgba(255,255,255,0.3);font-size:11px;">Source 1/2</div>
      `;
      playerArea.appendChild(loader);

      // Urls pou chak sous
      const _lang = (typeof _selectedLang !== 'undefined' && _selectedLang) ? _selectedLang : 'fr';
      const urls = [
        addLangParam(`https://vidsrc.me/embed/movie?tmdb=${movieId}`, _lang),
        addLangParam(`https://vidsrc.to/embed/movie/${movieId}`, _lang),
        addLangParam(`https://vidsrc.xyz/embed/movie?tmdb=${movieId}`, _lang),
        `https://multiembed.mov/directstream.php?video_id=${movieId}&tmdb=1`,
        `https://2embed.cc/embed/${movieId}`,
        `https://player.autoembed.cc/embed/movie/${movieId}`,
        `https://embedsu.com/movie/${movieId}`
      ];
      let srcIndex = 0;

      function trySource(i) {
        if (i >= urls.length) {
          // Tout sous echwe — montre ecran indisponib
          loader.remove();
          const imgSrc = posterPath
            ? (posterPath.startsWith('http') ? posterPath : `${IMG_BASE}/w342${posterPath}`)
            : '';
          const posterEl = document.getElementById('playerPoster');
          posterEl.innerHTML = imgSrc
            ? `<img src="${imgSrc}" style="width:100%;height:100%;object-fit:cover">`
            : `<div style="width:100%;height:100%;background:linear-gradient(135deg,#1a1a2e,#333);display:flex;align-items:center;justify-content:center;font-size:60px">🎬</div>`;
          noScreen.style.display = 'flex';
          return;
        }

        const lbl = document.getElementById('srcLabel');
        if (lbl) lbl.textContent = `Source ${i+1}/7 — Recherche en cours...`;

        const iframe = document.createElement('iframe');
        iframe.id = 'driveFrame';
        iframe.src = urls[i];
        iframe.allow = 'autoplay; fullscreen; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.style.cssText = `width:100%;height:100%;border:none;position:absolute;inset:0;background:#000;z-index:4;opacity:0;transition:opacity 0.4s;`;

        iframe.onload = function() {
          // Verifye si iframe chaje yon kontni valid
          try {
            loader.style.opacity = '0';
            setTimeout(() => { if(loader.parentElement) loader.remove(); }, 400);
            iframe.style.opacity = '1';
          } catch(e) {
            // Si bloke pa CORS — eseye pwochen sous
            iframe.remove();
            trySource(i + 1);
          }
        };

        iframe.onerror = function() {
          iframe.remove();
          trySource(i + 1);
        };

        // Timeout — si apre 12s pa chaje, eseye pwochen sous
        setTimeout(() => {
          if (document.getElementById('driveFrame') === iframe && loader.parentElement) {
            iframe.remove();
            trySource(i + 1);
          }
        }, 12000);

        playerArea.appendChild(iframe);
      }

      trySource(0);
    }


    function playEmbed(embedUrl, title) {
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
      video.ontimeupdate = () => {
        const pct = (video.currentTime / video.duration) * 100 || 0;
        document.getElementById('progressBar').value = pct;
        document.getElementById('currentTime').textContent = fmtTime(video.currentTime);
        document.getElementById('totalTime').textContent = fmtTime(video.duration);
      };
    }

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
      document.getElementById('muteBtn').textContent = video.muted ? '🔇' : '🔊';
    }


    function closePlayer() {
      const video = document.getElementById('mainVideo');
      video.pause();
      video.src = '';
      const frame = document.getElementById('driveFrame');
      if (frame) frame.remove();
      const loader = document.getElementById('driveLoader');
      if (loader) loader.remove();
      document.getElementById('videoModal').style.display = 'none';
      document.getElementById('adOverlay').style.display = 'none';
      const pauseAd = document.getElementById('pauseAdOverlay');
      if (pauseAd) pauseAd.style.display = 'none';
      document.body.style.overflow = '';
      if (_adInterval) { clearInterval(_adInterval); _adInterval = null; }
      if (_adTimer) { clearInterval(_adTimer); _adTimer = null; }
      // Retounen nan portrait lè fim fèmen
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('portrait').catch(() => {});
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
          <div id="wlCard${item.id}" style="height:240px;background:#222;display:flex;align-items:center;justify-content:center;font-size:36px">🎬</div>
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
            if (el) el.innerHTML = `<img src="${IMG_BASE}/w342${poster}" style="width:100%;height:100%;object-fit:cover">`;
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
    };

    // ─── AUTH STATE ───
    function getToken()   { return localStorage.getItem('dob_token'); }
    function setToken(t)  { localStorage.setItem('dob_token', t); }
    function clearToken() { localStorage.removeItem('dob_token'); localStorage.removeItem('currentUser'); }

    // ─── REGISTER ───
    // ─── VOIR PLUS ORIGINALS ───
    function showAllOriginals() {
      const modal = document.createElement('div');
      modal.id = 'originalsModal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0a0a0a;overflow-y:auto;-webkit-overflow-scrolling:touch;';
      const cards = LOCAL_VIDEOS.map(v => {
        const isSeries = v.type === 'tv' && v.seasons;
        const safeTitle = v.title.replace(/'/g, "\'");
        const onclick = isSeries
          ? `openSeriesPage('${v.id}')`
          : `openPlayer('${v.archiveId||v.driveId}','${safeTitle}','${v.poster||''}','${v.year}','${v.rating}')`;
        const badge = isSeries
          ? '<div style="position:absolute;top:6px;right:6px;background:#1a1aff;color:white;font-size:9px;font-weight:700;padding:2px 6px;border-radius:3px">SÉRIE</div>'
          : '<div style="position:absolute;top:6px;right:6px;background:#e50914;color:white;font-size:9px;font-weight:700;padding:2px 6px;border-radius:3px">EXCLUSIF</div>';
        return `<div onclick="${onclick}" style="cursor:pointer">
          <div style="position:relative;border-radius:8px;overflow:hidden;aspect-ratio:2/3;background:#1a1a1a">
            <img src="${v.poster}" style="width:100%;height:100%;object-fit:cover">
            <div style="position:absolute;bottom:0;left:0;right:0;padding:8px;background:linear-gradient(transparent,rgba(0,0,0,0.9))">
              <div style="color:white;font-size:11px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${v.title}</div>
              <div style="color:rgba(255,255,255,0.5);font-size:10px">⭐ ${v.rating} • ${v.year}</div>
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
          if (hmeta)  hmeta.textContent  = `⭐ ${m.vote_average?.toFixed(1)||'—'} • ${(m.release_date||'').slice(0,4)||'—'}`;
          if (hdesc)  hdesc.textContent  = m.overview ? m.overview.slice(0,150)+'…' : '';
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

    function startHeroSlideshow() {
      if (LOCAL_VIDEOS.length === 0) return;

      // Kreye pwen indikatè
      const dotsEl = document.getElementById('heroDots');
      if (dotsEl) {
        dotsEl.innerHTML = LOCAL_VIDEOS.map((_, i) => `
          <div class="hero-dot ${i===0?'active':''}" onclick="heroGoTo(${i})"
            style="width:${i===0?'20px':'6px'};height:6px;border-radius:99px;
            background:${i===0?'#e50914':'rgba(255,255,255,0.35)'};
            cursor:pointer;transition:all 0.3s ease;flex-shrink:0"></div>
        `).join('');
      }

      showHeroSlide(0);
      heroSlideTimer = setInterval(() => {
        heroSlideIndex = (heroSlideIndex + 1) % LOCAL_VIDEOS.length;
        showHeroSlide(heroSlideIndex);
        updateHeroDots(heroSlideIndex);
      }, 6000);
    }

    function heroGoTo(idx) {
      clearInterval(heroSlideTimer);
      heroSlideIndex = idx;
      showHeroSlide(idx);
      updateHeroDots(idx);
      heroSlideTimer = setInterval(() => {
        heroSlideIndex = (heroSlideIndex + 1) % LOCAL_VIDEOS.length;
        showHeroSlide(heroSlideIndex);
        updateHeroDots(heroSlideIndex);
      }, 6000);
    }

    function updateHeroDots(activeIdx) {
      const dots = document.querySelectorAll('.hero-dot');
      dots.forEach((d, i) => {
        d.style.width       = i === activeIdx ? '20px' : '6px';
        d.style.background  = i === activeIdx ? '#e50914' : 'rgba(255,255,255,0.35)';
      });
    }

    function showHeroSlide(idx) {
      const v = LOCAL_VIDEOS[idx];
      if (!v) return;
      const heroBg = document.getElementById('heroBg');
      const htitle = document.getElementById('heroTitle');
      const hmeta = document.getElementById('heroMeta');
      const hdesc = document.getElementById('heroDesc');
      const heroContent = document.querySelector('.hero-content') || htitle?.parentElement;
      if (!heroBg) return;

      // Fondu soti — background
      heroBg.style.transition = 'opacity 0.6s ease';
      heroBg.style.opacity = '0';

      // Fondu soti — texte
      if (heroContent) { heroContent.style.transition = 'opacity 0.3s ease, transform 0.3s ease'; heroContent.style.opacity = '0'; heroContent.style.transform = 'translateY(10px)'; }

      setTimeout(() => {
        // Mete nouvo background
        heroBg.style.backgroundImage = `url('${v.poster}')`;
        heroBg.style.backgroundSize = 'cover';
        heroBg.style.backgroundPosition = 'center';
        heroBg.style.opacity = '1';

        // Mete nouvo texte
        if (htitle) htitle.textContent = v.title;
        if (hmeta)  hmeta.textContent  = `⭐ ${v.rating} • ${v.year} • ${v.genre}`;
        if (hdesc)  hdesc.textContent  = v.description ? v.description.slice(0, 110) + '…' : '';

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
        hbtn.onclick = isSeries
          ? () => openSeriesPage(v.id)
          : () => openPlayer(v.archiveId||v.driveId, v.title, v.poster||'', v.year, v.rating);
      }
      const hInfo = document.getElementById('heroInfoBtn');
      if (hInfo) {
        if (v.tmdbId) {
          hInfo.onclick = () => openMovieDetail(v.tmdbId, v.type||'movie');
        } else if (v.type === 'tv' && v.seasons) {
          hInfo.onclick = () => openSeriesPage(v.id);
        } else {
          hInfo.onclick = () => openPlayer(v.archiveId||v.driveId, v.title, v.poster||'', v.year, v.rating);
        }
      }
      const dots = document.querySelectorAll('.hero-dot');
      dots.forEach((d,i) => d.classList.toggle('active', i === idx));
    }

    // ─── SERIES PAGE ───
    function openSeriesPage(seriesId) {
      const series = LOCAL_VIDEOS.find(v => v.id === seriesId);
      if (!series || !series.seasons) return;

      const modal = document.createElement('div');
      modal.id = 'seriesModal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:9000;background:#0a0a0a;overflow-y:auto;';

      const eps = series.seasons.flatMap(s => s.episodes.map(e => ({...e, season: s.season})));

      modal.innerHTML = `
        <div style="max-width:600px;margin:0 auto;padding:0 0 40px">
          <!-- Hero -->
          <div style="position:relative;height:280px;overflow:hidden">
            <img src="${series.poster}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">
            <div style="position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,#0a0a0a 100%)"></div>
            <button onclick="document.getElementById('seriesModal').remove()" style="position:absolute;top:16px;left:16px;background:rgba(0,0,0,0.6);border:none;color:white;width:36px;height:36px;border-radius:50%;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center">←</button>
          </div>
          <!-- Info -->
          <div style="padding:0 16px">
            <h1 style="color:white;font-size:26px;font-weight:800;margin:0 0 6px">${series.title}</h1>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
              <span style="color:#f5c518;font-weight:700">⭐ ${series.rating}</span>
              <span style="color:rgba(255,255,255,0.5)">${series.year}</span>
              <span style="background:rgba(229,9,20,0.2);color:#e50914;padding:2px 8px;border-radius:4px;font-size:12px;font-weight:600">${series.genre}</span>
            </div>
            <p style="color:rgba(255,255,255,0.7);font-size:14px;line-height:1.6;margin-bottom:24px">${series.description}</p>

            <!-- Episòd yo -->
            <h2 style="color:white;font-size:16px;font-weight:700;margin-bottom:14px">Saison 1 — ${eps.length} Épisodes</h2>
            <div style="display:flex;flex-direction:column;gap:10px">
              ${eps.map(e => `
                <div onclick="playSeriesEp('${e.archiveId||e.driveId||""}','${series.title} S${e.season}E${e.ep}','${series.poster}','${series.year}','${series.rating}')"
                  style="display:flex;align-items:center;gap:14px;background:#141414;border-radius:10px;padding:12px 14px;cursor:pointer;transition:background 0.2s"
                  onmouseover="this.style.background='#1e1e1e'" onmouseout="this.style.background='#141414'">
                  <div style="width:44px;height:44px;background:#e50914;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0">
                    <span style="color:white;font-weight:800;font-size:14px">${e.ep}</span>
                  </div>
                  <div style="flex:1">
                    <div style="color:white;font-weight:600;font-size:14px">Épisode ${e.ep}</div>
                    <div style="color:rgba(255,255,255,0.4);font-size:12px">Saison ${e.season}</div>
                  </div>
                  <span style="color:#e50914;font-size:20px">▶</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>`;

      document.body.appendChild(modal);
    }

    function playSeriesEp(mediaId, title, poster, year, rating) {
      document.getElementById('seriesModal').style.display = 'none';
      openPlayer(mediaId, title, poster, year, rating);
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
          icon: '⬇️',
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
      try {
        const res = await fetch(`${SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(window.location.href)}&lang=fr`, {
          method: 'GET',
          headers: { 'apikey': SUPABASE_KEY }
        });
        // Redirijye moun nan sou paj Google
        const data = await res.json();
        if (data.url) {
          window.location.href = data.url;
        } else {
          window.location.href = `${SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(window.location.href)}`;
        }
      } catch(e) {
        window.location.href = `${SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(window.location.href)}&hl=fr`;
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
        errorEl.textContent='⚠️ Veuillez remplir tous les champs.'; errorEl.style.display='block'; return;
      }
      if (password.length < 6) {
        errorEl.textContent='⚠️ Minimum 6 caractères.'; errorEl.style.display='block'; return;
      }
      if (password !== confirm) {
        errorEl.textContent='⚠️ Les mots de passe ne correspondent pas.'; errorEl.style.display='block'; return;
      }

      btn.textContent = '⏳ Création en cours…'; btn.disabled = true;
      try {
        // Eseye Supabase — si li echwe, sove lokalman kanmenm
        let registered = false;
        try {
          const data = await supa.signUp(email, password, name);
          if (data.session) {
            setToken(data.session.access_token);
            registered = true;
          } else if (data.user) {
            registered = true; // email konfirmasyon — aksepte kanmenm
          }
        } catch(supaErr) {
          // Supabase echwe — kontinye ak enskripsyon lokèl
          registered = true;
        }
        if (registered) {
          localStorage.setItem('currentUser', JSON.stringify({ name, email }));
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
          errorEl.textContent = '⚠️ ' + (err.message || 'Erreur de connexion');
          errorEl.style.display = 'block';
        }
      } finally {
        btn.textContent = '🚀 Créer mon compte'; btn.disabled = false;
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

      btn.textContent = '⏳ Connexion…'; btn.disabled = true;
      try {
        const data = await supa.signIn(email, password);
        setToken(data.access_token);
        const name = data.user?.user_metadata?.full_name || email.split('@')[0];
        localStorage.setItem('currentUser', JSON.stringify({ name, email }));
        successEl.textContent = '✅ Connexion réussie! Bienvenue!';
        successEl.style.display = 'block';
        setTimeout(() => loginUser(name, email), 1000);
      } catch(err) {
        errorEl.textContent = '⚠️ ' + (err.message || 'Email ou mot de passe incorrect');
        errorEl.style.display = 'block';
      } finally {
        btn.textContent = '🔑 Se Connecter'; btn.disabled = false;
      }
    }

    // ─── LOGIN USER UI ───
    function loginUser(name, email) {
      localStorage.setItem('currentUser', JSON.stringify({ name, email }));
      document.getElementById('navAuth').style.display = 'none';
      document.getElementById('userProfile').style.display = 'flex';
      document.getElementById('userName').textContent = name.split(' ')[0];
      document.getElementById('userAvatar').textContent = name.charAt(0).toUpperCase();
      showPage('homePage');
    }

    // ─── LOGOUT ───
    async function logout() {
      if (!confirm('Voulez-vous vous déconnecter?')) return;
      const token = getToken();
      if (token) {
        try { await supa.signOut(token); } catch(e) {}
      }
      clearToken();
      document.getElementById('navAuth').style.display = 'flex';
      document.getElementById('userProfile').style.display = 'none';
      showPage('welcomePage');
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
      if (btn) btn.textContent = isInWatchlist(id) ? '✓ Dans Ma Liste' : '+ Ma Liste';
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
      let hist = JSON.parse(localStorage.getItem('dob_history') || '[]');
      hist = hist.filter(h => h.id !== id);
      hist.unshift({ id, type, title, posterPath, watchedAt: Date.now() });
      hist = hist.slice(0, 20);
      localStorage.setItem('dob_history', JSON.stringify(hist));
    }

    // ─── MODE CLAIR / SOMBRE ───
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
      // ── Guard: moun deja konekte → pa kite l wè paj auth yo ──
      const authOnlyPages = ['welcomePage','loginPage','registerPage'];
      const protectedPages = ['homePage','profilePage','watchlistPage','downloadsPage','dramaPage','actorPage','seriesPage'];
      try {
        const u = JSON.parse(localStorage.getItem('currentUser')||'null');
        const loggedIn = u && u.name;
        if (loggedIn  && authOnlyPages.includes(pageId))  pageId = 'homePage';
        if (!loggedIn && protectedPages.includes(pageId)) pageId = 'welcomePage';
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
        setTimeout(loadMovies, 50);
      }
      if (pageId === 'watchlistPage') setTimeout(renderWatchlist, 200);
      if (pageId === 'downloadsPage') setTimeout(renderDownloads, 200);
      if (pageId === 'profilePage') setTimeout(() => { renderProfileSelector(); renderAccountInfo(); renderWatchHistory(); }, 200);
      if (pageId === 'dramaPage') setTimeout(() => loadDramaFiltered('all'), 100);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Koute bouton Back / Forward navigatè a
    window.addEventListener('popstate', function(e) {
      if (e.state && e.state.page) {
        showPage(e.state.page, false); // false = pa pouse ankò nan istwa
      } else {
        // Si pa gen istwa — ale welcomePage oswa homePage
        const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
        showPage(user ? 'homePage' : 'welcomePage', false);
      }
    });

    // ─── LANGUAGE SYSTEM ───
    let currentLang = localStorage.getItem('dob_lang') || 'fr';

    const TRANSLATIONS = {
      fr: {
        'nav.home': 'Accueil', 'nav.films': 'Films', 'nav.series': 'Séries', 'nav.mylist': 'Ma liste',
        'nav.new': 'Nouveautés', 'nav.about': 'À propos',
        'nav.signin': "S'inscrire", 'nav.logout': 'Déconnexion',
        'welcome.sub': 'Streaming Illimité',
        'welcome.desc': "Des milliers de films, séries et documentaires. Regardez sur n'importe quel appareil, à tout moment, en qualité HD.",
        'welcome.signup': "S'inscrire Gratuitement", 'welcome.login': 'Se Connecter',
        'welcome.badge': 'Streaming Gratuit · HD',
        'welcome.desc2': 'Films, séries et documentaires en HD — regardez sur tous vos appareils.',
        'stat.titles': 'Titres', 'stat.quality': 'Qualité', 'stat.free': 'Gratuit',
        'feat1.title': 'Films & Séries', 'feat1.sub': 'Milliers de titres',
        'feat2.title': 'Tous appareils', 'feat2.sub': 'Mobile · Web · TV',
        'feat3.title': 'Inscription gratuite', 'feat3.sub': 'Sans carte bancaire',
        'feat4.title': 'VIP disponible', 'feat4.sub': 'Sans pub · $10/mois',
        'login.title': 'Connexion', 'login.subtitle': 'Bon retour parmi nous',
        'login.email.label': 'Adresse Email', 'login.email.ph': 'exemple@email.com',
        'login.pass.label': 'Mot de passe', 'login.pass.ph': 'Votre mot de passe',
        'login.remember': 'Se souvenir de moi', 'login.forgot': 'Mot de passe oublié?',
        'login.btn': 'Se Connecter', 'login.google': 'Se connecter avec Google',
        'login.noaccount': 'Pas encore de compte?', 'login.signup.link': 'S\'inscrire',
        'login.back': "← Retour à l'accueil",
        'register.title': 'Créer un compte', 'register.subtitle': 'Commencez à regarder en quelques secondes',
        'register.name.label': 'Nom complet', 'register.name.ph': 'Jean Dupont',
        'register.email.label': 'Adresse Email', 'register.email.ph': 'exemple@email.com',
        'register.pass.label': 'Mot de passe', 'register.pass.ph': 'Minimum 6 caractères',
        'register.confirm.label': 'Confirmer le mot de passe', 'register.confirm.ph': 'Répétez votre mot de passe',
        'register.btn': '🚀 Créer mon compte', 'register.google': "S'inscrire avec Google",
        'register.haveaccount': 'Déjà un compte?', 'register.login.link': 'Se connecter',
        'register.back': "← Retour à l'accueil",
        'auth.or': 'ou',
        'hero.badge': '🔥 DOBERTO ORIGINAL', 'hero.watch': '▶ Regarder', 'hero.info': 'ℹ Plus d\'infos',
        'search.placeholder': 'Films, séries...',
        'install.title': 'Installer DOBERTO-FLIX', 'install.desc': "Accès rapide depuis ton écran d'accueil, sans navigateur",
        'install.btn': 'Installer', 'install.later': 'Plus tard',
        'profile.title': 'Mon Profil', 'profile.back': '← Retour',
        'profile.choose': 'CHOISIR UN PROFIL', 'profile.add': '+ Ajouter un profil',
        'profile.name': 'NOM', 'profile.email': 'EMAIL',
        'profile.plan': 'ABONNEMENT', 'profile.since': 'MEMBRE DEPUIS',
        'profile.active': 'PROFIL ACTIF', 'profile.list': 'FILMS DANS MA LISTE',
        'player.close': '✕ Fermer', 'player.nodesc': "Ce film n'a pas encore de fichier vidéo associé.",
        'player.demo': '▶ Jouer une démo', 'player.back': '← Retour',
        'watchlist.empty': 'Ta liste est vide', 'section.similar': 'Titres Similaires',
        'modal.watch': '▶ Regarder', 'modal.mylist': '+ Ma Liste', 'modal.inlist': '✓ Dans Ma Liste',
      },
      en: {
        'nav.home': 'Home', 'nav.films': 'Movies', 'nav.series': 'Series', 'nav.mylist': 'My List',
        'nav.new': 'New', 'nav.about': 'About',
        'nav.signin': 'Sign Up', 'nav.logout': 'Sign Out',
        'welcome.sub': 'Unlimited Streaming',
        'welcome.desc': 'Thousands of movies, series and documentaries. Watch on any device, anytime, in HD quality.',
        'welcome.signup': 'Sign Up Free', 'welcome.login': 'Sign In',
        'welcome.badge': 'Free Streaming · HD',
        'welcome.desc2': 'Movies, series and documentaries in HD — watch on any device, anytime.',
        'stat.titles': 'Titles', 'stat.quality': 'Quality', 'stat.free': 'Free',
        'feat1.title': 'Movies & Series', 'feat1.sub': 'Thousands of titles',
        'feat2.title': 'All devices', 'feat2.sub': 'Mobile · Web · TV',
        'feat3.title': 'Free signup', 'feat3.sub': 'No credit card needed',
        'feat4.title': 'VIP available', 'feat4.sub': 'Ad-free · $10/month',
        'login.title': 'Sign In', 'login.subtitle': 'Welcome back',
        'login.email.label': 'Email Address', 'login.email.ph': 'example@email.com',
        'login.pass.label': 'Password', 'login.pass.ph': 'Your password',
        'login.remember': 'Remember me', 'login.forgot': 'Forgot password?',
        'login.btn': 'Sign In', 'login.google': 'Continue with Google',
        'login.noaccount': 'No account yet?', 'login.signup.link': 'Sign Up',
        'login.back': '← Back to home',
        'register.title': 'Create Account', 'register.subtitle': 'Start watching in seconds',
        'register.name.label': 'Full Name', 'register.name.ph': 'John Doe',
        'register.email.label': 'Email Address', 'register.email.ph': 'example@email.com',
        'register.pass.label': 'Password', 'register.pass.ph': 'Minimum 6 characters',
        'register.confirm.label': 'Confirm password', 'register.confirm.ph': 'Repeat your password',
        'register.btn': '🚀 Create my account', 'register.google': 'Sign up with Google',
        'register.haveaccount': 'Already have an account?', 'register.login.link': 'Sign In',
        'register.back': '← Back to home',
        'auth.or': 'or',
        'hero.badge': '🔥 DOBERTO ORIGINAL', 'hero.watch': '▶ Watch', 'hero.info': 'ℹ More info',
        'search.placeholder': 'Movies, series...',
        'install.title': 'Install DOBERTO-FLIX', 'install.desc': 'Quick access from your home screen, no browser needed',
        'install.btn': 'Install', 'install.later': 'Later',
        'profile.title': 'My Profile', 'profile.back': '← Back',
        'profile.choose': 'CHOOSE A PROFILE', 'profile.add': '+ Add a profile',
        'profile.name': 'NAME', 'profile.email': 'EMAIL',
        'profile.plan': 'SUBSCRIPTION', 'profile.since': 'MEMBER SINCE',
        'profile.active': 'ACTIVE PROFILE', 'profile.list': 'FILMS IN MY LIST',
        'player.close': '✕ Close', 'player.nodesc': 'This movie has no video file yet.',
        'player.demo': '▶ Play demo', 'player.back': '← Back',
        'watchlist.empty': 'Your list is empty', 'section.similar': 'Similar Titles',
        'modal.watch': '▶ Watch', 'modal.mylist': '+ My List', 'modal.inlist': '✓ In My List',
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
      const hBadge = document.querySelector('.hero-badge');
      if (hBadge) hBadge.textContent = t('hero.badge');
      const hInfo = document.querySelector('.btn-info');
      if (hInfo) hInfo.textContent = t('hero.info');
      const hWatch = document.getElementById('heroWatchBtn');
      if (hWatch) hWatch.firstChild.textContent = t('hero.watch');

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
      if (loginSubmit) loginSubmit.textContent = '🔑 ' + t('login.btn');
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
      const url   = `${window.location.origin}${window.location.pathname}`;
      const text  = `🎬 Gade "${title}" sou DOBERTO-FLIX!`;
      const sheet = document.createElement('div');
      sheet.id = 'shareSheet';
      sheet.innerHTML = `
        <div onclick="document.getElementById('shareSheet').remove()" style="position:fixed;inset:0;z-index:9800;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px)"></div>
        <div style="position:fixed;bottom:0;left:0;right:0;z-index:9801;background:#1a1a1a;
          border-radius:20px 20px 0 0;padding:24px 20px 36px;animation:slideUp 0.3s ease">
          <div style="width:40px;height:4px;background:#333;border-radius:2px;margin:0 auto 20px"></div>
          <p style="font-size:13px;color:#888;margin-bottom:16px;text-align:center">Partager <strong style="color:white">"${title}"</strong></p>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px">
            ${[
              { icon:'💬', name:'WhatsApp', url:`https://wa.me/?text=${encodeURIComponent(text+' '+url)}` },
              { icon:'📘', name:'Facebook', url:`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}` },
              { icon:'🐦', name:'Twitter',  url:`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}` },
              { icon:'✉️', name:'Email',    url:`mailto:?subject=${encodeURIComponent('DOBERTO-FLIX — '+title)}&body=${encodeURIComponent(text+'\n\n'+url)}` },
            ].map(s=>`
              <a href="${s.url}" target="_blank" onclick="document.getElementById('shareSheet').remove()"
                style="display:flex;flex-direction:column;align-items:center;gap:8px;
                background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08);
                border-radius:12px;padding:16px 8px;text-decoration:none;transition:background 0.2s"
                onmouseover="this.style.background='rgba(255,255,255,0.1)'"
                onmouseout="this.style.background='rgba(255,255,255,0.05)'">
                <span style="font-size:28px">${s.icon}</span>
                <span style="font-size:11px;color:#888">${s.name}</span>
              </a>`).join('')}
          </div>
          <button onclick="copyShareLink('${url}','${title}')" style="width:100%;background:rgba(255,255,255,0.06);
            border:1px solid rgba(255,255,255,0.1);color:white;padding:13px;border-radius:10px;
            font-family:'DM Sans',sans-serif;font-size:14px;cursor:pointer;display:flex;
            align-items:center;justify-content:center;gap:8px;transition:background 0.2s"
            onmouseover="this.style.background='rgba(255,255,255,0.1)'"
            onmouseout="this.style.background='rgba(255,255,255,0.06)'">
            🔗 Copier le lien
          </button>
          <button onclick="document.getElementById('shareSheet').remove()" style="width:100%;margin-top:10px;
            background:none;border:none;color:#555;font-family:'DM Sans',sans-serif;font-size:13px;cursor:pointer;padding:8px">
            Annuler
          </button>
        </div>`;

      // Essaye Web Share API natif (Android/iOS)
      if (navigator.share) {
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
      splash.style.opacity = '0';
      splash.style.visibility = 'hidden';
      setTimeout(() => splash.remove(), 600);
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
        const res = await fetch(SUPABASE_PUSH_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
            'apikey': SUPABASE_ANON_KEY
          },
          body: JSON.stringify({ subscription: sub.toJSON() })
        });
        const data = await res.json();
        console.log('Push: subscription sovgade', data);
      } catch(e) {
        console.error('Save subscription error:', e.message);
      }
    }

    function dbg(msg) {
      const s = document.getElementById('notifStatus');
      if (s) s.innerHTML += '<br><small style="color:#aaa">' + msg + '</small>';
    }

    async function requestNotifications() {
      const btn    = document.getElementById('notifBtn');
      const status = document.getElementById('notifStatus');
      if (status) status.innerHTML = '';

      dbg('1. Vérification navigateur...');

      if (!('Notification' in window)) {
        if (status) status.textContent = '❌ Navigateur pa sipòte notifikasyon.';
        return;
      }
      if (Notification.permission === 'denied') {
        if (status) status.innerHTML = '⚠️ <span style="color:#ff6b6b">Bloquées. Active-les dans les paramètres.</span>';
        return;
      }

      dbg('2. Demande permission...');
      const permission = await Notification.requestPermission();
      dbg('3. Permission: ' + permission);

      if (permission !== 'granted') {
        if (status) status.innerHTML = '<span style="color:#ff6b6b">❌ Permission refusée.</span>';
        return;
      }

      if (btn) { btn.textContent = '⏳ Activation...'; btn.disabled = true; }

      dbg('4. ServiceWorker: ' + ('serviceWorker' in navigator ? 'OK' : 'ABSENT'));
      dbg('5. PushManager: ' + ('PushManager' in window ? 'OK' : 'ABSENT'));

      const sub = await subscribeToPush();
      dbg('6. Subscription: ' + (sub ? sub.endpoint.slice(0,40)+'...' : 'NULL'));

      if (sub) {
        dbg('7. Sauvegarde Supabase...');
        await savePushSubscription(sub);
        dbg('8. Sauvegarde terminée!');
        if (btn) { btn.textContent = '✅ Notifications activées'; btn.style.background = '#1a6b3a'; btn.disabled = false; }
        if (status) status.innerHTML = '<span style="color:#4dff91">✅ Tu recevras des alertes même téléphone verrouillé!</span>' + status.innerHTML;
        showToast('🔔 Notifications activées!');
      } else {
        if (btn) { btn.disabled = false; btn.textContent = '🔔 Activer les notifications'; }
        if (status) status.innerHTML = '<span style="color:#ff6b6b">❌ Erreur subscription.</span>' + status.innerHTML;
      }
    }

    function checkNotifStatus() {
      const btn    = document.getElementById('notifBtn');
      const status = document.getElementById('notifStatus');
      if (!btn || !status) return;

      if (!('Notification' in window) || !('PushManager' in window)) {
        btn.textContent = '❌ Non supporté';
        btn.style.background = '#333';
        btn.disabled = true;
        return;
      }
      if (Notification.permission === 'granted') {
        navigator.serviceWorker.ready.then(reg => {
          reg.pushManager.getSubscription().then(sub => {
            if (sub) {
              btn.textContent = '✅ Notifications activées';
              btn.style.background = '#1a6b3a';
              status.innerHTML = '<span style="color:#4dff91">Tu recevras toutes les nouveautés!</span>';
            }
          });
        });
      } else if (Notification.permission === 'denied') {
        btn.textContent = '🚫 Notifications bloquées';
        btn.style.background = '#333';
        status.innerHTML = '<span style="color:#ff6b6b">Active-les dans les paramètres du navigateur.</span>';
      }
    }

    // ─── INIT ───
    window.onload = async function () {
      initTheme();
      checkiOSInstall();
      checkGoogleCallback();
      applyLang();

      // Toujou kache splash apre 2.5s — kèlkeswa sa ki pase
      setTimeout(hideSplash, 1500);
      setTimeout(startHeroSlideshow, 3000);

      // Service Worker
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(()=>{});
      }

      // Scroll navbar
      window.addEventListener('scroll', () => {
        document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
      });

      // Rande videyo lokal imedyatman
      setTimeout(renderLocalVideos, 100);
      // Init pub pause
      setTimeout(initPauseAd, 500);
      // Init downloads
      renderDownloads();
      // Notifikasyon "Nouvo fim" apre 3 segond
      setTimeout(async () => {
        try {
          if (!DEMO_MODE) {
            const data = await tmdb('/movie/now_playing');
            const m = (data.results||[])[0];
            if (m) showNewMovieNotif(m.title||m.name, m.poster_path);
          }
        } catch(e){}
      }, 3000);

      // ── Verifye sesyon lokèl DABÒ (rapid, pa bloke) ──
      try {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        if (currentUser && currentUser.name) {
          document.getElementById('navAuth').style.display = 'none';
          document.getElementById('userProfile').style.display = 'flex';
          document.getElementById('userName').textContent = currentUser.name.split(' ')[0];
          document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
          showPage('homePage');
          // Verifye Supabase token an background (pa bloke UI)
          const token = getToken();
          if (token) {
            supa.getUser(token).then(user => {
              if (!user || !user.email) clearToken(); // token ekspire, retire li
            }).catch(() => {}); // ignore erè réseau
          }
          return;
        }
      } catch(e) {}

      // ── Si pa gen sesyon lokèl, eseye Supabase token ──
      const token = getToken();
      if (token) {
        try {
          const userPromise = supa.getUser(token);
          const timeoutPromise = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 3000));
          const user = await Promise.race([userPromise, timeoutPromise]);
          if (user && user.email) {
            const name = user.user_metadata?.full_name || user.email.split('@')[0];
            loginUser(name, user.email);
            return;
          } else {
            clearToken();
          }
        } catch(e) {
          // Supabase pa disponib oswa timeout — kontinye
        }
      }

      // ── Nouvo vizitè — montre paj dakèy ──
      try {
        const initPage = 'welcomePage';
        try { history.replaceState({ page: initPage }, '', '#' + initPage); } catch(e) {}
        showPage(initPage, false);
      } catch(e) { console.error(e); }
    };

// ============================================================
// VIP SYSTEM
// ============================================================
  // ===== VIP SYSTEM =====
  const VIP_CODES = [
    'VIP-2026-FLIX', 'VIP-2026-GOLD', 'VIP-2026-STAR',
    'VIP-2026-PREM', 'VIP-2026-PLUS', 'VIP-2026-MEGA',
    'VIP-2026-NOVA', 'VIP-2026-APEX', 'VIP-2026-ZEUS',
    'VIP-2026-KING', 'VIP-2026-ELYT', 'VIP-2026-DOBE',
  ];

  function isVIP() { return localStorage.getItem('dob_vip') === 'true'; }

  function openVipModal() {
    if (isVIP()) { openVipCodeModal(); return; }
    const m = document.getElementById('vipModal');
    m.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
  function closeVipModal() {
    document.getElementById('vipModal').style.display = 'none';
    document.body.style.overflow = '';
  }
  function openVipCodeModal() {
    closeVipModal();
    document.getElementById('vipCodeModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
  function closeVipCodeModal() {
    document.getElementById('vipCodeModal').style.display = 'none';
    document.body.style.overflow = '';
  }

  function activateVipCode() {
    const code = document.getElementById('vipCodeInput').value.trim();
    const msg = document.getElementById('vipCodeMsg');
    if (!code) { msg.style.color='#e50914'; msg.textContent='Entrez votre code VIP'; return; }
    if (VIP_CODES.includes(code)) {
      localStorage.setItem('dob_vip', 'true');
      localStorage.setItem('dob_vip_code', code);
      msg.style.color = '#4dff91';
      msg.textContent = '✅ Activé! Bienvenue VIP 👑';
      applyVipUI();
      setTimeout(closeVipCodeModal, 1500);
    } else {
      msg.style.color = '#e50914';
      msg.textContent = '❌ Code invalide';
      document.getElementById('vipCodeInput').style.borderColor = '#e50914';
    }
  }

  function applyVipUI() {
    if (!isVIP()) return;
    const ad = document.getElementById('adBanner');
    if (ad) ad.style.display = 'none';
  }

  window.addEventListener('load', applyVipUI);

// ============================================================
// ADSTERRA VIDEO ADS
// ============================================================
  // ===== SISTÈM PUB ADSTERRA SÈLMAN =====
  var _adInterval30=null, _adCountdownInterval=null;
  var AD_DURATION = 15;

  function _injectAdsterraNative(containerId) {
    var el = document.getElementById(containerId);
    if (!el || el.dataset.adLoaded) return;
    el.dataset.adLoaded = '1';
    el.innerHTML = '';
    // Script
    var s = document.createElement('script');
    s.async = true;
    s.setAttribute('data-cfasync','false');
    s.src = 'https://pl29609690.effectivecpmnetwork.com/4affdf88e9fe12ed8698725433d1dcaf/invoke.js';
    el.appendChild(s);
    // Container div
    var d = document.createElement('div');
    d.id = 'container-4affdf88e9fe12ed8698725433d1dcaf';
    el.appendChild(d);
  }

  function showVideoAd() {
    if (isVIP()) return;
    var vm = document.getElementById('videoModal');
    if (!vm || vm.style.display === 'none') return;
    var overlay = document.getElementById('videoAdOverlay');
    overlay.style.display = 'flex';
    _injectAdsterraNative('adsterraBannerVideo');
    var secs = AD_DURATION;
    document.getElementById('adSeconds').textContent = secs;
    document.getElementById('adCloseBtn').style.display = 'none';
    document.getElementById('adTimerText').style.display = 'block';
    var bar = document.getElementById('adCountdownBar');
    bar.style.transition = 'none'; bar.style.width = '100%';
    setTimeout(function(){ bar.style.transition = 'width '+AD_DURATION+'s linear'; bar.style.width = '0%'; }, 50);
    clearInterval(_adCountdownInterval);
    _adCountdownInterval = setInterval(function(){
      secs--;
      var el = document.getElementById('adSeconds');
      if (el) el.textContent = secs;
      if (secs <= 0) {
        clearInterval(_adCountdownInterval);
        var cb = document.getElementById('adCloseBtn'); if (cb) cb.style.display = 'block';
        var tt = document.getElementById('adTimerText'); if (tt) tt.style.display = 'none';
      }
    }, 1000);
  }

  function closeVideoAd() {
    document.getElementById('videoAdOverlay').style.display = 'none';
    clearInterval(_adCountdownInterval);
  }
  function startVideoAdSchedule() {
    if (isVIP()) return;
    clearInterval(_adInterval30);
    _adInterval30 = setInterval(showVideoAd, 900000);
  }
  function stopVideoAdSchedule() {
    clearInterval(_adInterval30);
    clearInterval(_adCountdownInterval);
    closeVideoAd();
  }

  window.addEventListener('load', function(){
    _injectAdsterraNative('adsterraBannerPre');
    _injectAdsterraNative('adsterraBannerPause');
    ['playWithFallback','playGoogleDrive','playEmbed','playVidsrcEp'].forEach(function(fn){
      var orig = window[fn];
      if (orig && !orig._adPatched) {
        window[fn] = function(){ stopVideoAdSchedule(); orig.apply(this, arguments); startVideoAdSchedule(); };
        window[fn]._adPatched = true;
      }
    });
    var origClose = window.closePlayer;
    if (origClose && !origClose._adPatched) {
      window.closePlayer = function(){ stopVideoAdSchedule(); origClose.apply(this, arguments); };
      window.closePlayer._adPatched = true;
    }
  });

// ============================================================
// SUBTITLE SYSTEM
// ============================================================
  // ===== SUBTITLE SYSTEM (OpenSubtitles) =====
  const OS_KEY = 'NMFCrRFhQBcqLqbKmQqv34a0RFnqoxpV';
  const OS_API = 'https://api.opensubtitles.com/api/v1';
  let activeSubtitles = [];
  let subtitleInterval = null;
  let subtitleMenuOpen = false;
  let currentMovieTmdbId = null;

  async function loadSubtitles(tmdbId, type, lang) {
    try {
      const res = await fetch(OS_API+'/subtitles?tmdb_id='+tmdbId+'&type='+type+'&languages='+lang, {
        headers: { 'Api-Key': OS_KEY, 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      return data.data || [];
    } catch(e) { return []; }
  }

  async function fetchSubtitleFile(fileId) {
    try {
      const res = await fetch(OS_API+'/download', {
        method: 'POST',
        headers: { 'Api-Key': OS_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ file_id: fileId })
      });
      const data = await res.json();
      if (!data.link) return null;
      const srtRes = await fetch(data.link);
      return await srtRes.text();
    } catch(e) { return null; }
  }

  function parseSRT(srt) {
    var blocks = srt.trim().split(/\n\s*\n/);
    return blocks.map(function(block) {
      var lines = block.split('\n');
      if (lines.length < 3) return null;
      var timeMatch = lines[1].match(/(\d{2}:\d{2}:\d{2},\d{3}) --> (\d{2}:\d{2}:\d{2},\d{3})/);
      if (!timeMatch) return null;
      function toSec(t) {
        var parts = t.split(':');
        return parseInt(parts[0])*3600 + parseInt(parts[1])*60 + parseFloat(parts[2].replace(',','.'));
      }
      return {
        start: toSec(timeMatch[1]),
        end: toSec(timeMatch[2]),
        text: lines.slice(2).join(' ').replace(/<[^>]+>/g,'').trim()
      };
    }).filter(Boolean);
  }

  function startSubtitleSync() {
    var video = document.getElementById('mainVideo');
    if (!video || !activeSubtitles.length) return;
    var bar = document.getElementById('subtitleBar');
    var txt = document.getElementById('subtitleText');
    if (subtitleInterval) clearInterval(subtitleInterval);
    if (bar) bar.style.display = 'block';
    subtitleInterval = setInterval(function() {
      var t = video.currentTime;
      var sub = null;
      for (var i = 0; i < activeSubtitles.length; i++) {
        if (t >= activeSubtitles[i].start && t <= activeSubtitles[i].end) { sub = activeSubtitles[i]; break; }
      }
      if (txt) txt.style.display = sub ? 'inline-block' : 'none';
      if (txt && sub) txt.textContent = sub.text;
    }, 250);
  }

  function stopSubtitles() {
    if (subtitleInterval) { clearInterval(subtitleInterval); subtitleInterval = null; }
    var bar = document.getElementById('subtitleBar');
    if (bar) bar.style.display = 'none';
    activeSubtitles = [];
  }

  function toggleSubtitleMenu() {
    var menu = document.getElementById('subtitleMenu');
    subtitleMenuOpen = !subtitleMenuOpen;
    menu.style.display = subtitleMenuOpen ? 'block' : 'none';
    if (subtitleMenuOpen && currentMovieTmdbId) showSubtitleOptions(currentMovieTmdbId);
  }

  async function showSubtitleOptions(tmdbId) {
    var list = document.getElementById('subtitleList');
    if (!list) return;
    list.innerHTML = '<div style="color:rgba(255,255,255,0.4);font-size:12px;padding:8px 10px;">Recherche...</div>';
    var frSubs = await loadSubtitles(tmdbId, 'movie', 'fr');
    var enSubs = await loadSubtitles(tmdbId, 'movie', 'en');
    var allSubs = frSubs.slice(0,2).map(function(s){ return Object.assign({},s,{langLabel:'FR Français'}); })
      .concat(enSubs.slice(0,2).map(function(s){ return Object.assign({},s,{langLabel:'EN English'}); }));

    var offItem = '<div onclick="stopSubtitles();document.getElementById(\'subtitleMenu\').style.display=\'none\';subtitleMenuOpen=false;" style="padding:8px 10px;color:rgba(255,255,255,0.5);font-size:12px;cursor:pointer;border-radius:6px;" onmouseover="this.style.background=\'rgba(255,255,255,0.06)\'" onmouseout="this.style.background=\'none\'">D&eacute;sactiver</div>';

    if (!allSubs.length) {
      list.innerHTML = offItem + '<div style="color:rgba(255,255,255,0.3);font-size:11px;padding:4px 10px;">Aucun sous-titre trouvé</div>';
      return;
    }
    window._availableSubs = allSubs;
    list.innerHTML = offItem + allSubs.map(function(s,i) {
      var relName = (s.attributes && s.attributes.release ? s.attributes.release : 'Sous-titre '+(i+1)).slice(0,22);
      return '<div onclick="selectSubtitle('+i+')" style="padding:8px 10px;color:white;font-size:12px;cursor:pointer;border-radius:6px;">'+s.langLabel+' — '+relName+'</div>';
    }).join('');
  }

  async function selectSubtitle(idx) {
    var sub = window._availableSubs && window._availableSubs[idx];
    if (!sub) return;
    var fileId = sub.attributes && sub.attributes.files && sub.attributes.files[0] && sub.attributes.files[0].file_id;
    if (!fileId) return;
    var menu = document.getElementById('subtitleMenu');
    if (menu) menu.style.display = 'none';
    subtitleMenuOpen = false;
    var srtText = await fetchSubtitleFile(fileId);
    if (!srtText) return;
    activeSubtitles = parseSRT(srtText);
    startSubtitleSync();
  }

  function activateSubtitleBtn(tmdbId) {
    currentMovieTmdbId = tmdbId;
    var btn = document.getElementById('subtitleBtn');
    if (btn) btn.style.display = 'inline-block';
  }
  
    // ─── LANG SELECTOR SYSTEM ───
    var _selectedLang = 'fr'; // default
    var _pendingPlay  = null; // {type:'movie'|'tv', args:[...]}

    function showLangSelector(type, args) {
      _pendingPlay = { type, args };
      // Tèks selon lang sit la
      const isFR = (typeof currentLang === 'undefined' || currentLang !== 'en');
      const titleEl = document.getElementById('langModalTitle');
      const subEl   = document.getElementById('langModalSub');
      if (titleEl) titleEl.textContent = isFR ? 'Choisir la langue' : 'Choose Language';
      if (subEl)   subEl.textContent   = isFR ? 'Sélectionnez la langue du film' : 'Select the language for this title';
      const modal = document.getElementById('langSelectorModal');
      modal.style.display = 'flex';
    }

    function startWithLang(lang) {
      _selectedLang = lang;
      document.getElementById('langSelectorModal').style.display = 'none';
      if (!_pendingPlay) return;
      if (_pendingPlay.type === 'movie') {
        _openPlayerDirect(..._pendingPlay.args);
      } else {
        _openVidsrcSeriesDirect(..._pendingPlay.args);
      }
      _pendingPlay = null;
    }

    function addLangParam(url, lang) {
      if (!lang || lang === 'auto') return url;
      const sep = url.includes('?') ? '&' : '?';
      return url + sep + 'lang=' + lang;
    }

    
    // ─── SEO LANG UPDATE ───
    function updateSEOLang(lang) {
      const isFR = (lang !== 'en');
      const titleEl    = document.getElementById('seoTitle');
      const descEl     = document.getElementById('seoDesc');
      const kwEl       = document.getElementById('seoKeywords');
      const ogTitleEl  = document.getElementById('ogTitle');
      const ogDescEl   = document.getElementById('ogDesc');

      if (isFR) {
        if (titleEl)   titleEl.textContent = 'DOBERTO-FLIX — Streaming Gratuit Films & Séries HD | Haïti';
        if (descEl)    descEl.setAttribute('content', 'DOBERTO-FLIX: Regardez gratuitement des milliers de films et séries en streaming HD. Action, drame, comédie, horreur — disponible en Haïti et partout dans le monde.');
        if (kwEl)      kwEl.setAttribute('content', 'streaming gratuit, films en ligne, séries streaming, regarder films HD, DOBERTO-FLIX, films 2025, séries 2025, streaming haïtien, films gratuits Haïti, regarder films sans inscription');
        if (ogTitleEl) ogTitleEl.setAttribute('content', 'DOBERTO-FLIX — Streaming Gratuit Films & Séries HD | Haïti');
        if (ogDescEl)  ogDescEl.setAttribute('content', 'Regardez gratuitement des milliers de films et séries en HD. Action, drame, comédie — disponible en Haïti et partout dans le monde.');
        document.documentElement.lang = 'fr';
      } else {
        if (titleEl)   titleEl.textContent = 'DOBERTO-FLIX — Free Streaming Movies & TV Series HD';
        if (descEl)    descEl.setAttribute('content', 'DOBERTO-FLIX: Watch thousands of movies and TV series for free in HD. Action, drama, comedy, horror — available on all your devices.');
        if (kwEl)      kwEl.setAttribute('content', 'free streaming, movies online, series streaming, watch HD movies, DOBERTO-FLIX, movies 2025, series 2025, free movies Haiti, watch movies without registration');
        if (ogTitleEl) ogTitleEl.setAttribute('content', 'DOBERTO-FLIX — Free Streaming Movies & TV Series HD');
        if (ogDescEl)  ogDescEl.setAttribute('content', 'Watch thousands of movies and TV series for free in HD. Action, drama, comedy — available on all your devices.');
        document.documentElement.lang = 'en';
      }
    }
    // Applike lang aktyèl la lè paj la chaje
    (function() {
      const savedLang = localStorage.getItem('dob_lang') || 'fr';
      updateSEOLang(savedLang);
    })();

