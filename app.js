(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cfg = window.SYBORG || {};

/* ---------- settings ---------- */
$$('[data-ig]').forEach(a => { a.href = `https://www.instagram.com/${cfg.instagram}/`; a.lastChild.textContent = '@' + cfg.instagram; });
if (cfg.email) $$('.nav-mail,.mail').forEach(a => { a.href = 'mailto:' + cfg.email; a.lastChild.textContent = cfg.email; });

/* ---------- content that repeats ---------- */
const SERVICES = [
  ['Strategy', 'The map before the march.'],
  ['Research', 'We read everything so you don\u2019t have to.'],
  ['Scriptwriting', 'Hook first. Then earn the rest.'],
  ['Copywriting', 'Words that do the selling.'],
  ['Branding', 'Look like you charge more.'],
  ['Art Direction', 'Every frame on purpose.'],
  ['Reels', 'Three seconds to earn the next thirty.'],
  ['Long-Form', 'Ten minutes that feel like two.'],
  ['Motion Graphics', 'Your numbers, moving.'],
  ['3D Animation', 'Things no camera can film.'],
  ['AI Images', 'The photoshoot without the shoot.'],
  ['AI Film', 'The scene you could never afford.'],
  ['Sound Design', 'Half the edit is what you hear.'],
  ['Thumbnails', 'The cover gets judged. We plan for it.'],
  ['Carousels', 'Swipe. Swipe. Save.'],
  ['Paid Ads', 'Built to sell, not to win awards.'],
  ['Email', 'Opened on purpose.'],
  ['Websites', 'This one, for example.'],
  ['Landing Pages', 'One road. One exit.'],
  ['Apps', 'From napkin to home screen.'],
  ['Pitch Decks', 'Slides that get a second meeting.'],
  ['Dashboards', 'Every number on one screen.'],
  ['Automation', 'The boring work, gone.'],
  ['AI Agents', 'Staff that never sleeps.'],
];
const list = $('#serviceList');
if (list) list.innerHTML = SERVICES.map(([n, t]) => `<li><strong>${n}</strong><span>${t}</span></li>`).join('');
const rt = $('#rulesTicker'); if (rt) rt.innerHTML = '<span>HOUSE RULES</span>'.repeat(8);
$$('.ticker ul').forEach(u => { u.innerHTML += u.innerHTML; u.innerHTML += u.innerHTML; });

/* ---------- words that come into focus ---------- */
$$('[data-words]').forEach(el => {
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', words.join(' '));
  el.innerHTML = words.map(w => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
});
const wordGroups = calm ? [] : $$('[data-words]').map(el => ({ el, items: $$('.w', el) }));
const listItems = calm ? [] : $$('#serviceList li');
const focus = (n, t, min = .16, blur = 9) => {
  t = clamp(t); if (n._t === t) return; n._t = t;
  n.style.opacity = min + (1 - min) * t; n.style.filter = t > .99 ? 'none' : `blur(${(1 - t) * blur}px)`;
};

/* ---------- star field ---------- */
const warp = $('#warp'); let stars = null;
if (warp) {
  const c = $('canvas', warp), g = c.getContext('2d'); let W, H, dpr;
  const N = innerWidth < 900 ? 260 : 620;
  const pts = Array.from({ length: N }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random(), s: Math.random() }));
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; };
  size(); addEventListener('resize', size);
  stars = { speed: 0, target: 0, dim: 1, draw(dt) {
    this.speed += (this.target - this.speed) * (1 - Math.pow(.02, dt));
    const v = .012 + this.speed * .55, F = Math.max(W, H) * .5;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.lineCap = 'round';
    for (const p of pts) {
      p.z -= v * dt; if (p.z < .04) { p.z = 1; p.x = Math.random() * 2 - 1; p.y = Math.random() * 2 - 1; }
      const x = W / 2 + p.x / p.z * F * .55, y = H / 2 + p.y / p.z * F * .55;
      if (x < -200 || y < -200 || x > W + 200 || y > H + 200) { if (this.speed > .2) p.z = 1; else if (p.z < .5) p.z = 1; continue; }
      const a = clamp((1 - p.z) * 1.5 + .12) * this.dim, r = (.5 + p.s * p.s * 1.7) * (1.15 - p.z * .6);
      if (this.speed > .03) {
        const z2 = p.z + this.speed * .14 * (.4 + p.s), x2 = W / 2 + p.x / z2 * F * .55, y2 = H / 2 + p.y / z2 * F * .55;
        g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = r * 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
      } else { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    }
  } };
}
const cards = $$('.card').map((el, i) => ({ el, r: [-12, 9, -7, 8, -10, 7][i] }));
const before = $('.before'), after = $('.after'), frameImg = $('.frame img'), steps = $$('.steps li');
const ruleRows = matchMedia('(hover: none), (max-width: 900px)').matches ? $$('#rules li') : [];

/* ---------- scroll ---------- */
let warpOn = false, vh = innerHeight; addEventListener('resize', () => { vh = innerHeight; onScroll(); });
function onScroll() {
  for (const { el, items } of wordGroups) {
    const r = el.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 1.3) continue;
    const p = (vh * .92 - r.top) / (vh * .42) * (items.length + 5);
    items.forEach((w, i) => focus(w, (p - i) / 5));
  }
  for (const li of listItems) { const r = li.getBoundingClientRect(); if (r.top < vh * 1.2 && r.bottom > -200) focus(li, Math.min((vh * .97 - r.top) / (vh * .26), innerWidth > 900 ? r.bottom / (vh * .12) : 1), .06, 12); }
  let best = null, bd = 1e9;
  for (const li of steps) { const r = li.getBoundingClientRect(), d = Math.abs(r.top + r.height * .3 - vh * .5); if (d < bd) { bd = d; best = li; } }
  steps.forEach(li => li.classList.toggle('on', li === best && bd < vh * .34));
  for (const li of ruleRows) { const r = li.getBoundingClientRect(), y = vh * .5; li.classList.toggle('lit', r.top <= y && r.bottom > y); }
  if (frameImg && !calm) { const r = frameImg.parentElement.getBoundingClientRect(); frameImg.style.transform = `translateY(${-clamp((vh - r.top) / (vh + r.height)) * 7}%)`; }
  if (warp) {
    const r = warp.getBoundingClientRect(), p = clamp(-r.top / (r.height - vh)); warpOn = r.top < vh && r.bottom > 0;
    // two chapters: before (stars drift), a dim pause, then after (stars streak)
    const flip = clamp((p - .575) / .025);
    before.style.opacity = 1 - flip; after.style.opacity = flip;
    stars.target = clamp((p - .56) / .08); stars.dim = 1 - .55 * clamp((p - .46) / .05) * (1 - clamp((p - .56) / .03));
    if (!calm) for (const { el, r: rot } of cards) { const b = el.getBoundingClientRect(); if (b.top > vh * 1.4 || b.bottom < -300) continue; el.style.transform = `rotate(${rot * clamp((b.top + b.height / 2 - vh * .45) / (vh * .55), -.35, 1)}deg)`; }
  }
}
let queued = false; addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; onScroll(); }); } }, { passive: true });

/* ---------- pointer ---------- */
const ptr = { x: 0, y: 0 }, soft = { x: 0, y: 0 };
addEventListener('pointermove', e => {
  ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / vh * 2 - 1;
  for (const el of $$('.line')) { const r = el.getBoundingClientRect(); if (r.bottom > 0) { el.style.setProperty('--gx', e.clientX - r.left + 'px'); el.style.setProperty('--gy', e.clientY - r.top + 'px'); } }
  if (warpOn) for (const el of $$('.before span')) { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px'); }
}, { passive: true });

/* ---------- the robot: a still picture given depth, swing and light ---------- */
const robot = $('#robot'); let drawRobot = null, robotOn = true;
if (robot && !calm) (() => {
  const cv = $('canvas', robot), gl = cv.getContext('webgl', { alpha: false, antialias: false }); if (!gl) return;
  const vs = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;varying vec2 v;uniform sampler2D t;uniform float T;uniform vec2 M;
  const vec2 C=vec2(.487,.402),R=vec2(.262,.215);
  float red(vec2 u){vec3 c=texture2D(t,u).rgb;return max(0.,c.r-max(c.g,c.b)*1.15);}
  void main(){
    vec2 u=v;
    float hang=smoothstep(0.,.35,u.y);
    float a=(sin(T*.62)*.016+sin(T*.37+1.)*.008-M.x*.012)*hang;
    vec2 q=(u-vec2(.5,-.25))*vec2(1.,1.5);float s=sin(a),c=cos(a);q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);u=q/vec2(1.,1.5)+vec2(.5,-.25);
    u.y-=sin(T*.8)*.0025*hang;
    float low=smoothstep(.72,1.,u.y);u.x+=(sin(T*1.15+u.y*9.)*.016+sin(T*.7+u.x*20.)*.006)*low;
    vec2 e=(u-C)/R;float r2=dot(e,e),d=1.-smoothstep(0.,1.15,r2);
    vec2 turn=vec2(M.x*.85+sin(T*.45)*.35,M.y*.6+sin(T*.33)*.2);
    vec2 w=u-turn*vec2(.034,.016)*d;
    float eye=smoothstep(.022,.008,abs(w.y-.418))*step(w.x,.56)*step(.24,w.x);
    vec2 we=w-vec2(M.x*.016,M.y*.003)*eye;
    vec3 col=texture2D(t,w).rgb;
    float base=red(w),mv=red(we);
    col.r=max(col.r-base*eye,0.)+mv*eye;
    float pulse=.85+.35*sin(T*1.7)+.12*sin(T*7.3);
    float blink=1.-smoothstep(.985,.995,sin(T*.55+.6))*.95;
    col.r+=mv*pulse*.75*blink;col*=mix(1.,blink,eye*step(.05,mv));
    float g=0.;if(abs(w.y-.418)<.045)for(int i=0;i<12;i++){float k=float(i)*.5236;vec2 o=vec2(cos(k)*.05,sin(k)*.014);g+=red(w+o)+red(w+o*.45);}
    col+=vec3(.85,.16,.12)*g*.045*pulse*blink;
    if(r2<1.){vec3 n=normalize(vec3(e,sqrt(1.-r2)));vec3 l=normalize(vec3(M.x*.75+sin(T*.4)*.3,-.55+M.y*.45,.72));
      float sp=pow(max(dot(n,l),0.),34.);float lum=dot(texture2D(t,w).rgb,vec3(.333));
      col+=vec3(.93,.95,1.)*sp*(.075+lum*.9)*smoothstep(1.,.7,r2);}
    gl_FragColor=vec4(col,1.);}`;
  const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uT = gl.getUniformLocation(pr, 'T'), uM = gl.getUniformLocation(pr, 'M'), img = $('img', robot);
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = robot.clientWidth * d; cv.height = robot.clientHeight * d; gl.viewport(0, 0, cv.width, cv.height); };
  const go = () => {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    for (const [k, x] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
    fit(); addEventListener('resize', fit);
    drawRobot = t => { gl.uniform1f(uT, t); gl.uniform2f(uM, soft.x, soft.y); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    drawRobot(0); robot.classList.add('live');
  };
  img.decode().then(go).catch(e => console.warn('robot stays still:', e));
  new IntersectionObserver(([e]) => { robotOn = e.isIntersecting; }).observe(robot);
})();

/* ---------- one loop ---------- */
let last = 0;
function loop(ms) {
  const dt = Math.min(.05, (ms - last) / 1000 || 0); last = ms;
  const k = 1 - Math.pow(.03, dt); soft.x += (ptr.x - soft.x) * k; soft.y += (ptr.y - soft.y) * k;
  if (drawRobot && robotOn) drawRobot(ms / 1000);
  if (warpOn) stars.draw(calm ? 0 : dt);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop); onScroll();

/* ---------- the four phases ---------- */
const tabs = $$('#tabs [role=tab]');
if (tabs.length) {
  const P = [
    ['01. Upload', 'You talk, we listen, the machine takes notes. We leave with one goal, one audience and one deadline. Think of it as the scene in the heist film where everyone leans over the map.'],
    ['02. Assembly', 'We go quiet and build. The machine makes a hundred versions, the human kills ninety-nine. If you hear typing at 2 AM, that is the machine. If you hear swearing, that is us.'],
    ['03. Reveal', 'The cloth comes off. You see the finished thing, not a sketch and not a mood board. Tell us what you love, what you hate and what your mother would say.'],
    ['04. Tuning', 'We tighten the last screws. A word here, a frame there, a shade of red nobody else will notice. Then it goes live and we start on the next one.'],
  ];
  const T = $('#phaseTitle'), X = $('#phaseText'), imgs = $$('#phaseImg img'), panel = $('.console-main'); let cur = 0, auto = !calm, seen = false;
  const show = i => {
    cur = i; tabs.forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; }); imgs.forEach((m, j) => m.classList.toggle('on', j === i));
    T.textContent = P[i][0]; X.textContent = P[i][1]; for (const n of [T, X]) { n.classList.remove('swap'); void n.offsetWidth; n.classList.add('swap'); }
  };
  tabs.forEach((b, i) => {
    b.onclick = () => { auto = false; show(i); };
    b.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); auto = false; const n = (i + d + 4) % 4; show(n); tabs[n].focus(); } };
  });
  panel.setAttribute('aria-live', 'off');
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: .3 }).observe(panel);
  setInterval(() => { if (auto && seen) show((cur + 1) % 4); }, 6000);
}

/* ---------- contact form ---------- */
const form = $('#form');
if (form) form.addEventListener('submit', async e => {
  e.preventDefault(); const f = Object.fromEntries(new FormData(form)), out = $('#sent');
  if (cfg.formEndpoint) {
    out.textContent = 'Sending...';
    try { const r = await fetch(cfg.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) }); if (!r.ok) throw r.status; out.textContent = 'Signal received. We will write back to ' + f.email + '.'; form.reset(); return; }
    catch { out.textContent = 'That did not go through. Message us on Instagram instead: @' + cfg.instagram; return; }
  }
  const subject = `New project from ${f.first} ${f.last}`, body = `${f.need}\n\n${f.first} ${f.last}\n${f.email}`;
  location.href = `mailto:${cfg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  out.textContent = 'Your mail app should be open with the message filled in. Press send there and it reaches us.';
});
})();
