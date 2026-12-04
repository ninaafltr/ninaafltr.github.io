// Sprache umschalten (DE/EN) und merken
(function(){
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch(e) {}
  var lang = saved || ((navigator.language || 'de').toLowerCase().indexOf('de') === 0 ? 'de' : 'en');
  function apply(l){
    root.lang = l;
    document.querySelectorAll('.lang button').forEach(function(b){
      b.setAttribute('aria-pressed', b.dataset.set === l ? 'true' : 'false');
    });
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
    try { localStorage.setItem('lang', l); } catch(e) {}
  }
  apply(lang);
  document.addEventListener('click', function(e){
    var b = e.target.closest('.lang button');
    if (b) apply(b.dataset.set);
  });

  // Breitenanzeige am Auswahlrahmen im Hero
  var frame = document.querySelector('.frame');
  var size = frame && frame.querySelector('.size');
  if (frame && size && 'ResizeObserver' in window){
    new ResizeObserver(function(){
      size.textContent = Math.round(frame.offsetWidth) + ' × ' + Math.round(frame.offsetHeight);
    }).observe(frame);
  }

  // Inhaltsverzeichnis auf Projektseiten markieren
  var links = document.querySelectorAll('.toc a');
  if (links.length && 'IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){
          links.forEach(function(a){ a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.chapter').forEach(function(c){ io.observe(c); });
  }
})();
