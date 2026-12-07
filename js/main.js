const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Shared header & footer
const page = document.body.dataset.page;
const links = [['index.html','Home','home'],['about.html','About','about'],['services.html','Services','services'],['portfolio.html','Portfolio','portfolio'],['contact.html','Contact','contact']];
document.getElementById('header').outerHTML = `
<header class="header" id="site-header">
  <nav class="nav container" aria-label="Main">
    <a href="index.html" class="brand"><img src="assets/logo.png" alt="" width="44" height="44"><span>DONVIK TECH<small>(OPC) PRIVATE LIMITED</small></span></a>
    <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links"><span></span><span></span><span></span></button>
    <ul class="nav-links" id="nav-links">
      ${links.map(([h,t,k])=>`<li><a href="${h}"${k===page?' class="active" aria-current="page"':''}>${t}</a></li>`).join('')}
      <li><a href="contact.html" class="btn btn-primary">Start a project</a></li>
    </ul>
  </nav>
</header>`;
document.getElementById('footer').outerHTML = `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div><a href="index.html" class="brand"><img src="assets/logo.png" alt="" width="44" height="44"><span>DONVIK TECH<small>(OPC) PRIVATE LIMITED</small></span></a>
        <p style="margin-top:1.1rem;font-size:.95rem">We design, build and scale software — web, mobile, cloud and AI — for businesses that want technology to move the needle.</p></div>
      <div><h2 class="footer-title">Company</h2><ul><li><a href="about.html">About us</a></li><li><a href="portfolio.html">Portfolio</a></li><li><a href="contact.html">Careers</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h2 class="footer-title">Services</h2><ul><li><a href="services.html#web">Web development</a></li><li><a href="services.html#mobile">Mobile apps</a></li><li><a href="services.html#cloud">Cloud &amp; DevOps</a></li><li><a href="services.html#ai">AI &amp; automation</a></li></ul></div>
      <div><h2 class="footer-title">Get in touch</h2><ul><li><a href="mailto:info@donviktech.com">info@donviktech.com</a></li><li><a href="tel:+910000000000">+91 00000 00000</a></li><li><a href="contact.html">Hyderabad, India</a></li></ul></div>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} Donvik Tech (OPC) Private Limited. All rights reserved.</span><nav class="legal-links" aria-label="Legal"><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a></nav></div>
  </div>
</footer>`;

// Header scroll + mobile menu
const header = document.getElementById('site-header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 20);
onScroll(); addEventListener('scroll', onScroll, {passive:true});
const btn = header.querySelector('.menu-btn'), nav = header.querySelector('.nav-links');
btn.addEventListener('click', () => {
  const open = btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', open); nav.classList.toggle('open', open);
  btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) btn.click(); });

// Scroll reveal with stagger
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
}), {threshold:.12, rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el => {
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
  el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 5) * 80}ms`;
  io.observe(el);
});

// Counters
const cio = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '';
  cio.unobserve(el);
  if (reduce) { el.textContent = end + suf; return; }
  const t0 = performance.now(), dur = 1600;
  const tick = t => { const p = Math.min((t - t0) / dur, 1); el.textContent = Math.round(end * (1 - Math.pow(2, -10 * p))) + suf; if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), {threshold:.6});
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

// Card spotlight follows cursor
document.querySelectorAll('.service').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
}));

// Starfield (hero / page hero)
const canvas = document.getElementById('stars');
if (canvas) {
  const ctx = canvas.getContext('2d'); let stars = [], w, h, dpr = Math.min(devicePixelRatio, 2);
  const size = () => {
    w = canvas.offsetWidth; h = canvas.offsetHeight; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    stars = Array.from({length: Math.round(w * h / 5000)}, () => ({x:Math.random()*w, y:Math.random()*h, r:Math.random()*1.4+.2, v:Math.random()*.25+.05, a:Math.random()}));
  };
  const draw = () => {
    ctx.clearRect(0,0,w,h);
    const g = ctx.createRadialGradient(w*.72,h*.35,0,w*.72,h*.35,w*.6);
    g.addColorStop(0,'rgba(31,107,255,.22)'); g.addColorStop(1,'rgba(5,10,26,0)');
    ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
    for (const s of stars) {
      s.a += .02; s.y -= s.v; if (s.y < 0) { s.y = h; s.x = Math.random()*w; }
      ctx.globalAlpha = .45 + Math.sin(s.a) * .4;
      ctx.fillStyle = s.r > 1.2 ? '#4cc4ff' : '#d6deea';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (running) raf = requestAnimationFrame(draw);
  };
  let running = false, raf = 0, visible = true;
  const update = () => {
    const should = !reduce && visible && !document.hidden;
    if (should && !running) { running = true; raf = requestAnimationFrame(draw); }
    else if (!should && running) { running = false; cancelAnimationFrame(raf); }
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  size(); draw(); update();
  addEventListener('resize', () => { size(); if (!running) draw(); });
}

// Portfolio filter
document.querySelectorAll('.filter').forEach(f => f.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(x => { x.classList.remove('active'); x.setAttribute('aria-pressed','false'); });
  f.classList.add('active'); f.setAttribute('aria-pressed','true');
  const cat = f.dataset.filter;
  document.querySelectorAll('.work').forEach(w => w.classList.toggle('hide', cat !== 'all' && w.dataset.cat !== cat));
}));

// Contact form validation (static — no backend)
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault(); let ok = true;
  form.querySelectorAll('[required]').forEach(i => {
    const f = i.closest('.field'), err = f.querySelector('.err');
    let msg = !i.value.trim() ? 'This field is required.' : (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value) ? 'Enter a valid email.' : '');
    f.classList.toggle('invalid', !!msg); err.textContent = msg; if (msg) ok = false;
  });
  const status = form.querySelector('.form-status'), sb = form.querySelector('button[type=submit]');
  if (!ok) { status.textContent = ''; form.querySelector('.invalid input, .invalid textarea')?.focus(); return; }
  sb.disabled = true; sb.textContent = 'Sending…';
  setTimeout(() => { status.textContent = 'Thanks! Our team will get back to you within one business day.'; form.reset(); sb.disabled = false; sb.textContent = 'Send message'; }, 900);
});
