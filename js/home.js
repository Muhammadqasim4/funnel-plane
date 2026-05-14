document.addEventListener('DOMContentLoaded', () => {

    // ── 1. Scroll Reveal ──────────────────────────────────────────────────────
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

    // ── 5. Smooth anchor scroll ───────────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
    });

});


// ── Scroll reveal (outside DOMContentLoaded for '.reveal' elements) ──────────
document.querySelectorAll('.reveal, .reveal-right').forEach(el =>
    new IntersectionObserver((entries, obs) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.08 }).observe(el)
);

// ── Metric bars — fire once glass card is visible ─────────────────────────────
const glassCard = document.querySelector('.anim-float');
if (glassCard) {
    new IntersectionObserver((entries, obs) => {
        if (!entries[0].isIntersecting) return;
        [['bar1','93%',300],['bar2','36%',700],['bar3','98%',1100]].forEach(([id,w,d]) =>
            setTimeout(() => { const el = document.getElementById(id); if (el) el.style.width = w; }, d)
        );
        obs.disconnect();
    }, { threshold: 0.3 }).observe(glassCard);
}

// ── Card cursor glow ──────────────────────────────────────────────────────────
document.querySelectorAll('.edge-card').forEach(c => {
    c.addEventListener('mousemove', e => {
        const r = c.getBoundingClientRect();
        c.style.background = `rgba(255,255,255,.04) radial-gradient(circle at ${((e.clientX-r.left)/r.width*100).toFixed(1)}% ${((e.clientY-r.top)/r.height*100).toFixed(1)}%,rgba(71,142,206,.10),transparent 55%)`;
    });
    c.addEventListener('mouseleave', () => c.style.background = '');
});

// ── Animated Counters ─────────────────────────────────────────────────────────
const co = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el     = e.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '+';
        const dur    = 2000;
        const start  = performance.now();
        (function tick(now) {
            const p    = Math.min((now - start) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(ease * target) + suffix;
            if (p < 1) requestAnimationFrame(tick);
        })(start);
        co.unobserve(el);
    });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(el => co.observe(el));

// ── Progress Bars ─────────────────────────────────────────────────────────────
const po = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.querySelectorAll('.progress-fill').forEach(b => b.classList.add('active'));
            po.unobserve(e.target);
        }
    });
}, { threshold: 0.2 });
document.querySelectorAll('.metric-card').forEach(c => po.observe(c));

// ── Hero Orbital scene ────────────────────────────────────────────────────────

const ow=document.getElementById('ow');

/* Orbit dots */
const defs=[
  {c:'od ol',r:.47,s:.56,p:0,pulse:true},
  {c:'od ol',r:.47,s:.56,p:Math.PI,pulse:true},
  {c:'od om',r:.36,s:.93,p:1.1},
  {c:'od om',r:.36,s:.93,p:1.1+Math.PI},
  {c:'od os',r:.24,s:1.5,p:2.4},
];
const all=[];
defs.forEach(d=>{
  const e=document.createElement('div');
  e.className=d.c;
  Object.assign(e.dataset,{r:d.r,s:d.s,p:d.p});
  ow.appendChild(e);all.push(e);
  if(d.pulse){
    const pr=document.createElement('div');
    pr.className='pr';pr.style.cssText='width:16px;height:16px;';
    Object.assign(pr.dataset,{r:d.r,s:d.s,p:d.p});
    ow.appendChild(pr);all.push(pr);
  }
});
(function raf(ts){
  const W=ow.offsetWidth,H=ow.offsetHeight;
  all.forEach(e=>{
    const a=ts*.001*+e.dataset.s + +e.dataset.p;
    e.style.left=(W/2+Math.cos(a)*W*+e.dataset.r)+'px';
    e.style.top =(H/2+Math.sin(a)*H*+e.dataset.r)+'px';
  });
  requestAnimationFrame(raf);
})();

/* Progress arc */
setTimeout(()=>{ document.getElementById('arc').style.strokeDashoffset='58'; },800);

/* Badges stagger */
['b1','b2','b3','b4'].forEach((id,i)=>setTimeout(()=>{
  const e=document.getElementById(id);
  e.style.opacity='1';e.classList.add('in');
},750+i*160));

/* Counters */
function count(el,end,pre,suf,dec,dur=1300){
  const s=performance.now();
  (function f(ts){
    const p=Math.min((ts-s)/dur,1),v=1-Math.pow(1-p,3);
    el.textContent=pre+(dec?(v*end).toFixed(dec):Math.floor(v*end))+suf;
    p<1&&requestAnimationFrame(f);
  })(s);
}
setTimeout(()=>{
  count(document.getElementById('s1'),9.2,'','×',1);
  count(document.getElementById('s2'),500,'','+',0);
  count(document.getElementById('s3'),30,'$','M+',0);
},800);

/* Mouse parallax — subtle depth */
let tx=0,ty=0,cx=0,cy=0;
window.addEventListener('mousemove',e=>{
  tx=(e.clientX/window.innerWidth-.5)*12;
  ty=(e.clientY/window.innerHeight-.5)*8;
});
(function p(){
  cx+=(tx-cx)*.07;cy+=(ty-cy)*.07;
  ow.style.transform=`translate(${cx}px,${cy}px)`;
  requestAnimationFrame(p);
})();
// ── Services Carousel (Glide) ────────────────────────────────────────────────
// ── Services carousel (Glide.js) ─────────────────────────────────────────────
(function() {
  if (typeof Glide === 'undefined') return;

  const TOTAL = 11;

  function perView() {
    const w = window.innerWidth;
    if (w >= 2560) return 4.2;
    if (w >= 1800) return 3.8;
    if (w >= 1400) return 3.3;
    if (w >= 1200) return 2.8;
    if (w >= 1024) return 2.3;
    if (w >=  768) return 1.9;
    if (w >=  560) return 1.55;
    if (w >=  420) return 1.18;
    return 1.04;
  }

  const glide = new Glide('#svsGlide', {
    type: 'carousel',
    perView: perView(),
    gap: 20,
    autoplay: 3400,
    hoverpause: true,
    animationDuration: 700,
    animationTimingFunc: 'cubic-bezier(.25,.87,.4,1)',
  });

  // Build bullets
  const bulletsRow = document.getElementById('bulletsRow');
  const bullets = [];
  for (let i = 0; i < TOTAL; i++) {
    const b = document.createElement('button');
    b.className = 'blt' + (i === 0 ? ' active' : '');
    b.setAttribute('aria-label', String(i + 1));
    b.addEventListener('click', () => glide.go('=' + i));
    bulletsRow.appendChild(b);
    bullets.push(b);
  }

  function updateUI(idx) {
    const n = ((idx % TOTAL) + TOTAL) % TOTAL;
    // progress
    document.getElementById('curSlide').textContent = String(n + 1).padStart(2, '0');
    document.getElementById('progressFill').style.width = ((n + 1) / TOTAL * 100) + '%';
    // bullets
    bullets.forEach((b, i) => {
      b.classList.toggle('active', i === n);
    });
  }

  glide.on('run', () => updateUI(glide.index));
  glide.on('mount.after', () => updateUI(glide.index));

  document.getElementById('arrLeft').addEventListener('click', () => glide.go('<'));
  document.getElementById('arrRight').addEventListener('click', () => glide.go('>'));

  glide.mount();

  const hint = document.getElementById('hintTxt');
  glide.on('swipe.start', () => { hint.style.opacity = '0.4'; });
  glide.on('autoplay.stop', () => { hint.textContent = '⏸ Paused — hover off to resume'; });
  glide.on('autoplay.play', () => { hint.textContent = '↔ Drag or swipe to explore all services'; });

  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => glide.update({ perView: perView() }), 150);
  });
})();