/* ============================================
   BIBEK MONDAL — script.js  (FIXED)
   ============================================ */

/* ── LOADER — 3 layer safety net ── */
function hideLoader() {
  var ldr = document.getElementById('ldr');
  if (!ldr) return;
  ldr.style.opacity       = '0';
  ldr.style.visibility    = 'hidden';
  ldr.style.pointerEvents = 'none';
}
setTimeout(hideLoader, 2200);                        // absolute max
setTimeout(hideLoader, 3500);                        // extra safety
window.addEventListener('load', function() {
  setTimeout(hideLoader, 1600);
});
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(hideLoader, 2000);
});

/* ── CUSTOM CURSOR (desktop only) ── */
var isTouch = !window.matchMedia('(pointer:fine)').matches;
if (!isTouch) {
  var cr  = document.getElementById('cr');
  var cr2 = document.getElementById('cr2');
  var mx = 0, my = 0, fx = 0, fy = 0;
  document.addEventListener('mousemove', function(e) {
    mx = e.clientX; my = e.clientY;
    if (cr) { cr.style.left = mx + 'px'; cr.style.top = my + 'px'; }
  });
  (function loop() {
    fx += (mx - fx) * 0.13; fy += (my - fy) * 0.13;
    if (cr2) { cr2.style.left = fx + 'px'; cr2.style.top = fy + 'px'; }
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a,button,.sc,.pc,.rc,.ci,.pstep').forEach(function(el) {
    el.addEventListener('mouseenter', function() { document.body.classList.add('hv'); });
    el.addEventListener('mouseleave', function() { document.body.classList.remove('hv'); });
  });
}

/* ── NAVBAR ── */
var navEl = document.getElementById('nav');
if (navEl) {
  window.addEventListener('scroll', function() {
    navEl.classList.toggle('sk', window.scrollY > 60);
  });
}

/* ── HAMBURGER ── */
var menuOpen = false;
var hamBtn   = document.getElementById('ham');
var mobMenu  = document.getElementById('mob');
if (hamBtn && mobMenu) {
  hamBtn.addEventListener('click', function() {
    menuOpen = !menuOpen;
    var sp = hamBtn.querySelectorAll('span');
    if (menuOpen) {
      mobMenu.classList.add('op');
      sp[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      sp[1].style.opacity   = '0';
      sp[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      mobMenu.classList.remove('op');
      sp.forEach(function(s) { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
  mobMenu.querySelectorAll('a').forEach(function(a) {
    a.addEventListener('click', function() {
      mobMenu.classList.remove('op'); menuOpen = false;
      hamBtn.querySelectorAll('span').forEach(function(s) { s.style.transform=''; s.style.opacity=''; });
    });
  });
}

/* ── HIRE ME ── */
var hb = document.getElementById('hire-btn');
if (hb) hb.addEventListener('click', function() {
  var c = document.getElementById('contact');
  if (c) c.scrollIntoView({ behavior: 'smooth' });
});

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
  a.addEventListener('click', function(e) {
    var t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── SCROLL REVEAL ── */
if ('IntersectionObserver' in window) {
  var ro = new IntersectionObserver(function(entries) {
    entries.forEach(function(en) {
      if (en.isIntersecting) { en.target.classList.add('on'); ro.unobserve(en.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.rv,.rvl,.rvr').forEach(function(el) {
    if (!el.closest('#hero')) ro.observe(el);
  });
} else {
  document.querySelectorAll('.rv,.rvl,.rvr').forEach(function(el) { el.classList.add('on'); });
}

/* ── SKILL BARS ── */
var pvis = document.getElementById('pvis');
if (pvis && 'IntersectionObserver' in window) {
  new IntersectionObserver(function(entries) {
    entries.forEach(function(en) {
      if (en.isIntersecting) {
        en.target.querySelectorAll('.pbfill').forEach(function(b) { b.style.width = (b.dataset.w||0)+'%'; });
      }
    });
  }, { threshold: 0.2 }).observe(pvis);
}

/* ── COUNTERS ── */
function countUp(el, target) {
  var dur = 1800, st = null;
  function step(ts) {
    if (!st) st = ts;
    var p = Math.min((ts - st) / dur, 1);
    el.textContent = Math.floor((1 - Math.pow(1-p, 3)) * target);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
var statsEl = document.querySelector('.hstats');
if (statsEl && 'IntersectionObserver' in window) {
  var done = false;
  new IntersectionObserver(function(entries) {
    entries.forEach(function(en) {
      if (en.isIntersecting && !done) {
        done = true;
        document.querySelectorAll('.stnum').forEach(function(el) { countUp(el, parseInt(el.dataset.t)||0); });
      }
    });
  }, { threshold: 0.3 }).observe(statsEl);
}

/* ── 3D TILT (desktop only) ── */
if (!isTouch) {
  document.querySelectorAll('.sc,.pc,.rc').forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      var r = card.getBoundingClientRect();
      var x = ((e.clientY-r.top)/r.height-0.5)*-8;
      var y = ((e.clientX-r.left)/r.width-0.5)*8;
      card.style.transform = 'perspective(880px) rotateX('+x+'deg) rotateY('+y+'deg) translateY(-7px)';
    });
    card.addEventListener('mouseleave', function() { card.style.transform = ''; });
  });
}

/* ── CONTACT FORM ── */
var cf = document.getElementById('cf');
if (cf) {
  cf.addEventListener('submit', function(e) {
    e.preventDefault();
    var btn  = cf.querySelector('button[type="submit"]');
    var span = btn && btn.querySelector('span');
    if (span) span.textContent = 'Sending... ⏳';
    if (btn)  { btn.disabled = true; btn.style.opacity = '0.7'; }
    setTimeout(function() {
      cf.reset();
      if (span) span.textContent = 'Send Message 🚀';
      if (btn)  { btn.disabled = false; btn.style.opacity = '1'; }
      var fs = document.getElementById('fs');
      if (fs) { fs.classList.add('show'); setTimeout(function() { fs.classList.remove('show'); }, 5500); }
    }, 1600);
  });
}

/* ── HERO PARALLAX (desktop only) ── */
if (!isTouch) {
  var hbg = document.querySelector('.hbg');
  var hs  = document.querySelector('.hero');
  if (hs && hbg) {
    hs.addEventListener('mousemove', function(e) {
      var rx = (e.clientX/window.innerWidth-0.5)*28;
      var ry = (e.clientY/window.innerHeight-0.5)*26;
      hbg.style.background =
        'radial-gradient(ellipse 65% 68% at '+(50+rx*.4)+'% '+(42+ry*.4)+'%, rgba(255,61,0,.09) 0%, transparent 65%),' +
        'radial-gradient(ellipse 44% 52% at '+(14+rx*.24)+'% '+(82+ry*.24)+'%, rgba(0,207,255,.05) 0%, transparent 55%)';
    });
  }
}

console.log('%c🔥 Bibek Mondal', 'color:#ff3d00;font-size:20px;font-weight:900;font-family:monospace;');