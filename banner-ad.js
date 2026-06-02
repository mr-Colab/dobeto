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
