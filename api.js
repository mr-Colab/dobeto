/**
 * ═══════════════════════════════════════════════════════════
 *  DOBERTO-FLIX  —  api.js  (v1.0)
 *  API module pou tout films ak séries + sipò langue
 *
 *  ITILIZASYON:
 *    <script src="api.js"></script>
 *    const api = new DobertoAPI({ lang: 'fr' });
 *    const films = await api.movies.popular();
 *    const series = await api.series.trending();
 *    const results = await api.search('Batman', 'fr');
 *
 *  LANGUES DISPONIB: 'fr', 'en', 'es', 'pt', 'de', 'it',
 *                    'ja', 'ko', 'zh', 'ar', 'ru', 'ht'
 * ═══════════════════════════════════════════════════════════
 */

(function (global) {
  'use strict';

  // ─── KONFIGIRASYON ───────────────────────────────────────────
  const TMDB_PROXY   = 'https://sviymzflfhyvqlyxkabq.supabase.co/functions/v1/tmdb-proxy';
  const IMG_BASE     = 'https://image.tmdb.org/t/p';
  const TMDB_DIRECT  = 'https://api.themoviedb.org/3'; // sèlman si ou gen kle pwòp ou

  // Map kòd langue ISO 639-1 → TMDB format
  const LANG_MAP = {
    fr: 'fr-FR', en: 'en-US', es: 'es-ES', pt: 'pt-BR',
    de: 'de-DE', it: 'it-IT', ja: 'ja-JP', ko: 'ko-KR',
    zh: 'zh-CN', ar: 'ar-SA', ru: 'ru-RU', nl: 'nl-NL',
    pl: 'pl-PL', tr: 'tr-TR', sv: 'sv-SE', ht: 'fr-FR' // kreyòl → fr fallback
  };

  // Genre IDs TMDB (films)
  const MOVIE_GENRES = {
    action: 28, adventure: 12, animation: 16, comedy: 35,
    crime: 80, documentary: 99, drama: 18, family: 10751,
    fantasy: 14, history: 36, horror: 27, music: 10402,
    mystery: 9648, romance: 10749, scifi: 878, thriller: 53,
    war: 10752, western: 37
  };

  // Genre IDs TMDB (séries)
  const TV_GENRES = {
    action: 10759, animation: 16, comedy: 35, crime: 80,
    documentary: 99, drama: 18, family: 10751, kids: 10762,
    mystery: 9648, news: 10763, reality: 10764, scifi: 10765,
    soap: 10766, talk: 10767, politics: 10768, western: 37
  };

  // ─── UTILITÈ ─────────────────────────────────────────────────
  function toTmdbLang(lang) {
    return LANG_MAP[lang] || LANG_MAP['fr'];
  }

  function posterUrl(path, size = 'w342') {
    if (!path) return null;
    return `${IMG_BASE}/${size}${path}`;
  }

  function backdropUrl(path, size = 'w1280') {
    if (!path) return null;
    return `${IMG_BASE}/${size}${path}`;
  }

  // ─── FONKSYON FETCH SANTRAL ───────────────────────────────────
  async function fetchTMDB(endpoint, params = '', lang = 'fr') {
    const apiLang = toTmdbLang(lang);
    const url = `${TMDB_PROXY}?endpoint=${encodeURIComponent(endpoint)}&language=${apiLang}&params=${encodeURIComponent(params)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`TMDB ${res.status}: ${endpoint}`);
    return res.json();
  }

  // ─── NORMALIZASYON REZILTA ────────────────────────────────────
  function normalizeMovie(m) {
    return {
      id:          m.id,
      tmdbId:      m.id,
      type:        'movie',
      title:       m.title || m.original_title || '',
      originalTitle: m.original_title || '',
      overview:    m.overview || '',
      poster:      posterUrl(m.poster_path, 'w342'),
      posterHD:    posterUrl(m.poster_path, 'w500'),
      backdrop:    backdropUrl(m.backdrop_path),
      rating:      m.vote_average ? +m.vote_average.toFixed(1) : null,
      votes:       m.vote_count || 0,
      popularity:  m.popularity || 0,
      releaseDate: m.release_date || '',
      year:        (m.release_date || '').slice(0, 4) || null,
      genreIds:    m.genre_ids || [],
      language:    m.original_language || '',
      adult:       m.adult || false,
    };
  }

  function normalizeSeries(s) {
    return {
      id:           s.id,
      tmdbId:       s.id,
      type:         'tv',
      title:        s.name || s.original_name || '',
      originalTitle: s.original_name || '',
      overview:     s.overview || '',
      poster:       posterUrl(s.poster_path, 'w342'),
      posterHD:     posterUrl(s.poster_path, 'w500'),
      backdrop:     backdropUrl(s.backdrop_path),
      rating:       s.vote_average ? +s.vote_average.toFixed(1) : null,
      votes:        s.vote_count || 0,
      popularity:   s.popularity || 0,
      firstAirDate: s.first_air_date || '',
      year:         (s.first_air_date || '').slice(0, 4) || null,
      genreIds:     s.genre_ids || [],
      language:     s.original_language || '',
      seasons:      s.number_of_seasons || null,
      episodes:     s.number_of_episodes || null,
      status:       s.status || '',
    };
  }

  function normalizeDetail(d, type) {
    const base = type === 'tv' ? normalizeSeries(d) : normalizeMovie(d);
    return {
      ...base,
      tagline:   d.tagline || '',
      runtime:   d.runtime || null,   // films
      genres:    (d.genres || []).map(g => ({ id: g.id, name: g.name })),
      cast:      ((d.credits && d.credits.cast) || []).slice(0, 10).map(a => ({
        id:        a.id,
        name:      a.name,
        character: a.character,
        photo:     posterUrl(a.profile_path, 'w185'),
      })),
      trailer: (() => {
        const vids = (d.videos && d.videos.results) || [];
        const t = vids.find(v => v.type === 'Trailer' && v.site === 'YouTube');
        return t ? `https://www.youtube.com/watch?v=${t.key}` : null;
      })(),
      trailerKey: (() => {
        const vids = (d.videos && d.videos.results) || [];
        const t = vids.find(v => v.type === 'Trailer' && v.site === 'YouTube');
        return t ? t.key : null;
      })(),
      similar: ((d.similar && d.similar.results) || []).slice(0, 8).map(
        m => type === 'tv' ? normalizeSeries(m) : normalizeMovie(m)
      ),
      imdbId:    d.imdb_id || (d.external_ids && d.external_ids.imdb_id) || null,
      // Séries sèlman
      seasonList: (d.seasons || []).map(s => ({
        id:           s.id,
        number:       s.season_number,
        name:         s.name,
        episodeCount: s.episode_count,
        airDate:      s.air_date,
        poster:       posterUrl(s.poster_path, 'w342'),
      })),
    };
  }

  // ─── KLAS PRENSIPAL DobertoAPI ────────────────────────────────
  class DobertoAPI {
    /**
     * @param {object} opts
     * @param {string} opts.lang  - Langue pa defò (fr, en, es, …)
     */
    constructor(opts = {}) {
      this.lang = opts.lang || localStorage.getItem('dob_lang') || 'fr';
      this.movies  = new MovieAPI(this);
      this.series  = new SeriesAPI(this);
      this.genres  = { movie: MOVIE_GENRES, tv: TV_GENRES };
    }

    /** Chanje langue aktif */
    setLang(lang) {
      this.lang = lang;
      return this;
    }

    /** Itilite pou jwenn URL poster */
    static posterUrl(path, size = 'w342') { return posterUrl(path, size); }
    static backdropUrl(path, size = 'w1280') { return backdropUrl(path, size); }

    /**
     * Rechèch konbine films + séries
     * @param {string} query  - Tèm rechèch
     * @param {string} [lang] - Langue (opsyonèl, sinyifye lang defò)
     * @param {object} [opts] - { page, type: 'movie'|'tv'|'all' }
     */
    async search(query, lang, opts = {}) {
      const l = lang || this.lang;
      const page = opts.page || 1;
      const type = opts.type || 'all';

      if (!query || query.trim().length < 1) return { results: [], total: 0 };

      try {
        const data = await fetchTMDB(
          '/search/multi',
          `&query=${encodeURIComponent(query)}&page=${page}&include_adult=false`,
          l
        );
        let results = (data.results || []).filter(r => r.poster_path);
        if (type === 'movie') results = results.filter(r => r.media_type === 'movie');
        else if (type === 'tv') results = results.filter(r => r.media_type === 'tv');

        return {
          results: results.map(r =>
            r.media_type === 'tv' ? normalizeSeries(r) : normalizeMovie(r)
          ),
          total:      data.total_results || 0,
          totalPages: data.total_pages   || 1,
          page:       data.page          || 1,
        };
      } catch (e) {
        console.error('[DobertoAPI] search error:', e);
        return { results: [], total: 0 };
      }
    }

    /**
     * Detay konplè yon film oswa seri
     * @param {number} id
     * @param {'movie'|'tv'} type
     * @param {string} [lang]
     */
    async detail(id, type = 'movie', lang) {
      const l = lang || this.lang;
      const append = 'credits,videos,similar,external_ids,release_dates';
      const data = await fetchTMDB(
        `/${type}/${id}`,
        `&append_to_response=${append}`,
        l
      );
      return normalizeDetail(data, type);
    }

    /**
     * Yon sezòn konplè (lis episòd)
     * @param {number} seriesId
     * @param {number} seasonNumber
     * @param {string} [lang]
     */
    async season(seriesId, seasonNumber, lang) {
      const l = lang || this.lang;
      const data = await fetchTMDB(`/tv/${seriesId}/season/${seasonNumber}`, '', l);
      return {
        id:       data.id,
        name:     data.name || `Saison ${seasonNumber}`,
        airDate:  data.air_date,
        episodes: (data.episodes || []).map(ep => ({
          id:          ep.id,
          number:      ep.episode_number,
          season:      ep.season_number,
          title:       ep.name || `Épisode ${ep.episode_number}`,
          overview:    ep.overview || '',
          airDate:     ep.air_date,
          runtime:     ep.runtime,
          rating:      ep.vote_average ? +ep.vote_average.toFixed(1) : null,
          still:       posterUrl(ep.still_path, 'w300'),
        })),
      };
    }
  }

  // ─── FILMS ───────────────────────────────────────────────────
  class MovieAPI {
    constructor(api) { this._api = api; }

    _lang(lang) { return lang || this._api.lang; }

    /** Films populè */
    async popular(lang, page = 1) {
      const data = await fetchTMDB('/movie/popular', `&page=${page}`, this._lang(lang));
      return this._page(data, 'movie');
    }

    /** Films en tête du box-office */
    async nowPlaying(lang, page = 1) {
      const data = await fetchTMDB('/movie/now_playing', `&page=${page}`, this._lang(lang));
      return this._page(data, 'movie');
    }

    /** Films mye note */
    async topRated(lang, page = 1) {
      const data = await fetchTMDB('/movie/top_rated', `&page=${page}`, this._lang(lang));
      return this._page(data, 'movie');
    }

    /** Films k ap sòti byento */
    async upcoming(lang, page = 1) {
      const data = await fetchTMDB('/movie/upcoming', `&page=${page}`, this._lang(lang));
      return this._page(data, 'movie');
    }

    /** Tendans (jou a / semèn nan) */
    async trending(window = 'week', lang, page = 1) {
      const data = await fetchTMDB(`/trending/movie/${window}`, `&page=${page}`, this._lang(lang));
      return this._page(data, 'movie');
    }

    /**
     * Dekouvri pa genre / filtre
     * @param {object} opts  - { genre, lang, page, sortBy, year, minRating, lang: originalLang }
     * opts.genre  →  id nimerik oswa kle: 'action','horror',etc.
     * opts.sortBy → 'popularity.desc' (defò), 'vote_average.desc', 'release_date.desc'
     */
    async discover(opts = {}) {
      const l = opts.lang || this._api.lang;
      let genreId = opts.genre;
      if (typeof genreId === 'string' && MOVIE_GENRES[genreId]) {
        genreId = MOVIE_GENRES[genreId];
      }
      const params = [
        opts.page       ? `&page=${opts.page}` : '&page=1',
        genreId         ? `&with_genres=${genreId}` : '',
        opts.sortBy     ? `&sort_by=${opts.sortBy}` : '&sort_by=popularity.desc',
        opts.year       ? `&primary_release_year=${opts.year}` : '',
        opts.minRating  ? `&vote_average.gte=${opts.minRating}` : '',
        opts.originalLang ? `&with_original_language=${opts.originalLang}` : '',
        '&vote_count.gte=50',
      ].join('');
      const data = await fetchTMDB('/discover/movie', params, l);
      return this._page(data, 'movie');
    }

    /** Rechèch pou yon tit fim */
    async search(query, lang, page = 1) {
      return this._api.search(query, lang, { page, type: 'movie' });
    }

    /** Detay konplè + cast + trailer + similè */
    async detail(id, lang) {
      return this._api.detail(id, 'movie', lang);
    }

    _page(data, type) {
      return {
        results:    (data.results || []).map(m => normalizeMovie(m)),
        total:      data.total_results || 0,
        totalPages: data.total_pages   || 1,
        page:       data.page          || 1,
      };
    }
  }

  // ─── SÉRIES ──────────────────────────────────────────────────
  class SeriesAPI {
    constructor(api) { this._api = api; }

    _lang(lang) { return lang || this._api.lang; }

    /** Séries populè */
    async popular(lang, page = 1) {
      const data = await fetchTMDB('/tv/popular', `&page=${page}`, this._lang(lang));
      return this._page(data);
    }

    /** Séries k ap difize kounye */
    async onTheAir(lang, page = 1) {
      const data = await fetchTMDB('/tv/on_the_air', `&page=${page}`, this._lang(lang));
      return this._page(data);
    }

    /** Séries mye note */
    async topRated(lang, page = 1) {
      const data = await fetchTMDB('/tv/top_rated', `&page=${page}`, this._lang(lang));
      return this._page(data);
    }

    /** Tendans séries */
    async trending(window = 'week', lang, page = 1) {
      const data = await fetchTMDB(`/trending/tv/${window}`, `&page=${page}`, this._lang(lang));
      return this._page(data);
    }

    /**
     * Dekouvri séries pa genre / filtre
     * opts.genre → id ou kle: 'drama','crime','scifi', etc.
     */
    async discover(opts = {}) {
      const l = opts.lang || this._api.lang;
      let genreId = opts.genre;
      if (typeof genreId === 'string' && TV_GENRES[genreId]) {
        genreId = TV_GENRES[genreId];
      }
      const params = [
        opts.page       ? `&page=${opts.page}` : '&page=1',
        genreId         ? `&with_genres=${genreId}` : '',
        opts.sortBy     ? `&sort_by=${opts.sortBy}` : '&sort_by=popularity.desc',
        opts.year       ? `&first_air_date_year=${opts.year}` : '',
        opts.minRating  ? `&vote_average.gte=${opts.minRating}` : '',
        opts.originalLang ? `&with_original_language=${opts.originalLang}` : '',
        opts.country    ? `&with_origin_country=${opts.country}` : '',
        '&vote_count.gte=20',
      ].join('');
      const data = await fetchTMDB('/discover/tv', params, l);
      return this._page(data);
    }

    /** Rechèch séries */
    async search(query, lang, page = 1) {
      return this._api.search(query, lang, { page, type: 'tv' });
    }

    /** Detay konplè seri + sezòn + cast */
    async detail(id, lang) {
      return this._api.detail(id, 'tv', lang);
    }

    /** Lis episòd yon sezòn */
    async season(seriesId, seasonNumber, lang) {
      return this._api.season(seriesId, seasonNumber, lang);
    }

    _page(data) {
      return {
        results:    (data.results || []).map(s => normalizeSeries(s)),
        total:      data.total_results || 0,
        totalPages: data.total_pages   || 1,
        page:       data.page          || 1,
      };
    }
  }

  // ─── EKSPÒZISYON GLOBAL ───────────────────────────────────────
  global.DobertoAPI = DobertoAPI;

  // Instans global prêt-à-l'emploi (lang = localStorage oswa 'fr')
  global.dobertoAPI = new DobertoAPI();

})(typeof window !== 'undefined' ? window : this);


/* ═══════════════════════════════════════════════════════════════
   EGZANP ITILIZASYON  (kopye-kole nan konsòl ou nan yon <script>)
   ═══════════════════════════════════════════════════════════════

── 1. API ak lang Fransè (pa defò) ──
const api = new DobertoAPI({ lang: 'fr' });

── 2. Films popilè an Fransè ──
api.movies.popular().then(r => console.log(r.results));

── 3. Films popilè an Anglè ──
api.movies.popular('en').then(r => console.log(r.results));

── 4. Séries tendans (semèn) an Espay  ──
api.series.trending('week', 'es').then(r => console.log(r.results));

── 5. Dekouvri films Aksyon 2024 ──
api.movies.discover({ genre: 'action', year: 2024, lang: 'fr' })
   .then(r => console.log(r.results));

── 6. Dekouvri K-Dramas ──
api.series.discover({ genre: 'drama', originalLang: 'ko', lang: 'fr' })
   .then(r => console.log(r.results));

── 7. Rechèch "Batman" an Fransè ──
api.search('Batman', 'fr').then(r => console.log(r.results));

── 8. Detay + Cast + Trailer ──
api.movies.detail(155, 'fr').then(d => {
  console.log(d.title, d.trailer, d.cast);
});

── 9. Séries detay + tout sezòn ──
api.series.detail(1396, 'en').then(d => {
  console.log(d.title, d.seasonList);
});

── 10. Lis episòd sezòn 2 Breaking Bad ──
api.season(1396, 2, 'fr').then(s => console.log(s.episodes));

── 11. Chanje langue nan mitan sesyon ──
api.setLang('en');
api.movies.topRated().then(r => console.log(r.results)); // retounen an anglè

── 12. URL poster ──
DobertoAPI.posterUrl('/abc.jpg', 'w500');
DobertoAPI.backdropUrl('/xyz.jpg', 'w1280');

── 13. Films Horreur pi piblik + mye note ──
api.movies.discover({
  genre: 'horror',
  sortBy: 'vote_average.desc',
  minRating: 7,
  lang: 'fr'
}).then(r => console.log(r.results));

── 14. Anime japonè ──
api.series.discover({
  genre: 'animation',
  originalLang: 'ja',
  lang: 'fr'
}).then(r => console.log(r.results));

── 15. Films Ameriken nouvèl sòti ──
api.movies.nowPlaying('en').then(r => console.log(r.results));

══ LANGUES DISPONIB ═══════════════════════════════════════════
 'fr' Fransè · 'en' Anglè · 'es' Espanyòl · 'pt' Pòtigè
 'de' Alman   · 'it' Italian  · 'ja' Japonè  · 'ko' Koreyen
 'zh' Chinwa  · 'ar' Arab     · 'ru' Ris     · 'ht' Kreyòl (→fr)
═══════════════════════════════════════════════════════════════ */
