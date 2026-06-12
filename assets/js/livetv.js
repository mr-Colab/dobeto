// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ðŸ“¡ LIVE TV â€” DonnÃ©es & Logique
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

const LIVE_CHANNELS = [
  // â”€â”€ NOUVÃˆL AYISYEN â”€â”€
  {
    id: 'rtnh', name: 'RTNH / TNH', category: 'news', emoji: 'ðŸ“º',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCsrshxT_qpz5TAiBLZwyUOw&autoplay=1&rel=0',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/TNH_Haiti_logo.png/120px-TNH_Haiti_logo.png',
    desc: 'Radyo Televizyon Nasyonal dAyiti â€” nouvÃ¨l ak aktyalite'
  },
  {
    id: 'caraibes', name: 'Tele CaraÃ¯bes', category: 'news', emoji: 'ðŸ“¡',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCWwP6VfG61i7BWSV0H3Jn9A&autoplay=1&rel=0',
    logo: '',
    desc: 'Chaine 22 â€” nouvÃ¨l ak emisyon ayisyen 24/7'
  },
  {
    id: 'kiskeya', name: 'Tele Kiskeya', category: 'news', emoji: 'ðŸ—ºï¸',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCvhVWpNb4duWL4_q1sHCEXg&autoplay=1&rel=0',
    logo: '',
    desc: 'NouvÃ¨l ak aktyalite ayisyen'
  },
  {
    id: 'magictv', name: 'Magic 9', category: 'news', emoji: 'ðŸ”µ',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCEiXz_vKFUTSeMUEIiXvTMg&autoplay=1&rel=0',
    logo: '',
    desc: 'EnfÃ²masyon ak divertisiman ayisyen'
  },

  // â”€â”€ DIVÃˆTISMAN â”€â”€
  {
    id: 'beleiv', name: 'Bele IV', category: 'entertain', emoji: 'ðŸŽµ',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCqhvUR6WkMT3J0xWAMlFGJg&autoplay=1&rel=0',
    logo: '',
    desc: 'Mizik ayisyen ak karayibeen â€” konpa, rasin, zouk'
  },
  {
    id: 'hbntv', name: 'HBN TV', category: 'entertain', emoji: 'ðŸŽ¬',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCe6mR7U5g9jxqBMCFQNpGiA&autoplay=1&rel=0',
    logo: '',
    desc: 'Mizik, fim ak divÃ¨tisman ayisyen'
  },

  // â”€â”€ RELIJYON â”€â”€
  {
    id: 'lumiere', name: 'LumiÃ¨re TV', category: 'religion', emoji: 'âœï¸',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCYTcaF5tGBbNLhcLrXnMqgQ&autoplay=1&rel=0',
    logo: '',
    desc: 'Televizyon kretyen ayisyen â€” adorasyon ak predikasyon'
  },
  {
    id: 'vision2', name: 'Vision 2000', category: 'religion', emoji: 'ðŸ™',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCn6zxFGJR3GJVcge3FeVuRg&autoplay=1&rel=0',
    logo: '',
    desc: 'Emisyon relijyez ak spiritwÃ¨l ayisyen'
  },

  // â”€â”€ ENTÃˆNASYONAL â”€â”€
  {
    id: 'france24fr', name: 'France 24 FR', category: 'intl', emoji: 'ðŸ‡«ðŸ‡·',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCO6K9nDQaE_MkXfCvxCEpDg&autoplay=1&rel=0',
    logo: '',
    desc: 'NouvÃ¨l entÃ¨nasyonal an fransÃ¨ 24/7'
  },
  {
    id: 'france24en', name: 'France 24 EN', category: 'intl', emoji: 'ðŸŒ',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCQfwfsi5VrQ8yKZ-UWmAEFg&autoplay=1&rel=0',
    logo: '',
    desc: 'International news in English 24/7'
  },
  {
    id: 'bbc', name: 'BBC News', category: 'intl', emoji: 'ðŸŒ',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UC16niRr50-MSBwiO3YDb3RA&autoplay=1&rel=0',
    logo: '',
    desc: 'Breaking news & analysis from the BBC'
  },
  {
    id: 'dw', name: 'DW FranÃ§ais', category: 'intl', emoji: 'ðŸ‡©ðŸ‡ª',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCR2kTlP9DQHx2aJTkCdj_hQ&autoplay=1&rel=0',
    logo: '',
    desc: 'Deutsche Welle â€” nouvÃ¨l mondyal an fransÃ¨'
  },
  {
    id: 'aljazeera', name: 'Al Jazeera EN', category: 'intl', emoji: 'ðŸŒ',
    streamUrl: 'https://www.youtube.com/embed/live_stream?channel=UCNye-wNBqNL5ZzHSJj3l8Bg&autoplay=1&rel=0',
    logo: '',
    desc: 'Global news & documentaries 24/7'
  },
];

let _liveTVFilter = 'all';

function renderLiveTVPage() {
  _liveTVFilter = 'all';
  document.querySelectorAll('.livetv-tab').forEach(btn => {
    const isAll = btn.dataset.filter === 'all';
    btn.style.background = isAll ? '#e50914' : 'rgba(255,255,255,0.07)';
    btn.style.color      = isAll ? 'white'   : 'rgba(255,255,255,0.5)';
  });
  _renderLiveTVGrid(LIVE_CHANNELS);
}

function filterLiveTV(cat) {
  _liveTVFilter = cat;
  document.querySelectorAll('.livetv-tab').forEach(btn => {
    const active = btn.dataset.filter === cat;
    btn.style.background = active ? '#e50914' : 'rgba(255,255,255,0.07)';
    btn.style.color      = active ? 'white'   : 'rgba(255,255,255,0.5)';
  });
  const list = cat === 'all' ? LIVE_CHANNELS : LIVE_CHANNELS.filter(c => c.category === cat);
  _renderLiveTVGrid(list);
}

function _renderLiveTVGrid(channels) {
  const grid = document.getElementById('liveTVGrid');
  if (!grid) return;
  if (channels.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:rgba(255,255,255,0.25);">
      <div style="font-size:36px;margin-bottom:12px;">ðŸ“¡</div>
      <p style="font-size:14px;">Okenn chaÃ®ne nan kategori sa a pou kounye a.</p>
    </div>`;
    return;
  }
  grid.innerHTML = channels.map(ch => {
    const hasStream = !!ch.streamUrl;
    return `
      <div onclick="openLiveChannel('${ch.id}')"
        style="cursor:pointer;border-radius:12px;overflow:hidden;background:#111;border:1px solid rgba(255,255,255,0.06);transition:transform 0.2s,border-color 0.2s;"
        onmouseover="this.style.transform='translateY(-3px)';this.style.borderColor='rgba(229,9,20,0.4)';"
        onmouseout="this.style.transform='';this.style.borderColor='rgba(255,255,255,0.06)';">
        <!-- Thumbnail -->
        <div style="position:relative;aspect-ratio:16/9;background:linear-gradient(135deg,#1a0008,#0d0d1a);overflow:hidden;display:flex;align-items:center;justify-content:center;">
          ${ch.logo
            ? `<img src="${ch.logo}" style="width:70%;max-height:60%;object-fit:contain;" loading="lazy" onerror="this.style.display='none'">`
            : `<span style="font-size:32px;">${ch.emoji}</span>`
          }
          <!-- LIVE badge -->
          <div style="position:absolute;top:8px;left:8px;display:flex;align-items:center;gap:5px;background:${hasStream ? 'rgba(229,9,20,0.9)' : 'rgba(60,60,60,0.9)'};padding:3px 8px;border-radius:4px;">
            ${hasStream ? '<span style="width:6px;height:6px;background:white;border-radius:50%;display:inline-block;animation:livePulse 1.4s infinite;"></span>' : ''}
            <span style="color:white;font-size:8px;font-weight:800;letter-spacing:1px;">${hasStream ? 'LIVE' : 'BYENTÃ’'}</span>
          </div>
          <div style="position:absolute;inset:0;background:linear-gradient(to bottom,transparent 40%,rgba(0,0,0,0.6) 100%);"></div>
        </div>
        <!-- Info -->
        <div style="padding:10px 12px 12px;">
          <div style="color:white;font-weight:700;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:4px;">${ch.name}</div>
          <div style="color:rgba(255,255,255,0.35);font-size:10px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${ch.desc}</div>
        </div>
      </div>`;
  }).join('');
}

// â”€â”€ Instans hls.js aktif â”€â”€
let _hlsInstance = null;

// â”€â”€ Chaje hls.js depi CDN (yon sÃ¨l fwa) â”€â”€
function _loadHlsJs(cb) {
  if (window.Hls) { cb(); return; }
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.7/hls.min.js';
  s.onload  = cb;
  s.onerror = () => console.error('hls.js pa chaje');
  document.head.appendChild(s);
}

function _isHlsUrl(url) {
  return url && (url.endsWith('.m3u8') || url.includes('.m3u8?'));
}

function _showSpinner(show) {
  const el = document.getElementById('liveTVSpinner');
  if (el) el.style.display = show ? 'flex' : 'none';
}

function openLiveChannel(channelId) {
  const ch = LIVE_CHANNELS.find(c => c.id === channelId);
  if (!ch) return;

  // Destroy previous HLS instance
  if (_hlsInstance) { _hlsInstance.destroy(); _hlsInstance = null; }

  const playerEl      = document.getElementById('liveTVPlayer');
  const videoEl       = document.getElementById('liveTVVideo');
  const iframeEl      = document.getElementById('liveTVIframe');
  const nameEl        = document.getElementById('liveTVChannelName');
  const placeholderEl = document.getElementById('liveTVPlaceholderMsg');

  if (!playerEl || !videoEl || !iframeEl || !nameEl) return;

  nameEl.textContent = ch.name + ' â€” ' + ch.emoji;

  // Reset all layers
  videoEl.style.display   = 'none';
  iframeEl.style.display  = 'none';
  iframeEl.src            = '';
  if (placeholderEl) placeholderEl.style.display = 'none';
  _showSpinner(false);

  playerEl.style.display = 'block';

  if (!ch.streamUrl) {
    // Pas de flux â€” afficher placeholder
    if (placeholderEl) placeholderEl.style.display = 'flex';
  } else if (_isHlsUrl(ch.streamUrl)) {
    // â”€â”€ Flux HLS .m3u8 â”€â”€
    _showSpinner(true);
    _loadHlsJs(() => {
      _showSpinner(false);
      videoEl.style.display = 'block';
      if (Hls.isSupported()) {
        _hlsInstance = new Hls({ enableWorker: true, lowLatencyMode: true });
        _hlsInstance.loadSource(ch.streamUrl);
        _hlsInstance.attachMedia(videoEl);
        _hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => videoEl.play().catch(() => {}));
        _hlsInstance.on(Hls.Events.ERROR, (e, data) => {
          if (data.fatal) {
            videoEl.style.display = 'none';
            if (placeholderEl) placeholderEl.style.display = 'flex';
          }
        });
      } else if (videoEl.canPlayType('application/vnd.apple.mpegurl')) {
        // Safari natif HLS
        videoEl.src = ch.streamUrl;
        videoEl.play().catch(() => {});
      } else {
        videoEl.style.display = 'none';
        if (placeholderEl) placeholderEl.style.display = 'flex';
      }
    });
  } else {
    // â”€â”€ YouTube Live oswa lÃ²t iframe embed â”€â”€
    iframeEl.src           = ch.streamUrl;
    iframeEl.style.display = 'block';
  }

  setTimeout(() => playerEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
}

function closeLiveTV() {
  if (_hlsInstance) { _hlsInstance.destroy(); _hlsInstance = null; }
  const videoEl  = document.getElementById('liveTVVideo');
  const iframeEl = document.getElementById('liveTVIframe');
  const playerEl = document.getElementById('liveTVPlayer');
  if (videoEl)  { videoEl.pause(); videoEl.src = ''; videoEl.style.display = 'none'; }
  if (iframeEl) { iframeEl.src = ''; iframeEl.style.display = 'none'; }
  if (playerEl) playerEl.style.display = 'none';
  _showSpinner(false);
}
