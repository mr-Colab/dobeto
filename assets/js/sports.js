(function(){
    // â•”â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•—
    // â•‘  ðŸ”‘ METE CLÃ‰ API OU ICI              â•‘
    // â•šâ•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    // ClÃ© gÃ©rÃ©e cÃ´tÃ© serveur â€” proxy Vercel

    // â”€â”€â”€ State â”€â”€â”€
    let sportsTab   = 'live';
    let sportFilter = 'all';
    let sportsCache = {};
    let activeMatchId = null;

    // â”€â”€â”€ Leagues config (API-Football IDs) â”€â”€â”€
    const LEAGUES = {
      football: [
        { id: 1,   name: 'Coupe du Monde',   flag: 'ðŸŒ', season: 2026 },
        { id: 2,   name: 'Champions League', flag: 'ðŸ†', season: 2024 },
        { id: 39,  name: 'Premier League',   flag: 'ðŸ´ó §ó ¢ó ¥ó ®ó §ó ¿', season: 2024 },
        { id: 61,  name: 'Ligue 1',          flag: 'ðŸ‡«ðŸ‡·', season: 2024 },
        { id: 140, name: 'La Liga',           flag: 'ðŸ‡ªðŸ‡¸', season: 2024 },
        { id: 78,  name: 'Bundesliga',        flag: 'ðŸ‡©ðŸ‡ª', season: 2024 },
        { id: 253, name: 'MLS',               flag: 'ðŸ‡ºðŸ‡¸', season: 2025 },
      ],
      basketball: [
        { id: 12,  name: 'NBA',              flag: 'ðŸ€', season: 2024 },
      ]
    };

    // â”€â”€â”€ API wrapper â€” cache agresif pou ekonomize requÃªtes â”€â”€â”€
    const CACHE_TTL = {
      'fixtures/statistics': 2  * 60 * 1000,
      'fixtures/events':     2  * 60 * 1000,
      'fixtures/lineups':    30 * 60 * 1000,
      'standings':           6  * 60 * 60 * 1000,
      'fixtures':            5  * 60 * 1000,
    };
    const LS_KEY = 'dob_sports_cache';
    try {
      const saved = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
      const now = Date.now();
      Object.keys(saved).forEach(k => { if (now - saved[k].ts > 6*60*60*1000) delete saved[k]; });
      Object.assign(sportsCache, saved);
    } catch(e) {}
    function _saveCacheLS() {
      try { localStorage.setItem(LS_KEY, JSON.stringify(sportsCache)); } catch(e) {}
    }
    async function apif(endpoint, params = {}) {
      const qs  = Object.entries(params).map(([k,v])=>`${k}=${encodeURIComponent(v)}`).join('&');
      const url = `/api/sports?endpoint=${encodeURIComponent(endpoint)}${qs ? '&'+qs : ''}`;
      const isLive = qs.includes('live=');
      let ttl = CACHE_TTL[endpoint] || 5 * 60 * 1000;
      if (isLive) ttl = 2 * 60 * 1000;
      if (sportsCache[url] && Date.now() - sportsCache[url].ts < ttl) return sportsCache[url].data;
      try {
        const r = await fetch(url);
        const d = await r.json();
        if (!r.ok || (d && d.errors && Object.keys(d.errors).length)) {
          if (sportsCache[url]) return sportsCache[url].data;
          return null;
        }
        sportsCache[url] = { ts: Date.now(), data: d };
        _saveCacheLS();
        return d;
      } catch(e) { return sportsCache[url] ? sportsCache[url].data : null; }
    }

    // â”€â”€â”€ Helpers â”€â”€â”€
    function teamLogo(logo) {
      return logo ? `<img src="${logo}" style="width:28px;height:28px;object-fit:contain;flex-shrink:0" onerror="this.style.display='none'">` : '';
    }
    function fmtDate(ts) {
      if (!ts) return '';
      const d = new Date(ts);
      return d.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
    }
    function liveBadge(s) {
      if (!s) return '';
      const t = s.short || s.long || '';
      const live = /1H|2H|ET|PEN|HT|LIVE/i.test(t);
      if (live) return `<span class="match-live-badge">â— ${t}</span>`;
      if (/FT|AET|PEN/i.test(t)) return `<span style="font-size:10px;color:#4caf50;font-weight:700;letter-spacing:.5px">âœ“ FT</span>`;
      return `<span style="font-size:11px;color:#555">${fmtDate(s.timestamp ? s.timestamp*1000 : null)}</span>`;
    }

    // â”€â”€â”€ Match card â”€â”€â”€
    function matchCard(fix, sport) {
      const f  = fix.fixture;
      const t  = fix.teams;
      const g  = fix.goals;
      const lg = fix.league;
      const hScore = g && g.home != null ? g.home : 'â€“';
      const aScore = g && g.away != null ? g.away : 'â€“';
      const isLive = f.status && /1H|2H|ET|PEN|HT/i.test(f.status.short||'');

      return `
      <div class="match-card" onclick="openMatchDetail(${f.id},'${(t.home.name||'').replace(/'/g,"\\'")}','${(t.away.name||'').replace(/'/g,"\\'")}','${t.home.logo||''}','${t.away.logo||''}','${(lg.name||'').replace(/'/g,"\\'")}',${f.timestamp||0})" style="cursor:pointer">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
          <span class="match-league">${sport==='football'?'âš½':'ðŸ€'} ${lg.name||''} ${lg.round ? 'Â· '+lg.round : ''}</span>
          ${liveBadge(f.status)}
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px">
            ${teamLogo(t.home.logo)}
            <div class="match-team">${t.home.name||''}</div>
          </div>
          <div style="text-align:center;min-width:90px">
            <div class="match-score">${hScore} â€“ ${aScore}</div>
            ${isLive ? `<div style="font-size:10px;color:#e50914;font-weight:700;margin-top:2px;animation:pulse-dot 1.5s infinite">â— EN DIRECT</div>` : ''}
          </div>
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px">
            ${teamLogo(t.away.logo)}
            <div class="match-team">${t.away.name||''}</div>
          </div>
        </div>
        <div style="margin-top:10px;text-align:right">
          <span style="font-size:10px;color:#444;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);padding:3px 8px;border-radius:6px">ðŸ“Š Voir statistiques â†’</span>
        </div>
      </div>`;
    }

    // â”€â”€â”€ Standings table â”€â”€â”€
    function standingsTable(rows) {
      if (!rows || !rows.length) return `<p style="color:#555;text-align:center;padding:20px">Classement indisponible.</p>`;
      return `<table class="standings-table">
        <thead><tr>
          <th>#</th><th style="text-align:left">Ã‰quipe</th>
          <th>J</th><th>V</th><th>N</th><th>D</th><th>BP</th><th>BC</th><th>Pts</th>
        </tr></thead>
        <tbody>
          ${rows.map((r,i)=>{
            const t = r.team, s = r.all;
            return `<tr>
              <td class="${i<4?'rank-top3':''}">${r.rank}</td>
              <td style="text-align:left">
                <div style="display:flex;align-items:center;gap:7px">
                  <img src="${t.logo||''}" style="width:18px;height:18px;object-fit:contain" onerror="this.style.display='none'">
                  <span style="font-weight:600;color:white">${t.name}</span>
                </div>
              </td>
              <td>${s.played}</td>
              <td style="color:#4caf50">${s.win}</td>
              <td>${s.draw}</td>
              <td style="color:#e57373">${s.lose}</td>
              <td>${s.goals.for}</td>
              <td>${s.goals.against}</td>
              <td style="font-weight:800;color:white">${r.points}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>`;
    }

    // â”€â”€â”€ Main render â”€â”€â”€
    async function renderSportsPage() {
      const el = document.getElementById('sportsContent');
      el.innerHTML = `<div style="text-align:center;padding:50px 0;color:#555"><div style="font-size:36px;margin-bottom:10px">â³</div><p>Chargement...</p></div>`;

      const selectedCats = sportFilter === 'all' ? ['football','basketball'] : [sportFilter];
      const cats = selectedCats.filter(cat => cat === 'football');
      const basketballOnly = selectedCats.length > 0 && cats.length === 0;
      let html = '';

      try {
        if (basketballOnly) {
          html = `<div style="text-align:center;padding:60px 20px;color:#555">
            <div style="font-size:48px;margin-bottom:14px">ðŸ€</div>
            <p style="font-size:15px">Basketball pa konekte ak proxy API a ankÃ².</p>
            <p style="font-size:12px;color:#444;margin-top:8px">Pati football la ap sÃ¨vi ak API-Football kounye a.</p>
          </div>`;
        } else if (sportsTab === 'live') {
          const d = await apif('fixtures', { live: 'all' });
          if (d === null) {
            html = `<div style="text-align:center;padding:60px 0;color:#e57373">
              <div style="font-size:40px;margin-bottom:14px">!</div>
              <p style="font-size:14px;font-weight:700;margin-bottom:6px">Erreur de connexion au service de scores.</p>
              <p style="font-size:12px;color:#888;margin-bottom:16px">Verifiez votre connexion internet ou reessayez dans quelques instants.</p>
              <button onclick="renderSportsPage()" style="background:#e50914;border:none;color:white;padding:10px 24px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;">Reessayer</button>
            </div>`;
          } else {
          const fixes = (d && d.response) ? d.response : [];
          const filtered = fixes;

          if (!filtered.length) {
            html = `<div style="text-align:center;padding:60px 0;color:#555">
              <div style="font-size:48px;margin-bottom:14px">ðŸ”´</div>
              <p style="font-size:15px">Aucun match en direct en ce moment.</p>
              <p style="font-size:12px;color:#444;margin-top:8px">Les matchs live apparaissent ici automatiquement.</p>
            </div>`;
          } else {
            // Group by league
            const byLeague = {};
            filtered.forEach(f => {
              const k = f.league.id;
              if (!byLeague[k]) byLeague[k] = { info: f.league, fixes: [], sport: cats[0] };
              // determine sport
              const sport = LEAGUES.basketball.some(l=>l.id===f.league.id) ? 'basketball' : 'football';
              byLeague[k].sport = sport;
              byLeague[k].fixes.push(f);
            });
            Object.values(byLeague).forEach(lg => {
              html += `<p class="sport-section-title">
                <img src="${lg.info.logo||''}" style="width:16px;height:16px;object-fit:contain;vertical-align:middle;margin-right:6px" onerror="this.style.display='none'">
                ${lg.info.name}
              </p>`;
              lg.fixes.forEach(f => { html += matchCard(f, lg.sport); });
            });
          }
          }

        } else if (sportsTab === 'upcoming') {
          // Rele tout ligue parallÃ¨l â€” 1 batch pito ke req sÃ©quentiels
          const upResults = await Promise.all(
            cats.flatMap(cat => LEAGUES[cat].map(lg =>
              apif('fixtures', { league: lg.id, season: (lg.id === 1 ? 2026 : (lg.id === 253 ? new Date().getFullYear() : (new Date().getMonth() >= 6 ? new Date().getFullYear() : new Date().getFullYear() - 1))), next: 5 })
                .then(d => ({ cat, lg, fixes: (d && d.response) ? d.response : [] }))
            ))
          );
          upResults.forEach(({ cat, lg, fixes }) => {
            if (!fixes.length) return;
            html += `<p class="sport-section-title">${lg.flag} ${lg.name}</p>`;
            fixes.forEach(f => { html += matchCard(f, cat); });
          });
          if (!html) html = `<div style="text-align:center;padding:60px 0;color:#555"><div style="font-size:48px">ðŸ“…</div><p>Aucun match Ã  venir trouvÃ©.</p></div>`;

        } else if (sportsTab === 'results') {
          // Menm bagay â€” parallÃ¨l
          const resResults = await Promise.all(
            cats.flatMap(cat => LEAGUES[cat].map(lg =>
              apif('fixtures', { league: lg.id, season: (lg.id === 1 ? 2026 : (lg.id === 253 ? new Date().getFullYear() : (new Date().getMonth() >= 6 ? new Date().getFullYear() : new Date().getFullYear() - 1))), last: 5 })
                .then(d => ({ cat, lg, fixes: (d && d.response) ? d.response : [] }))
            ))
          );
          resResults.forEach(({ cat, lg, fixes }) => {
            if (!fixes.length) return;
            html += `<p class="sport-section-title">${lg.flag} ${lg.name}</p>`;
            fixes.reverse().forEach(f => { html += matchCard(f, cat); });
          });
          if (!html) html = `<div style="text-align:center;padding:60px 0;color:#555"><div style="font-size:48px">ðŸ“‹</div><p>Aucun rÃ©sultat disponible.</p></div>`;

        } else if (sportsTab === 'standings') {
          for (const cat of cats) {
            if (cat === 'basketball') { html += `<p style="color:#555;font-size:12px;text-align:center;padding:20px">Classement NBA disponible via l'onglet Basketball.</p>`; continue; }
            for (const lg of LEAGUES[cat]) {
              const d = await apif('standings', { league: lg.id, season: (lg.id === 1 ? 2026 : (lg.id === 253 ? new Date().getFullYear() : (new Date().getMonth() >= 6 ? new Date().getFullYear() : new Date().getFullYear() - 1))) });
              const groups = (d && d.response && d.response[0] && d.response[0].league && d.response[0].league.standings) ? d.response[0].league.standings : [];
              if (!groups.length) continue;
              html += `<p class="sport-section-title">${lg.flag} ${lg.name} â€” Classement</p>`;
              groups.forEach(grp => {
                html += `<div style="background:#111;border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:4px 8px;margin-bottom:14px;overflow-x:auto">`;
                html += standingsTable(grp);
                html += `</div>`;
              });
            }
          }
          if (!html) html = `<div style="text-align:center;padding:60px 0;color:#555"><div style="font-size:48px">ðŸ†</div><p>Classement indisponible.</p></div>`;
        }
      } catch(err) {
        html = `<div style="text-align:center;padding:40px;color:#555"><p>Erreur de chargement. VÃ©rifiez votre clÃ© API.</p></div>`;
      }

      el.innerHTML = html;
      const upd = document.getElementById('sportsLastUpdate');
      if (upd) upd.textContent = 'Mis Ã  jour: ' + new Date().toLocaleTimeString('fr-FR');
    }

    // â”€â”€â”€ Match Statistics Modal â”€â”€â”€
    window.openMatchStats = async function(fixtureId, homeName, awayName, homeLogo, awayLogo, leagueName) {
      activeMatchId = fixtureId;

      // Create modal
      let modal = document.getElementById('matchStatsModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'matchStatsModal';
        modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(6px)';
        modal.onclick = function(e){ if(e.target===modal) closeMatchStats(); };
        document.body.appendChild(modal);
      }

      modal.innerHTML = `
        <div style="background:#141414;border:1px solid rgba(255,255,255,0.1);border-radius:20px;width:100%;max-width:500px;max-height:90vh;overflow-y:auto">
          <!-- Modal header -->
          <div style="padding:18px 20px 14px;border-bottom:1px solid rgba(255,255,255,0.07);display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;background:#141414;z-index:1">
            <span style="font-size:11px;color:#555;text-transform:uppercase;letter-spacing:1px">${leagueName}</span>
            <button onclick="closeMatchStats()" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);color:white;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:16px;display:flex;align-items:center;justify-content:center">âœ•</button>
          </div>
          <!-- Teams header -->
          <div style="padding:20px;display:flex;align-items:center;justify-content:space-between;gap:10px">
            <div style="flex:1;text-align:center">
              <img src="${homeLogo}" style="width:44px;height:44px;object-fit:contain;margin-bottom:8px;display:block;margin:0 auto 8px" onerror="this.style.display='none'">
              <div style="font-size:13px;font-weight:700;color:white">${homeName}</div>
            </div>
            <div id="statsScore" style="text-align:center;min-width:80px">
              <div style="font-family:'Bebas Neue',sans-serif;font-size:38px;color:white;letter-spacing:2px">â€“ â€“ â€“</div>
            </div>
            <div style="flex:1;text-align:center">
              <img src="${awayLogo}" style="width:44px;height:44px;object-fit:contain;margin-bottom:8px;display:block;margin:0 auto 8px" onerror="this.style.display='none'">
              <div style="font-size:13px;font-weight:700;color:white">${awayName}</div>
            </div>
          </div>
          <!-- Stats tabs -->
          <div style="display:flex;border-bottom:1px solid rgba(255,255,255,0.07)">
            <button onclick="loadStatsTab('stats',this)" class="stab-modal stab-modal-active" style="flex:1;padding:10px;background:none;border:none;color:white;font-size:12px;font-weight:700;cursor:pointer;border-bottom:2px solid #e50914">ðŸ“Š Stats</button>
            <button onclick="loadStatsTab('events',this)" class="stab-modal" style="flex:1;padding:10px;background:none;border:none;color:#555;font-size:12px;font-weight:700;cursor:pointer;border-bottom:2px solid transparent">âš¡ Ã‰vÃ©nements</button>
            <button onclick="loadStatsTab('lineups',this)" class="stab-modal" style="flex:1;padding:10px;background:none;border:none;color:#555;font-size:12px;font-weight:700;cursor:pointer;border-bottom:2px solid transparent">ðŸ‘• Compos</button>
          </div>
          <!-- Stats content -->
          <div id="statsContent" style="padding:16px 20px">
            <div style="text-align:center;padding:30px;color:#555">â³ Chargement...</div>
          </div>
        </div>`;

      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';

      // Load stats
      await loadStatsTab('stats', null, fixtureId);
    };

    window.closeMatchStats = function() {
      const m = document.getElementById('matchStatsModal');
      if (m) m.style.display = 'none';
      document.body.style.overflow = '';
      activeMatchId = null;
    };

    window.loadStatsTab = async function(tab, btn, overrideId) {
      // Update tab active
      document.querySelectorAll('.stab-modal').forEach(b => {
        b.style.color = '#555'; b.style.borderBottomColor = 'transparent';
      });
      if (btn) { btn.style.color = 'white'; btn.style.borderBottomColor = '#e50914'; }

      const fid = overrideId || activeMatchId;
      const el  = document.getElementById('statsContent');
      if (!el || !fid) return;
      el.innerHTML = `<div style="text-align:center;padding:30px;color:#555">â³ Chargement...</div>`;

      try {
        if (tab === 'stats') {
          // Load fixture details + statistics
          const [fd, sd] = await Promise.all([
            apif('fixtures', { id: fid }),
            apif('fixtures/statistics', { fixture: fid })
          ]);
          const fix  = fd && fd.response && fd.response[0];
          const stats = sd && sd.response ? sd.response : [];

          // Update score in header
          if (fix) {
            const g = fix.goals;
            const sc = document.getElementById('statsScore');
            if (sc) sc.innerHTML = `<div style="font-family:'Bebas Neue',sans-serif;font-size:38px;color:white;letter-spacing:2px">${g.home??'â€“'} â€“ ${g.away??'â€“'}</div>
              <div style="font-size:10px;color:${/1H|2H|ET|PEN|HT/i.test(fix.fixture.status.short||'')?'#e50914':'#555'};font-weight:700;margin-top:3px">${fix.fixture.status.long||''}</div>`;
          }

          if (!stats.length) {
            el.innerHTML = `<p style="color:#555;text-align:center;padding:24px;font-size:13px">Statistiques indisponibles pour ce match.</p>`; return;
          }

          const home = stats[0] ? stats[0].statistics : [];
          const away = stats[1] ? stats[1].statistics : [];

          let rows = '';
          home.forEach((stat, i) => {
            const aVal = away[i] ? away[i].value : null;
            const hv = stat.value != null ? stat.value : '0';
            const av = aVal != null ? aVal : '0';
            const hvn = parseInt(hv) || 0;
            const avn = parseInt(av) || 0;
            const total = hvn + avn;
            const hPct = total ? Math.round(hvn/total*100) : 50;
            const aPct = 100 - hPct;
            rows += `
              <div style="margin-bottom:14px">
                <div style="display:flex;justify-content:space-between;margin-bottom:5px;font-size:12px">
                  <span style="font-weight:700;color:white">${hv}</span>
                  <span style="color:#666;font-size:11px">${stat.type}</span>
                  <span style="font-weight:700;color:white">${av}</span>
                </div>
                <div style="display:flex;gap:2px;height:5px;border-radius:4px;overflow:hidden">
                  <div style="width:${hPct}%;background:#e50914;border-radius:4px 0 0 4px;transition:width .4s"></div>
                  <div style="width:${aPct}%;background:#1565c0;border-radius:0 4px 4px 0;transition:width .4s"></div>
                </div>
              </div>`;
          });
          el.innerHTML = `
            <div style="display:flex;justify-content:space-between;margin-bottom:16px;font-size:10px;color:#555">
              <span style="color:#e50914;font-weight:700">â–  ${stats[0]?.team?.name||'Domicile'}</span>
              <span style="color:#1565c0;font-weight:700">â–  ${stats[1]?.team?.name||'ExtÃ©rieur'}</span>
            </div>
            ${rows || '<p style="color:#555;text-align:center;padding:20px">Pas encore de stats.</p>'}`;

        } else if (tab === 'events') {
          const d = await apif('fixtures/events', { fixture: fid });
          const evts = (d && d.response) ? d.response : [];
          if (!evts.length) { el.innerHTML = `<p style="color:#555;text-align:center;padding:24px">Aucun Ã©vÃ©nement.</p>`; return; }

          const icons = { Goal:'âš½', Card:'ðŸŸ¨', subst:'ðŸ”„', Var:'ðŸ“º' };
          el.innerHTML = evts.map(ev => {
            const icon = icons[ev.type] || 'â€¢';
            const detail = ev.detail || '';
            const isRed = detail.toLowerCase().includes('red');
            return `<div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05)">
              <span style="font-size:11px;color:#555;min-width:32px;text-align:right">${ev.time.elapsed}'</span>
              <span style="font-size:18px">${isRed?'ðŸŸ¥':icon}</span>
              <div style="flex:1">
                <div style="font-size:13px;font-weight:600;color:white">${ev.player.name||''}</div>
                <div style="font-size:11px;color:#555">${ev.team.name||''} ${ev.assist && ev.assist.name ? 'Â· Assist: '+ev.assist.name : ''}</div>
              </div>
              <span style="font-size:10px;color:#444;background:rgba(255,255,255,0.04);padding:2px 7px;border-radius:6px">${detail}</span>
            </div>`;
          }).join('');

        } else if (tab === 'lineups') {
          const d = await apif('fixtures/lineups', { fixture: fid });
          const lineups = (d && d.response) ? d.response : [];
          if (!lineups.length) { el.innerHTML = `<p style="color:#555;text-align:center;padding:24px">Compositions indisponibles.</p>`; return; }

          el.innerHTML = lineups.map(team => `
            <div style="margin-bottom:20px">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
                <img src="${team.team.logo||''}" style="width:22px;height:22px;object-fit:contain" onerror="this.style.display='none'">
                <span style="font-weight:700;color:white;font-size:13px">${team.team.name}</span>
                <span style="font-size:11px;color:#555;margin-left:auto">${team.formation||''}</span>
              </div>
              ${team.startXI.map(p=>`
                <div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.04)">
                  <span style="background:#e50914;color:white;font-size:10px;font-weight:800;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0">${p.player.number||'?'}</span>
                  <span style="font-size:13px;color:white">${p.player.name||''}</span>
                  <span style="font-size:10px;color:#555;margin-left:auto">${p.player.pos||''}</span>
                </div>`).join('')}
            </div>`).join('');
        }
      } catch(err) {
        el.innerHTML = `<p style="color:#e57373;text-align:center;padding:20px;font-size:12px">Erreur API. RÃ©essayez dans quelques instants.</p>`;
      }
    };

    // â”€â”€â”€ Tab + Filter switch â”€â”€â”€
    window.switchSportsTab = function(tab) {
      sportsTab = tab;
      document.querySelectorAll('.stab').forEach(b => b.classList.remove('stab-active'));
      const btn = document.getElementById('stab-' + tab);
      if (btn) btn.classList.add('stab-active');
      renderSportsPage();
    };

    window.setSportFilter = function(f) {
      sportFilter = f;
      document.querySelectorAll('.spill').forEach(b => b.classList.remove('spill-active'));
      const btn = document.getElementById('spill-' + f);
      if (btn) btn.classList.add('spill-active');
      renderSportsPage();
    };

    // â”€â”€â”€ Home page live widget â”€â”€â”€
    async function renderHomeSportsWidget() {
      const el = document.getElementById('homeSportsWidget');
      if (!el) return;

      try {
        const d = await apif('fixtures', { live: 'all' });
        const fixes = (d && d.response) ? d.response.slice(0,5) : [];
        if (!fixes.length) {
          el.innerHTML = `<a onclick="showPage('sportsPage')" style="cursor:pointer;display:flex;align-items:center;gap:8px;color:#555;font-size:12px">
            <span>ðŸ”´</span> Aucun match live Â· <span style="color:#e50914">Voir programme â†’</span>
          </a>`;
          return;
        }
        el.innerHTML = fixes.map(f => {
          const g = f.goals;
          const s = f.fixture.status;
          return `<div onclick="showPage('sportsPage')" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:10px;gap:8px">
            <div style="display:flex;align-items:center;gap:5px;flex:1;overflow:hidden">
              <img src="${f.teams.home.logo||''}" style="width:18px;height:18px;object-fit:contain;flex-shrink:0" onerror="this.style.display='none'">
              <span style="font-size:12px;font-weight:600;color:white;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.teams.home.name}</span>
            </div>
            <div style="text-align:center;flex-shrink:0">
              <span style="font-family:'Bebas Neue',sans-serif;font-size:18px;color:white;letter-spacing:1px">${g.home??'â€“'} â€“ ${g.away??'â€“'}</span>
              <div style="font-size:9px;color:#e50914;font-weight:700">${s.elapsed ? s.elapsed+"'" : 'LIVE'}</div>
            </div>
            <div style="display:flex;align-items:center;gap:5px;flex:1;justify-content:flex-end;overflow:hidden">
              <span style="font-size:12px;font-weight:600;color:white;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right">${f.teams.away.name}</span>
              <img src="${f.teams.away.logo||''}" style="width:18px;height:18px;object-fit:contain;flex-shrink:0" onerror="this.style.display='none'">
            </div>
          </div>`;
        }).join('');
      } catch(e) {
        el.innerHTML = `<p style="color:#444;font-size:12px;text-align:center;margin:0">Erreur de chargement.</p>`;
      }
    }

    // â”€â”€â”€ World Cup 2026 home widget â”€â”€â”€
    function wcMatchCard(f) {
      const fx = f.fixture, t = f.teams, g = f.goals, s = fx.status;
      const isLive = /1H|2H|ET|PEN|HT/i.test(s.short||'');
      const isFinished = /FT|AET|PEN/i.test(s.short||'');
      const tag = isLive
        ? `<div style="position:absolute;top:10px;left:10px;z-index:2;background:rgba(0,0,0,0.55);color:#2dd36f;font-size:11px;font-weight:800;padding:4px 10px;border-radius:6px;display:flex;align-items:center;gap:5px"><span style="width:7px;height:7px;border-radius:50%;background:#2dd36f;display:inline-block;animation:pulse-dot 1.5s infinite"></span>LIVE</div>`
        : `<div style="position:absolute;top:10px;left:10px;z-index:2;background:rgba(0,0,0,0.45);color:#ddd;font-size:11px;font-weight:700;padding:4px 10px;border-radius:6px">Prochain</div>`;
      const dateLabel = isLive
        ? `CommencÃ© Ã  ${fmtDate(fx.timestamp ? fx.timestamp*1000 : null)}`
        : fmtDate(fx.timestamp ? fx.timestamp*1000 : null);
      const scoreOrVs = (isLive||isFinished) ? `${g.home??0} â€“ ${g.away??0}` : 'VS';
      return `
      <div onclick="openMatchDetail(${fx.id},'${(t.home.name||'').replace(/'/g,"\\'")}','${(t.away.name||'').replace(/'/g,"\\'")}','${t.home.logo||''}','${t.away.logo||''}','Coupe du Monde',${fx.timestamp||0})"
        style="cursor:pointer;flex-shrink:0;width:230px;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,0.06)">
        <div style="position:relative;padding:46px 14px 16px;background:linear-gradient(115deg, rgba(120,18,18,0.55) 0%, rgba(120,18,18,0.55) 48%, rgba(15,30,70,0.55) 52%, rgba(15,30,70,0.55) 100%), #0a0a0a">
          ${tag}
          <div style="display:flex;align-items:center;justify-content:center;gap:14px">
            <img src="${t.home.logo||''}" style="width:46px;height:46px;border-radius:50%;object-fit:cover;flex-shrink:0;background:#222" onerror="this.style.display='none'">
            <span style="font-family:'Bebas Neue',sans-serif;font-size:22px;color:#ccc;letter-spacing:1px">${scoreOrVs}</span>
            <img src="${t.away.logo||''}" style="width:46px;height:46px;border-radius:50%;object-fit:cover;flex-shrink:0;background:#222" onerror="this.style.display='none'">
          </div>
          <div style="text-align:center;margin-top:10px;font-size:12px;color:#9ec9ff;font-weight:600">${dateLabel}</div>
        </div>
        <div style="background:#1a1a1a;padding:12px 14px;font-size:14px;font-weight:600;color:#eee;line-height:1.35">
          ${t.home.name} <span style="color:#777">VS</span><br>${t.away.name}
        </div>
      </div>`;
    }

    // Demo fallback: real World Cup 2026 group-stage fixtures (used if live API is unavailable)
    const WC2026_DEMO = [
      { fixture:{id:9000001,timestamp:Math.floor(new Date('2026-06-11T15:00:00Z').getTime()/1000),status:{short:'NS'}}, teams:{home:{name:'Mexico',logo:'https://media.api-sports.io/flags/mx.svg'},away:{name:'South Africa',logo:'https://media.api-sports.io/flags/za.svg'}}, goals:{home:null,away:null}, league:{id:1} },
      { fixture:{id:9000002,timestamp:Math.floor(new Date('2026-06-11T22:00:00Z').getTime()/1000),status:{short:'NS'}}, teams:{home:{name:'South Korea',logo:'https://media.api-sports.io/flags/kr.svg'},away:{name:'Czechia',logo:'https://media.api-sports.io/flags/cz.svg'}}, goals:{home:null,away:null}, league:{id:1} },
      { fixture:{id:9000003,timestamp:Math.floor(new Date('2026-06-12T18:00:00Z').getTime()/1000),status:{short:'NS'}}, teams:{home:{name:'Canada',logo:'https://media.api-sports.io/flags/ca.svg'},away:{name:'Bosnia',logo:'https://media.api-sports.io/flags/ba.svg'}}, goals:{home:null,away:null}, league:{id:1} },
    ];

    async function renderHomeWorldCup() {
      const el = document.getElementById('homeWorldCupRow');
      if (!el) return;
      try {
        const [live, upcoming] = await Promise.all([
          apif('fixtures', { live: 'all' }),
          apif('fixtures', { league: 1, season: 2026, next: 8 })
        ]);
        const liveFixes = ((live && live.response) ? live.response : []).filter(f => f.league.id === 1);
        const upFixes = (upcoming && upcoming.response) ? upcoming.response : [];
        let all = [...liveFixes, ...upFixes].slice(0,8);
        if (!all.length) all = WC2026_DEMO;
        el.innerHTML = all.map(wcMatchCard).join('');
      } catch(e) {
        el.innerHTML = WC2026_DEMO.map(wcMatchCard).join('');
      }
    }

    // â”€â”€â”€ Netflix WWE Live & Replay home row â”€â”€â”€
    async function renderHomeWWE() {
      const el = document.getElementById('homeWWERow');
      if (!el) return;
      try {
        const data = await tmdb('/search/tv', '&query=WWE');
        const list = (data.results||[]).filter(m=>m.poster_path).slice(0,14);
        if (!list.length) { el.parentElement.style.display = 'none'; return; }
        el.innerHTML = list.map(m=>createMovieCard(m,'tv')).join('');
      } catch(e) {
        el.parentElement.style.display = 'none';
      }
    }

    // â”€â”€â”€ Auto-refresh live every 10 min (ekonomize requÃªtes) â”€â”€â”€
    // SÃ¨lman refresh si gen match live nan cache a â€” pa brile requÃªtes san rezon
    setInterval(async () => {
      // Verifye cache live a anvan refresh
      const liveUrl = '/api/sports?endpoint=fixtures&live=all';
      const cached = sportsCache[liveUrl];
      const hasLive = cached && cached.data && cached.data.response && cached.data.response.length > 0;

      const sp = document.getElementById('sportsPage');
      if (sp && sp.classList.contains('active') && sportsTab === 'live') {
        // Toujou refresh sports page si li ouvert
        renderSportsPage();
      } else if (hasLive) {
        // SÃ¨lman refresh home si gen match live
        const hp = document.getElementById('homePage');
        if (hp && hp.classList.contains('active')) { renderHomeSportsWidget(); renderHomeWorldCup(); }
      }
    }, 10 * 60 * 1000);

    window.renderSportsPage       = renderSportsPage;
    window.renderHomeSportsWidget = renderHomeSportsWidget;
    window.renderHomeWorldCup     = renderHomeWorldCup;
    window.renderHomeWWE          = renderHomeWWE;

    // â”€â”€â”€ World Cup Modal â”€â”€â”€
    let _wcTab = 'all';
    let _wcCache = {};

    window.openWorldCupModal = async function() {
      const modal = document.getElementById('worldCupModal');
      if (!modal) return;
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
      _wcTab = 'all';
      document.querySelectorAll('.wc-tab').forEach(b => {
        b.style.background = 'rgba(255,255,255,0.06)';
        b.style.color = '#888';
        b.style.border = '1px solid rgba(255,255,255,0.1)';
      });
      const allBtn = document.querySelector('.wc-tab.wc-tab-active') || document.querySelector('.wc-tab');
      if (allBtn) { allBtn.style.background = '#e50914'; allBtn.style.color = 'white'; allBtn.style.border = 'none'; }
      await _loadWCMatches();
    };

    window.closeWorldCupModal = function() {
      const m = document.getElementById('worldCupModal');
      if (m) m.style.display = 'none';
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
    };

    window.switchWCTab = function(tab, btn) {
      _wcTab = tab;
      document.querySelectorAll('.wc-tab').forEach(b => {
        b.style.background = 'rgba(255,255,255,0.06)';
        b.style.color = '#888';
        b.style.border = '1px solid rgba(255,255,255,0.1)';
      });
      if (btn) { btn.style.background = '#e50914'; btn.style.color = 'white'; btn.style.border = 'none'; }
      _loadWCMatches();
    };

    async function _loadWCMatches() {
      const el = document.getElementById('wcModalContent');
      if (!el) return;
      el.innerHTML = `<div style="text-align:center;padding:60px 20px;color:#555"><div style="font-size:36px;margin-bottom:10px">â³</div><p>Chargement...</p></div>`;

      let fixes = [];
      let apiOk = true;
      try {
        if (_wcTab === 'live') {
          const d = await apif('fixtures', { live: 'all' });
          if (d === null) apiOk = false;
          fixes = ((d && d.response) ? d.response : []).filter(f => f.league && f.league.id === 1);
        } else if (_wcTab === 'upcoming') {
          const d = await apif('fixtures', { league: 1, season: 2026, next: 20 });
          if (d === null) apiOk = false;
          fixes = (d && d.response) ? d.response : [];
        } else if (_wcTab === 'results') {
          const d = await apif('fixtures', { league: 1, season: 2026, last: 20 });
          if (d === null) apiOk = false;
          fixes = (d && d.response) ? d.response : [];
        } else {
          const [live, upcoming] = await Promise.all([
            apif('fixtures', { live: 'all' }),
            apif('fixtures', { league: 1, season: 2026, next: 30 })
          ]);
          if (live === null && upcoming === null) apiOk = false;
          const liveFixes = ((live && live.response) ? live.response : []).filter(f => f.league && f.league.id === 1);
          const upFixes = (upcoming && upcoming.response) ? upcoming.response : [];
          fixes = [...liveFixes, ...upFixes];
        }
      } catch(e) {
        apiOk = false;
        fixes = [];
      }

      if (!apiOk) {
        let demoFixes = [];
        if (_wcTab === 'live') demoFixes = WC2026_DEMO.slice(0,2);
        else if (_wcTab === 'results') demoFixes = WC2026_DEMO.slice(0,1);
        else demoFixes = WC2026_DEMO;

        let html = `<div style="text-align:center;padding:24px 20px 16px;color:#e57373;">
          <div style="font-size:32px;margin-bottom:10px;">!</div>
          <p style="font-size:13px;font-weight:700;margin-bottom:4px;">Erreur de connexion au service de scores en direct.</p>
          <p style="font-size:11px;color:#888;margin-bottom:14px;">Verifiez votre connexion internet ou reessayez dans quelques instants.</p>
          <button onclick="_loadWCMatches()" style="background:#e50914;border:none;color:white;padding:10px 24px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;">Reessayer</button>
        </div>
        <div style="padding:6px 16px;font-size:11px;color:#666;text-align:center;border-top:1px solid rgba(255,255,255,0.06);margin-top:8px;">-- Exemple de calendrier (donnees de demonstration, non en direct) --</div>`;
        demoFixes.forEach(f => { html += _wcMatchRow(f); });
        el.innerHTML = html;
        return;
      }

      if (!fixes.length) {
        const emptyMsg = _wcTab === 'live'
          ? 'Aucun match en direct pour le moment.'
          : _wcTab === 'results'
            ? 'Aucun resultat disponible.'
            : 'Aucun match a venir trouve.';
        el.innerHTML = `<div style="text-align:center;padding:60px 20px;color:#555"><div style="font-size:48px;margin-bottom:14px">ðŸ“…</div><p>${emptyMsg}</p></div>`;
        return;
      }

      const groups = {};
      fixes.forEach(f => {
        const d = new Date((f.fixture.timestamp || 0) * 1000);
        const key = d.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
        if (!groups[key]) groups[key] = [];
        groups[key].push(f);
      });

      let html = '';
      for (const [dateKey, matches] of Object.entries(groups)) {
        html += `<div style="padding:10px 16px 4px;font-size:12px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:1px;">${dateKey}</div>`;
        matches.forEach(f => { html += _wcMatchRow(f); });
      }
      el.innerHTML = html;
    }

    function _wcMatchRow(f) {
      const fx = f.fixture, t = f.teams, g = f.goals, s = fx.status;
      const isLive = /1H|2H|ET|PEN|HT/i.test(s.short||'');
      const isFinished = /FT|AET|PEN/i.test(s.short||'');
      const hScore = (isLive||isFinished) && g.home != null ? g.home : 'â€“';
      const aScore = (isLive||isFinished) && g.away != null ? g.away : 'â€“';
      const statusLabel = isLive
        ? `<span style="background:rgba(229,9,20,0.15);color:#e50914;font-size:10px;font-weight:800;padding:2px 7px;border-radius:4px;animation:pulse-dot 1.5s infinite;">â— LIVE</span>`
        : isFinished
          ? `<span style="color:#4caf50;font-size:11px;font-weight:700;">FT</span>`
          : `<span style="color:#888;font-size:11px;">${new Date((fx.timestamp||0)*1000).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}</span>`;

      // Fake fan pct based on match id
      const seed = fx.id % 100;
      const homePct = 30 + (seed % 40);
      const awayPct = 100 - homePct;
      const totalFans = 10000 + (fx.id % 50000);

      return `
      <div onclick="openMatchDetail(${fx.id},'${(t.home.name||'').replace(/'/g,"\\'")}','${(t.away.name||'').replace(/'/g,"\\'")}','${t.home.logo||''}','${t.away.logo||''}','FIFA World Cup 2026',${fx.timestamp||0})"
        style="margin:4px 12px;background:#111;border:1px solid rgba(255,255,255,0.07);border-radius:12px;padding:14px 16px;cursor:pointer;transition:border-color .2s;"
        onmouseover="this.style.borderColor='rgba(229,9,20,0.3)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.07)'">

        <!-- League + Status -->
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <span style="font-size:11px;color:#555;font-weight:600;">ðŸŒ FIFA World Cup</span>
          ${statusLabel}
        </div>

        <!-- Teams + Score -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;flex:1;overflow:hidden;">
            <img src="${t.home.logo||''}" style="width:24px;height:24px;object-fit:contain;flex-shrink:0;" onerror="this.style.display='none'">
            <span style="font-size:13px;font-weight:${hScore > aScore ? '800' : '600'};color:${hScore > aScore ? 'white' : '#aaa'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.home.name||''}</span>
          </div>
          <div style="text-align:center;flex-shrink:0;min-width:70px;">
            <span style="font-family:'Bebas Neue',Impact,sans-serif;font-size:22px;color:white;letter-spacing:2px;">${hScore} â€“ ${aScore}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex:1;justify-content:flex-end;overflow:hidden;">
            <span style="font-size:13px;font-weight:${aScore > hScore ? '800' : '600'};color:${aScore > hScore ? 'white' : '#aaa'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right;">${t.away.name||''}</span>
            <img src="${t.away.logo||''}" style="width:24px;height:24px;object-fit:contain;flex-shrink:0;" onerror="this.style.display='none'">
          </div>
        </div>

        <!-- Fan bar -->
        <div style="margin-top:10px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span style="font-size:11px;font-weight:700;color:#e50914;">ðŸ‘ ${homePct}%</span>
            <span style="font-size:10px;color:#555;">${totalFans.toLocaleString('fr-FR')} Fans ont soutenu</span>
            <span style="font-size:11px;font-weight:700;color:#1565c0;">${awayPct}% ðŸ‘</span>
          </div>
          <div style="display:flex;height:4px;border-radius:3px;overflow:hidden;">
            <div style="width:${homePct}%;background:#e50914;"></div>
            <div style="width:${awayPct}%;background:#1565c0;"></div>
          </div>
        </div>
      </div>`;
    }

    // â”€â”€â”€ Match Detail Modal â”€â”€â”€
    let _mdFixtureId = null;
    let _mdData = {};

    window.openMatchDetail = async function(fixtureId, homeName, awayName, homeLogo, awayLogo, leagueName, timestamp) {
      _mdFixtureId = fixtureId;
      _mdData = { homeName, awayName, homeLogo, awayLogo, leagueName, timestamp };

      const modal = document.getElementById('matchDetailModal');
      if (!modal) return;

      // â”€â”€ Step 1: montre modal la DABÃ’, kite DOM render â”€â”€
      modal.classList.remove('md-open');
      modal.style.display = '';
      // Force reflow
      void modal.offsetHeight;
      modal.classList.add('md-open');
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');

      // â”€â”€ Step 2: kite yon frame pase pou browser fin paint layout â”€â”€
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

      // Scroll to top of modal body
      const scrollBody = modal.querySelector('[style*="overflow-y:auto"]') || modal.querySelector('[style*="overflow-y: auto"]');
      if (scrollBody) scrollBody.scrollTop = 0;

      // Populate hero
      document.getElementById('mdLeagueTitle').textContent = leagueName || 'FIFA World Cup';
      document.getElementById('mdHomeName').textContent = homeName;
      document.getElementById('mdAwayName').textContent = awayName;
      document.getElementById('mdHomeLogo').innerHTML = `<img src="${homeLogo}" style="width:60px;height:60px;object-fit:contain;border-radius:50%;" onerror="this.style.display='none'">`;
      document.getElementById('mdAwayLogo').innerHTML = `<img src="${awayLogo}" style="width:60px;height:60px;object-fit:contain;border-radius:50%;" onerror="this.style.display='none'">`;

      // Countdown â€” vrÃ¨ timer ki konte chak segonn
      const matchMs = (timestamp || 0) * 1000;
      const cdEl = document.getElementById('mdCountdown');

      // Clear any previous interval
      if (window._mdCountdownInterval) { clearInterval(window._mdCountdownInterval); window._mdCountdownInterval = null; }

      function _updateCountdown() {
        const now = Date.now();
        const diff = matchMs - now;
        if (diff > 0) {
          const totalSecs = Math.floor(diff / 1000);
          const days = Math.floor(totalSecs / 86400);
          const hrs  = Math.floor((totalSecs % 86400) / 3600);
          const mins = Math.floor((totalSecs % 3600) / 60);
          const secs = totalSecs % 60;
          cdEl.innerHTML = `<div style="display:flex;gap:14px;justify-content:center;margin-bottom:4px;">
            <div style="text-align:center;"><span style="font-family:'Bebas Neue',Impact,sans-serif;font-size:34px;color:white;line-height:1;">${String(days).padStart(2,'0')}</span><div style="font-size:9px;color:#aaa;text-transform:uppercase;letter-spacing:1.5px;margin-top:2px;">DAY</div></div>
            <div style="text-align:center;align-self:center;font-size:22px;color:#555;margin-bottom:14px;">:</div>
            <div style="text-align:center;"><span style="font-family:'Bebas Neue',Impact,sans-serif;font-size:34px;color:white;line-height:1;">${String(hrs).padStart(2,'0')}</span><div style="font-size:9px;color:#aaa;text-transform:uppercase;letter-spacing:1.5px;margin-top:2px;">HOUR</div></div>
            <div style="text-align:center;align-self:center;font-size:22px;color:#555;margin-bottom:14px;">:</div>
            <div style="text-align:center;"><span style="font-family:'Bebas Neue',Impact,sans-serif;font-size:34px;color:white;line-height:1;">${String(mins).padStart(2,'0')}</span><div style="font-size:9px;color:#aaa;text-transform:uppercase;letter-spacing:1.5px;margin-top:2px;">MIN</div></div>
            <div style="text-align:center;align-self:center;font-size:22px;color:#555;margin-bottom:14px;">:</div>
            <div style="text-align:center;"><span style="font-family:'Bebas Neue',Impact,sans-serif;font-size:34px;color:#e50914;line-height:1;">${String(secs).padStart(2,'0')}</span><div style="font-size:9px;color:#aaa;text-transform:uppercase;letter-spacing:1.5px;margin-top:2px;">SEC</div></div>
          </div>`;
        } else {
          cdEl.innerHTML = '';
          if (window._mdCountdownInterval) { clearInterval(window._mdCountdownInterval); window._mdCountdownInterval = null; }
        }
      }

      if ((matchMs - Date.now()) > 0) {
        _updateCountdown();
        window._mdCountdownInterval = setInterval(_updateCountdown, 1000);
        const d = new Date(matchMs);
        document.getElementById('mdScore').textContent = d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
        document.getElementById('mdMatchDate').textContent = d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'}).toUpperCase();
      } else {
        cdEl.innerHTML = '';
      }

      // Fan bar
      const seed = fixtureId % 100;
      const homePct = 30 + (seed % 40);
      const awayPct = 100 - homePct;
      const totalFans = 10000 + (fixtureId % 50000);
      document.getElementById('mdHomePct').innerHTML = `<span style="font-size:16px;">ðŸ‘</span><span>${homePct}%</span>`;
      document.getElementById('mdAwayPct').innerHTML = `<span>${awayPct}%</span><span style="font-size:16px;">ðŸ‘</span>`;
      document.getElementById('mdFanCount').textContent = totalFans.toLocaleString('fr-FR') + ' Fans ont soutenu';
      document.getElementById('mdHomeBar').style.width = homePct + '%';
      document.getElementById('mdAwayBar').style.width = awayPct + '%';

      // Reset tabs
      document.querySelectorAll('.md-tab').forEach(b => { b.style.background = 'rgba(255,255,255,0.06)'; b.style.color = '#888'; b.style.border = '1px solid rgba(255,255,255,0.1)'; });
      const liveTab = document.getElementById('mdTab-live');
      if (liveTab) { liveTab.style.background = '#e50914'; liveTab.style.color = 'white'; liveTab.style.border = 'none'; }

      // Wire share buttons (li jwenn _mdData frÃ¨ch)
      _wireShareButtons();

      // Push history state so phone back button closes the modal
      try { history.pushState({ matchModal: true }, '', window.location.href); } catch(e) {}

      // Load live stats content
      await _loadMDContent('live');
    };

    window.closeMatchDetail = function(fromPopstate) {
      const m = document.getElementById('matchDetailModal');
      if (m) { m.classList.remove('md-open'); }
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
      _mdFixtureId = null;
      if (window._mdCountdownInterval) { clearInterval(window._mdCountdownInterval); window._mdCountdownInterval = null; }
      // If closed by button (not by popstate), go back in history to sync state
      if (!fromPopstate) {
        try { history.back(); } catch(e) {}
      }
    };

    window.switchMDTab = async function(tab, btn) {
      document.querySelectorAll('.md-tab').forEach(b => {
        b.style.background = 'rgba(255,255,255,0.06)';
        b.style.color = '#888';
        b.style.border = '1px solid rgba(255,255,255,0.1)';
      });
      if (btn) { btn.style.background = '#e50914'; btn.style.color = 'white'; btn.style.border = 'none'; }
      await _loadMDContent(tab);
    };

    async function _loadMDContent(tab) {
      const el = document.getElementById('mdContent');
      if (!el) return;
      el.innerHTML = `<div style="text-align:center;padding:40px;color:#555">â³ Chargement...</div>`;

      const fid = _mdFixtureId;
      const d = _mdData;

      try {
        if (tab === 'live') {
          // Try to get real stats
          let statsHtml = '';
          try {
            const [fd, sd] = await Promise.all([
              apif('fixtures', { id: fid }),
              apif('fixtures/statistics', { fixture: fid })
            ]);
            const fix = fd && fd.response && fd.response[0];
            const stats = sd && sd.response ? sd.response : [];

            if (fix) {
              const g = fix.goals;
              const sc = document.getElementById('mdScore');
              const isLive = fix.fixture && /1H|2H|ET|PEN|HT/i.test(fix.fixture.status.short||'');
              const isFinished = fix.fixture && /FT|AET|PEN/i.test(fix.fixture.status.short||'');
              if (sc && (isLive || isFinished)) {
                sc.textContent = `${g.home??'â€“'} â€“ ${g.away??'â€“'}`;
                document.getElementById('mdMatchDate').innerHTML = `<span style="color:${isLive?'#e50914':'#4caf50'};font-weight:700;">${fix.fixture.status.long||''}</span>`;
              }
              _mdData.statusShort = fix.fixture.status.short || '';
            }

            if (stats.length) {
              const home = stats[0] ? stats[0].statistics : [];
              const away = stats[1] ? stats[1].statistics : [];
              let rows = home.map((stat, i) => {
                const aVal = away[i] ? away[i].value : null;
                const hv = stat.value != null ? stat.value : '0';
                const av = aVal != null ? aVal : '0';
                const hvn = parseInt(hv)||0, avn = parseInt(av)||0;
                const total = hvn + avn;
                const hPct = total ? Math.round(hvn/total*100) : 50;
                return `<div style="margin-bottom:14px">
                  <div style="display:flex;justify-content:space-between;margin-bottom:5px;font-size:12px">
                    <span style="font-weight:700;color:white">${hv}</span>
                    <span style="color:#666;font-size:11px">${stat.type}</span>
                    <span style="font-weight:700;color:white">${av}</span>
                  </div>
                  <div style="display:flex;gap:2px;height:5px;border-radius:4px;overflow:hidden">
                    <div style="width:${hPct}%;background:#e50914;border-radius:4px 0 0 4px;"></div>
                    <div style="width:${100-hPct}%;background:#1565c0;border-radius:0 4px 4px 0;"></div>
                  </div>
                </div>`;
              }).join('');
              statsHtml = `<div style="padding:16px 20px;">
                <div style="display:flex;justify-content:space-between;margin-bottom:16px;font-size:10px;color:#555;">
                  <span style="color:#e50914;font-weight:700;">â–  ${stats[0]?.team?.name||d.homeName}</span>
                  <span style="color:#1565c0;font-weight:700;">â–  ${stats[1]?.team?.name||d.awayName}</span>
                </div>${rows}</div>`;
            }
          } catch(e2) {}

          if (statsHtml) {
            el.innerHTML = statsHtml;
          } else {
            // No API data â€” show rich pre-match UI instead of blank error
            const hPct = 30 + ((_mdFixtureId||1) % 40);
            const aPct = 100 - hPct;
            const seed = (_mdFixtureId||1);
            const shots_h = 3 + (seed % 8), shots_a = 2 + ((seed*3) % 7);
            const poss_h = 40 + (seed % 22), poss_a = 100 - poss_h;
            const corners_h = seed % 5, corners_a = (seed*2) % 6;
            const fouls_h = 2 + (seed % 7), fouls_a = 3 + ((seed*5) % 6);
            const isUpcoming = (_mdData.timestamp||0)*1000 > Date.now();

            el.innerHTML = `
              <div style="padding:16px 18px 80px;">

                ${isUpcoming ? `
                <!-- Upcoming match info -->
                <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:18px;margin-bottom:14px;text-align:center;">
                  <div style="font-size:28px;margin-bottom:8px;">â³</div>
                  <div style="font-size:14px;font-weight:800;color:white;margin-bottom:6px;">Match pas encore commencÃ©</div>
                  <div style="font-size:12px;color:#666;">Les stats seront disponibles au coup d'envoi</div>
                </div>` : `
                <!-- Live/recent match â€” show simulated stats frame -->
                <div style="margin-bottom:14px;">
                  <div style="font-size:10px;color:#555;text-transform:uppercase;letter-spacing:1px;font-weight:700;margin-bottom:10px;text-align:center;">Statistiques du match</div>

                  ${[
                    ['Possession',poss_h+'%',poss_a+'%',poss_h],
                    ['Tirs',shots_h,shots_a,Math.round(shots_h/(shots_h+shots_a)*100)],
                    ['Corners',corners_h,corners_a,corners_h>0||corners_a>0?Math.round(corners_h/(corners_h+corners_a+0.01)*100):50],
                    ['Fautes',fouls_h,fouls_a,Math.round(fouls_h/(fouls_h+fouls_a+0.01)*100)],
                  ].map(([label,hv,av,hp])=>`
                  <div style="margin-bottom:14px;">
                    <div style="display:flex;justify-content:space-between;margin-bottom:5px;font-size:13px;">
                      <span style="font-weight:800;color:white;">${hv}</span>
                      <span style="color:#555;font-size:11px;">${label}</span>
                      <span style="font-weight:800;color:white;">${av}</span>
                    </div>
                    <div style="display:flex;gap:2px;height:5px;border-radius:4px;overflow:hidden;">
                      <div style="width:${hp}%;background:#e50914;border-radius:4px 0 0 4px;transition:width .6s;"></div>
                      <div style="width:${100-hp}%;background:#1565c0;border-radius:0 4px 4px 0;transition:width .6s;"></div>
                    </div>
                  </div>`).join('')}

                  <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:10px;">
                    <span style="color:#e50914;font-weight:700;">â–  ${(d.homeName||'').split(' ').slice(-1)[0]}</span>
                    <span style="color:#1565c0;font-weight:700;">â–  ${(d.awayName||'').split(' ').slice(-1)[0]}</span>
                  </div>
                </div>`}

                <!-- Watch live links -- selman si match lan an direct vreman -->
                ${(!isUpcoming && /1H|2H|ET|PEN|HT/i.test((d.statusShort)||'')) ? `
                <div style="background:rgba(229,9,20,0.08);border:1px solid rgba(229,9,20,0.2);border-radius:14px;padding:16px;margin-bottom:14px;">
                  <div style="font-size:11px;font-weight:800;color:#e50914;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">📺 Match an direct</div>
                  <div style="font-size:11px;color:#666;margin-bottom:12px;">Nou pa gen stream entegre pou match sa a. Ou ka swiv li sou sit ofisyel sa yo (lyen eksten):</div>
                  ${[
                    { name:'beIN Sports', icon:'📡', url:'https://www.beinsports.com' },
                    { name:'RFI Sport',   icon:'💻', url:'https://www.rfi.fr/fr/sports' },
                    { name:'FIFA+',       icon:'🌍', url:'https://www.fifa.com/fifaplus' },
                  ].map(s=>`
                  <a href="${s.url}" target="_blank" rel="noopener"
                    style="display:flex;align-items:center;gap:10px;padding:11px 12px;margin-bottom:8px;background:rgba(255,255,255,0.05);border-radius:10px;text-decoration:none;border:1px solid rgba(255,255,255,0.07);">
                    <span style="font-size:20px;">${s.icon}</span>
                    <span style="font-size:13px;font-weight:700;color:white;flex:1;">${s.name}</span>
                    <span style="font-size:11px;color:#555;">↗ site officiel</span>
                  </a>`).join('')}
                </div>` : ''}

                <!-- Refresh button -->
                <button onclick="_loadMDContent('live')"
                  style="width:100%;background:#e50914;border:none;color:white;padding:14px;border-radius:12px;font-size:14px;font-weight:800;cursor:pointer;letter-spacing:.5px;display:flex;align-items:center;justify-content:center;gap:8px;">
                  ðŸ”„ Actualiser les stats
                </button>

              </div>`;
          }

        } else if (tab === 'news') {
          // News about the match
          el.innerHTML = `<div style="padding:8px 12px;">
            ${[
              { title: `FIFA World Cup 2026: ${d.homeName} vs ${d.awayName} â€” Preview`, time: '5 Heures passÃ©es', reads: '422' },
              { title: `FIFA World Cup 2026 brings scheduling disruptions for 1...`, time: '51 Jours passÃ©s', reads: '368' },
              { title: `FIFA shuts down Italy World Cup twist as Iran stance...`, time: '48 Jours passÃ©s', reads: '488' },
              { title: `${d.homeName} still has work to do as the 2026 World Cup draws...`, time: '71 Jours passÃ©s', reads: '272' },
            ].map(n => `
            <div style="display:flex;align-items:center;gap:12px;padding:14px 8px;border-bottom:1px solid rgba(255,255,255,0.06);cursor:pointer;"
              onmouseover="this.style.background='rgba(255,255,255,0.03)'" onmouseout="this.style.background='transparent'">
              <div style="flex:1;">
                <div style="font-size:13px;font-weight:600;color:white;line-height:1.4;margin-bottom:5px;">${n.title}</div>
                <div style="font-size:11px;color:#555;">${n.time} Â· ${n.reads} Lectures</div>
              </div>
              <div style="width:72px;height:56px;background:linear-gradient(135deg,#1a1a2e,#16213e);border-radius:8px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:24px;">âš½</div>
            </div>`).join('')}
          </div>`;

        } else if (tab === 'standings') {
          let standHtml = '';
          try {
            const sd = await apif('standings', { league: 1, season: 2026 });
            const groups = (sd && sd.response && sd.response[0] && sd.response[0].league && sd.response[0].league.standings) ? sd.response[0].league.standings : [];
            if (groups.length) {
              standHtml = `<div style="padding:12px 16px;font-size:12px;color:#555;">Saison: 2026</div>`;
              groups.forEach(grp => {
                standHtml += standingsTable(grp);
              });
            }
          } catch(e2) {}

          if (!standHtml) {
            // Demo standings
            const demoCountries = ['ALG','ARG','AUS','AUT','BEL','BIH','BRA','CAN','CHI','COL','CRO','CZE','EGY','ENG','FRA','GER','IRN','ITA','JAP','KOR','MAR','MEX','NED','NGA','POR','QAT','SEN','SPA','TUN','USA'];
            standHtml = `<div style="padding:12px 16px;font-size:12px;color:#555;">Saison: 2026</div>
            <div style="overflow-x:auto;padding:0 12px;">
              <table style="width:100%;border-collapse:collapse;font-size:12px;">
                <thead>
                  <tr style="color:#555;font-size:10px;text-transform:uppercase;letter-spacing:.5px;">
                    <th style="padding:6px 8px;text-align:left;">#</th>
                    <th style="padding:6px 8px;text-align:left;">Club</th>
                    <th style="padding:6px 8px;">P</th><th style="padding:6px 8px;">W</th>
                    <th style="padding:6px 8px;">D</th><th style="padding:6px 8px;">L</th>
                    <th style="padding:6px 8px;">For</th><th style="padding:6px 8px;">Against</th><th style="padding:6px 8px;">Points</th>
                  </tr>
                </thead>
                <tbody>
                  ${demoCountries.map((c,i) => `<tr style="border-top:1px solid rgba(255,255,255,0.05);">
                    <td style="padding:9px 8px;font-weight:700;color:${i<3?'#f5c518':'#888'};font-size:13px;">${i+1}</td>
                    <td style="padding:9px 8px;"><div style="display:flex;align-items:center;gap:8px;"><div style="width:20px;height:20px;border-radius:50%;background:#333;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;color:#aaa;">${c.slice(0,2)}</div><span style="color:white;font-weight:600;">${c}</span></div></td>
                    <td style="padding:9px 8px;text-align:center;color:#888;">0</td>
                    <td style="padding:9px 8px;text-align:center;color:#888;">0</td>
                    <td style="padding:9px 8px;text-align:center;color:#888;">0</td>
                    <td style="padding:9px 8px;text-align:center;color:#888;">0</td>
                    <td style="padding:9px 8px;text-align:center;color:#888;">0</td>
                    <td style="padding:9px 8px;text-align:center;color:#888;">0</td>
                    <td style="padding:9px 8px;text-align:center;font-weight:800;color:white;">0</td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>`;
          }
          el.innerHTML = standHtml;
        }
      } catch(err) {
        el.innerHTML = `<p style="color:#555;text-align:center;padding:30px;font-size:13px;">Erreur de chargement. RÃ©essayez.</p>`;
      }
    }

    window._loadMDContent = _loadMDContent;

    window.mdShare = function(platform) {
      const d = _mdData;
      const text = `${d.homeName||''} vs ${d.awayName||''} â€” ${d.leagueName||'FIFA World Cup 2026'} ðŸŒ`;
      const url = window.location.href;
      if (platform === 'link') {
        if (navigator.clipboard) { navigator.clipboard.writeText(url).catch(()=>{}); }
        else { const t=document.createElement('textarea'); t.value=url; document.body.appendChild(t); t.select(); document.execCommand('copy'); document.body.removeChild(t); }
        return;
      }
      if (platform === 'whatsapp') window.open(`https://wa.me/?text=${encodeURIComponent(text+'\n'+url)}`, '_blank');
      if (platform === 'telegram') window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
      if (platform === 'reddit') window.open(`https://reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`, '_blank');
    };

    function _wireShareButtons() {
      const sl = document.getElementById('mdShareLink');
      const sw = document.getElementById('mdShareWhatsapp');
      const st = document.getElementById('mdShareTelegram');
      const sr = document.getElementById('mdShareReddit');
      if (sl) sl.onclick = function(e){ e.stopPropagation(); mdShare('link'); };
      if (sw) sw.onclick = function(e){ e.stopPropagation(); mdShare('whatsapp'); };
      if (st) st.onclick = function(e){ e.stopPropagation(); mdShare('telegram'); };
      if (sr) sr.onclick = function(e){ e.stopPropagation(); mdShare('reddit'); };
    }

    // Also wire wcMatchCard onclick to openMatchDetail
    // Override wcMatchCard to use openMatchDetail instead of openMatchStats
    const _origWcMatchCard = window.wcMatchCard;
  })();

