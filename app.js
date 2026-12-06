(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const DPR = PX.dpr();
  const T0 = performance.now();
  const clock = () => (performance.now() - T0) / 1000;
  const lerp = (a, b, k) => a + (b - a) * k;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const MONTHS = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

  const ST = { ready: 'Готово', work: 'В работе', review: 'Проверь', queue: 'В очереди' };
  const KIND = { game: ['Игра', 'game'], model: ['Модель', 'cube'] };
  const COLS = [['new', 'Новые'], ['work', 'В работе'], ['review', 'Проверь'], ['done', 'Готово']];
  const TYPE_ICO = { game: 'game', model: 'cube', fix: 'wrench', ask: 'ask' };

  const PROJECTS = [
    { id: 'obby', name: 'Утиный обби', kind: 'game', cover: 'obby', st: 'ready', ver: 'v1.2', upd: '2 ч назад', p: 100, stats: [['eye', '12,4K визитов'], ['heart', '94%']], vers: [['v1.2', 'Рекорды и 3 этапа', '2 ч'], ['v1.1', 'Чекпоинты', '6 дн'], ['v1.0', 'Релиз', '2 нед']] },
    { id: 'pets', name: 'Пруд питомцев', kind: 'game', cover: 'pets', st: 'work', ver: 'v0.7', upd: 'сегодня', p: 68, vers: [['v0.7', 'Питомцы летают', 'сегодня'], ['v0.6', 'Магазин яиц', '4 дн']] },
    { id: 'camp', name: 'Ночной лагерь', kind: 'game', cover: 'horror', st: 'review', ver: 'v0.9', upd: 'вчера', p: 90, vers: [['v0.9', 'Сцена побега', 'вчера'], ['v0.8', 'Лес и звуки', '5 дн']] },
    { id: 'race', name: 'Гонки на ваннах', kind: 'game', cover: 'race', st: 'ready', ver: 'v2.0', upd: '5 дней назад', p: 100, stats: [['eye', '8,1K визитов'], ['heart', '91%']], vers: [['v2.0', 'Трамплины', '5 дн'], ['v1.4', 'Новая трасса', '3 нед']] },
    { id: 'knight', name: 'Утёнок-рыцарь', kind: 'model', cover: 'knight', st: 'ready', ver: 'FBX + 6 анимаций', upd: 'вчера', p: 100, stats: [['cube', '1,8K трис'], ['play', '6 анимаций']], vers: [['FBX', 'Риг и 6 анимаций', 'вчера'], ['OBJ', 'Модель без рига', '4 дн']] },
    { id: 'bakery', name: 'Лавка пекаря', kind: 'model', cover: 'bakery', st: 'work', ver: 'пак 7 из 12', upd: '2 дня назад', p: 58, vers: [['7/12', 'Хлеб и круассаны', '2 дн']] },
    { id: 'island', name: 'Остров сокровищ', kind: 'game', cover: 'island', st: 'queue', ver: 'идея', upd: 'старт 15 дек', p: 0, vers: [] }
  ];
  let TASKS = [
    { id: 1, t: 'Сундук с наградой за вход', p: 'pets', st: 'new', type: 'game', due: 'до 12 дек', c: 0 },
    { id: 2, t: 'Ночной режим в лобби', p: 'obby', st: 'new', type: 'fix', due: 'без срока', c: 1 },
    { id: 3, t: 'Анимация полёта утёнка', p: 'pets', st: 'work', type: 'model', due: 'до 9 дек', c: 4 },
    { id: 4, t: 'Пак выпечки: ещё 5 моделей', p: 'bakery', st: 'work', type: 'model', due: 'до 14 дек', c: 2 },
    { id: 5, t: 'Звуки шагов в лесу', p: 'camp', st: 'work', type: 'fix', due: 'завтра', c: 1, urg: true },
    { id: 6, t: 'Финальная сцена побега', p: 'camp', st: 'review', type: 'game', due: 'сегодня', c: 6 },
    { id: 7, t: 'Новые трамплины на трассе', p: 'race', st: 'review', type: 'game', due: 'вчера', c: 2 },
    { id: 8, t: 'Таблица рекордов', p: 'obby', st: 'done', type: 'game', due: '3 дек', c: 3 },
    { id: 9, t: 'Риг и 6 анимаций', p: 'knight', st: 'done', type: 'model', due: '4 дек', c: 5 },
    { id: 10, t: 'Меню магазина', p: 'pets', st: 'done', type: 'game', due: '1 дек', c: 2 }
  ];
  const FEED = [
    { ic: 'play', tone: 'green', p: 'obby', title: 'Вышла версия 1.2', sub: 'Рекорды и 3 новых этапа', time: '2 ч назад', act: 'play', thumbs: true },
    { ic: 'eye', tone: 'sky', p: 'camp', title: 'Ждёт твоей проверки', sub: 'Финальная сцена побега', time: 'вчера, 21:40', act: 'review' },
    { ic: 'cube', tone: 'yellow', p: 'knight', title: 'Готов риг и 6 анимаций', sub: 'FBX можно скачать', time: 'вчера, 18:05', act: 'open', thumbs: true },
    { ic: 'flag', tone: 'yellow', p: 'pets', title: 'Готовность 68%', sub: 'Питомцы научились летать', time: '2 дня назад' },
    { ic: 'check', tone: 'rose', p: 'bakery', title: 'Задача принята', sub: 'Пак выпечки: ещё 5 моделей', time: '3 дня назад' },
    { ic: 'play', tone: 'green', p: 'race', title: 'Игра опубликована', sub: 'Трамплины и новая трасса', time: '5 дней назад', act: 'play', thumbs: true }
  ];
  const byId = (id) => PROJECTS.find(p => p.id === id);

  function hydrate(root = document) {
    $$('[data-ico]', root).forEach(e => { e.style.setProperty('--ico', `url(${PX.iconURL(e.dataset.ico)})`); e.removeAttribute('data-ico'); });
  }
  const ico = (n) => PX.icon(n);

  const drawers = [];
  const vis = new WeakMap();
  const io = new IntersectionObserver(es => { for (const e of es) vis.set(e.target, e.isIntersecting); }, { rootMargin: '160px' });
  function addDrawer(target, fn, fps = 0, always = false) {
    const d = { target, fn, fps, last: -1, always };
    drawers.push(d);
    fn(clock());
    if (!always) io.observe(target);
    return d;
  }
  function tick() {
    const t = clock();
    for (let i = drawers.length - 1; i >= 0; i--) {
      const d = drawers[i];
      if (!d.always && !d.target.isConnected) { io.unobserve(d.target); drawers.splice(i, 1); continue; }
      if (!d.always && !vis.get(d.target)) continue;
      if (d.fps) { const k = Math.floor(t * d.fps); if (k === d.last) continue; d.last = k; }
      d.fn(t);
    }
    requestAnimationFrame(tick);
  }

  function hop(node) { node.classList.remove('hop'); void node.offsetWidth; node.classList.add('hop'); }

  function burst(x, y, n = 10, spread = 1) {
    const cols = ['#ffd23a', '#fff2c2', '#ffb21e', '#ffffff', '#ffe27a'];
    for (let i = 0; i < n; i++) {
      const b = el('i', 'burst');
      const s = 5 + Math.round(Math.random() * 5);
      b.style.cssText = `left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;background:${cols[i % cols.length]}`;
      document.body.appendChild(b);
      const a = Math.random() * Math.PI * 2;
      const r = (34 + Math.random() * 46) * spread;
      const dx = Math.cos(a) * r, dy = Math.sin(a) * r * 0.8 - 30 * spread;
      b.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${dx * 0.8}px,${dy}px) scale(1)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx}px,${dy + 70}px) scale(.3)`, opacity: 0 }
      ], { duration: 650 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => b.remove();
    }
  }

  function smoothScroll(y, dur) {
    const y0 = scrollY;
    const y1 = clamp(y, 0, document.documentElement.scrollHeight - innerHeight);
    const dist = Math.abs(y1 - y0);
    if (dist < 4) return Promise.resolve();
    dur = dur || clamp(dist * 0.55, 420, 950);
    return new Promise(res => {
      const s = performance.now();
      const f = (n) => {
        const k = clamp((n - s) / dur, 0, 1);
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        window.scrollTo(0, y0 + (y1 - y0) * e);
        if (k < 1) requestAnimationFrame(f); else res();
      };
      requestAnimationFrame(f);
    });
  }

  function toast(msg, icon = 'duck', opts = {}) {
    const box = $('#toasts');
    const t = el('div', 'toast px');
    const ic = el('span', 't-ic');
    ic.appendChild(ico(icon));
    const body = el('div', 't-b');
    body.appendChild(el('div', 't-m', msg));
    if (opts.bar) { const bar = el('div', 't-bar'); bar.appendChild(el('i')); body.appendChild(bar); }
    t.append(ic, body);
    box.appendChild(t);
    const kill = () => { t.classList.add('out'); setTimeout(() => t.remove(), 360); };
    setTimeout(kill, opts.time || 3400);
    t.addEventListener('click', kill);
    while (box.children.length > 3) box.firstElementChild.remove();
  }

  const thumbCache = new Map();
  function thumb(kind, canvas, w = 48, h = 28) {
    let src = thumbCache.get(kind);
    if (!src) { const c = World.cover(kind); c.draw(2.2); src = c.cv; thumbCache.set(kind, src); }
    canvas.width = w; canvas.height = h;
    const x = canvas.getContext('2d');
    x.imageSmoothingEnabled = true;
    x.imageSmoothingQuality = 'high';
    x.drawImage(src, 0, 0, w, h);
    return canvas;
  }

  function buildWord(text, font, ucss, opts = {}) {
    const L = PX.layout(text, font, 1);
    const U = Math.max(2, Math.round(ucss * DPR));
    const G = new PX.Glyphs(L.items, font.h, U, opts);
    const cv = document.createElement('canvas');
    const P = G.prep(L.items, cv);
    cv.style.width = cv.width / DPR + 'px';
    cv.style.height = cv.height / DPR + 'px';
    return { L, G, P, cv, u: U / DPR };
  }

  let logo = null;
  const FLOWERS = [
    { x: 0.5, y: 5, n: 'flowerS', pal: 'ghost', back: true },
    { x: 9.5, y: -3, n: 'bud', pal: 'ghost', back: true },
    { x: 34.5, y: -2.5, n: 'flowerS', pal: 'ghost', back: true },
    { x: 21, y: 12.5, n: 'bud', pal: 'ghost', back: true },
    { x: 50.5, y: 10.5, n: 'flower', pal: 'ghost', back: true },
    { x: 66.5, y: 12, n: 'flowerS', pal: 'ghost', back: true },
    { x: 82.5, y: 2.5, n: 'flowerS', pal: 'ghost', back: true },
    { x: -4.5, y: 8.5, n: 'flower', pal: 'gold', k: 1 },
    { x: 3.5, y: 12, n: 'flowerS', pal: 'daisy', k: 1 },
    { x: 16.5, y: -5.5, n: 'flowerS', pal: 'lemon', k: 1 },
    { x: 32.5, y: 9.5, n: 'flower', pal: 'daisy', k: 1 },
    { x: 27, y: 13, n: 'bud', pal: 'gold', k: 1 },
    { x: 56, y: 13.5, n: 'bud', pal: 'lemon', k: 1 },
    { x: 78.5, y: 8, n: 'flower', pal: 'gold', k: 1.15 },
    { x: 81, y: -4, n: 'flowerS', pal: 'daisy', k: 1 }
  ];

  function buildLogo() {
    const host = $('#logo');
    host.innerHTML = '';
    const L = PX.layout('THE DUCK', PX.LOGO, 1);
    const avail = Math.min(innerWidth - 24, 1000);
    const U = Math.max(3, Math.floor(avail / (L.W + 7) * DPR));
    const u = U / DPR;
    const pad = 1.5, sh = 1.3;
    const G = new PX.Glyphs(L.items, 14, U, { pad, shadow: sh, specks: 0.08, seed: 5, speed: 1.1 });
    host.style.width = (L.W + pad * 2) * u + 'px';
    host.style.height = (14 + pad * 2 + sh) * u + 'px';
    const letters = L.items.map((it, i) => {
      const s = el('span', 'lt');
      s.style.left = it.x * u + 'px';
      s.style.setProperty('--i', i);
      const a = el('span', 'lt-in');
      const b = el('span', 'lt-hop');
      const cv = document.createElement('canvas');
      const P = G.prep([it], cv);
      cv.style.width = cv.width / DPR + 'px';
      cv.style.height = cv.height / DPR + 'px';
      b.appendChild(cv); a.appendChild(b); s.appendChild(a); host.appendChild(s);
      s.addEventListener('pointerenter', () => hop(b));
      a.addEventListener('animationend', () => {
        const r = s.getBoundingClientRect(), hr = host.getBoundingClientRect();
        for (let k = 0; k < 4; k++) {
          const d = el('i', 'dust');
          d.style.left = (r.left - hr.left + r.width * (0.2 + Math.random() * 0.6)) + 'px';
          d.style.top = (r.bottom - hr.top - u * 2) + 'px';
          host.appendChild(d);
          const dir = Math.random() < 0.5 ? -1 : 1;
          d.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dir * (20 + Math.random() * 30)}px,${-10 - Math.random() * 20}px) scale(.2)`, opacity: 0 }], { duration: 600, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => d.remove();
        }
      }, { once: true });
      return { it, b, P };
    });
    FLOWERS.forEach((f, i) => {
      const w = el('span', 'fl' + (f.back ? ' back' : ''));
      const k = f.k || 1;
      const img = PX.sprite(f.n, f.pal, PX.SPRITES[f.n][0].length * u * k);
      w.style.left = (f.x + pad) * u + 'px';
      w.style.top = (f.y + pad) * u + 'px';
      const a = el('span', 'fl-in');
      a.style.setProperty('--d', (1.0 + i * 0.06) + 's');
      const b = el('span', 'fl-bob');
      b.style.setProperty('--bd', (3.2 + (i % 4) * 0.7) + 's');
      b.style.setProperty('--bdl', (-i * 0.6) + 's');
      b.appendChild(img); a.appendChild(b); w.appendChild(a); host.appendChild(w);
    });
    const dk = el('span', 'dk');
    const dkIn = el('span', 'dk-in');
    const dkHop = el('span', 'dk-hop');
    const duckImg = PX.sprite('duckling', 'gold', 10 * u * 0.72);
    const duckSrc = { n: duckImg.src, b: PX.spriteURL('ducklingB', 'gold', { outline: true }), q: PX.spriteURL('ducklingQ', 'gold', { outline: true }) };
    dkHop.appendChild(duckImg); dkIn.appendChild(dkHop); dk.appendChild(dkIn);
    host.appendChild(dk);
    const dH = parseFloat(duckImg.style.height);
    dk.style.left = (40.5 + pad) * u + 'px';
    dk.style.top = (pad - 0.2) * u - dH + 'px';
    const bub = el('span', 'bubble');
    const bw = buildWord('КРЯ!', PX.F, Math.max(2, u * 0.42), { pad: 1.2, shadow: 1, specks: 0.05, seed: 2, speed: 2 });
    bub.appendChild(bw.cv);
    host.appendChild(bub);
    bub.style.left = (40.5 + pad) * u + parseFloat(duckImg.style.width) * 0.92 + 'px';
    bub.style.top = (pad) * u - dH - parseFloat(bw.cv.style.height) * 0.25 + 'px';
    addDrawer(bw.cv, t => bw.G.draw(bw.P, t));
    logo = { host, letters, G, u, dkHop, bub, duckImg, duckSrc, face: 'n' };
    addDrawer(host, t => { for (const l of letters) G.draw(l.P, t); });
  }

  function quack() {
    if (!logo) return;
    const face = (f) => { logo.face = f; logo.duckImg.src = logo.duckSrc[f]; };
    face('q'); setTimeout(() => face('n'), 240); setTimeout(() => face('q'), 330); setTimeout(() => face('n'), 600);
    logo.letters.forEach((l, i) => setTimeout(() => hop(l.b), i * 55));
    hop(logo.dkHop);
    logo.bub.classList.add('on');
    clearTimeout(quack.tm);
    quack.tm = setTimeout(() => logo.bub.classList.remove('on'), 1300);
    const r = logo.duckImg.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 3, 12, 1.1);
  }

  function blinkLoop() {
    setTimeout(() => {
      if (logo && logo.face === 'n') { logo.face = 'b'; logo.duckImg.src = logo.duckSrc.b; setTimeout(() => { if (logo.face === 'b') { logo.face = 'n'; logo.duckImg.src = logo.duckSrc.n; } }, 160); }
      blinkLoop();
    }, 2400 + Math.random() * 3200);
  }

  function duckIdle() {
    setTimeout(() => { if (logo) hop(logo.dkHop); duckIdle(); }, 4200 + Math.random() * 4000);
  }

  let scene = null;
  function buildScene() {
    const sc = $('#scene');
    const L = World.heroLayers();
    const add = (name, depth) => {
      const d = el('div', 'layer l-' + name);
      d.appendChild(L[name]);
      sc.appendChild(d);
      return { el: d, depth };
    };
    const layers = [add('sky', 0.1)];
    const cl = el('div', 'layer l-clouds');
    sc.appendChild(cl);
    [[0, 6, 95, -10], [1, 15, 120, -70], [2, 3, 140, -40], [3, 22, 110, -95]].forEach(([s, top, dur, dl]) => {
      const c = World.cloudCanvas(s);
      c.className = 'cloud';
      c.style.top = top + '%';
      c.style.animationDuration = dur + 's';
      c.style.animationDelay = dl + 's';
      c.style.width = (16 + s * 4) + 'vw';
      cl.appendChild(c);
    });
    layers.push({ el: cl, depth: 0.2 });
    layers.push(add('far', 0.3), add('mid', 0.75), add('ground', 0.5), add('front', 1.3));
    let mx = 0, my = 0, tx = 0, ty = 0;
    addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    const hero = $('#hero');
    const lg = $('#logo');
    addDrawer(hero, () => {
      mx = lerp(mx, tx, 0.05); my = lerp(my, ty, 0.05);
      const sy = scrollY;
      for (const l of layers) l.el.style.transform = `translate3d(${(-mx * 16 * l.depth).toFixed(2)}px,${(-my * 9 * l.depth + sy * l.depth * 0.22).toFixed(2)}px,0) scale(1.05)`;
      lg.style.transform = `translate3d(${(mx * 6).toFixed(2)}px,${(my * 4 + sy * 0.08).toFixed(2)}px,0)`;
    });
    scene = { layers };
  }

  function petals() {
    const cv = $('#petals');
    const ctx = cv.getContext('2d');
    const cols = [['#ffd93a', '#ffeb8a'], ['#fff6d2', '#ffffff'], ['#ffbe33', '#ffd76a'], ['#ffffff', '#f3ead2']];
    const buds = [
      PX.bakeSprite(PX.SPRITES.bud, Object.assign({}, PX.SPAL, PX.FLOWER_PAL.gold), 4, { outline: true }),
      PX.bakeSprite(PX.SPRITES.bud, Object.assign({}, PX.SPAL, PX.FLOWER_PAL.daisy), 4, { outline: true }),
      PX.bakeSprite(PX.SPRITES.feather, Object.assign({}, PX.SPAL, PX.FLOWER_PAL.daisy), 4, { outline: false })
    ];
    let W = 0, H = 0;
    const N = innerWidth < 720 ? 22 : 46;
    const P = [];
    const mk = (init) => {
      const z = Math.random();
      return {
        x: Math.random() * (W + 200) - 200, y: init ? Math.random() * H : -30 - Math.random() * 60,
        q: Math.round(4 + z * 6), vy: 16 + z * 30, vx: 14 + z * 22, ph: Math.random() * 6.28, sw: 0.5 + Math.random() * 1.1,
        kind: Math.random() < 0.22 ? 1 + (Math.random() < 0.5 ? 1 : 0) + (Math.random() < 0.25 ? 1 : 0) : 0,
        c: cols[(Math.random() * cols.length) | 0], a: 0.55 + z * 0.45, z
      };
    };
    const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); };
    size();
    addEventListener('resize', size);
    for (let i = 0; i < N; i++) P.push(mk(true));
    let last = clock();
    addDrawer($('#hero'), (t) => {
      const dt = Math.min(0.05, t - last); last = t;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.imageSmoothingEnabled = false;
      for (let i = 0; i < P.length; i++) {
        const p = P[i];
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(t * p.sw + p.ph) * 26) * dt;
        if (p.y > H + 30 || p.x > W + 40) { P[i] = mk(false); continue; }
        const f = Math.cos(t * 2.2 * p.sw + p.ph);
        const fw = Math.max(1, Math.round(Math.abs(f) * p.q / 2) * 2);
        ctx.globalAlpha = p.a;
        const x = Math.round(p.x), y = Math.round(p.y);
        if (p.kind) {
          const s = buds[Math.min(2, p.kind - 1)];
          const k = 0.45 + p.z * 0.55;
          const w = Math.max(2, Math.round(s.width * k * Math.abs(f))), h = Math.round(s.height * k);
          ctx.drawImage(s, x - w / 2, y - h / 2, w, h);
        } else {
          ctx.fillStyle = f > 0 ? p.c[0] : p.c[1];
          ctx.fillRect(x - fw / 2, y, fw, p.q);
          ctx.fillStyle = 'rgba(77,35,7,.35)';
          ctx.fillRect(x - fw / 2, y + p.q, fw, Math.max(1, p.q / 4));
        }
      }
      ctx.globalAlpha = 1;
    });
  }

  function floaters() {
    const cv = $('#floaters');
    const ctx = cv.getContext('2d');
    const spr = ['flowerS', 'bud', 'feather', 'spark'].map((n, i) => PX.bakeSprite(PX.SPRITES[n], Object.assign({}, PX.SPAL, PX.FLOWER_PAL[i === 1 ? 'gold' : i === 0 ? 'lemon' : 'daisy']), 4, { outline: n !== 'feather' && n !== 'spark' }));
    let W = 0, H = 0;
    const P = [];
    const mk = (init) => ({
      x: Math.random() * W, y: init ? Math.random() * H : H + 40,
      k: (Math.random() * spr.length) | 0, s: 0.6 + Math.random() * 0.9, vy: 8 + Math.random() * 14, ph: Math.random() * 6.28, a: 0.25 + Math.random() * 0.35
    });
    const size = () => { W = innerWidth; H = innerHeight; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); };
    size();
    addEventListener('resize', size);
    const N = Math.round(clamp(W * H / 70000, 8, 22));
    for (let i = 0; i < N; i++) P.push(mk(true));
    let last = clock();
    const hero = $('#hero');
    addDrawer(cv, (t) => {
      const dt = Math.min(0.05, t - last); last = t;
      const hr = hero.getBoundingClientRect();
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.imageSmoothingEnabled = false;
      for (let i = 0; i < P.length; i++) {
        const p = P[i];
        p.y -= p.vy * dt;
        if (p.y < -40) { P[i] = mk(false); continue; }
        if (p.y < hr.bottom) continue;
        const s = spr[p.k];
        const x = p.x + Math.sin(t * 0.6 + p.ph) * 24;
        const f = Math.cos(t * 1.1 + p.ph);
        const w = Math.max(2, Math.round(s.width * p.s * Math.abs(f))), h = Math.round(s.height * p.s);
        ctx.globalAlpha = p.a;
        ctx.drawImage(s, Math.round(x - w / 2), Math.round(p.y - h / 2), w, h);
      }
      ctx.globalAlpha = 1;
    }, 0, true);
  }

  function buildHeadings() {
    const pals = ['gold', 'daisy', 'lemon'];
    $$('.ph').forEach((h, idx) => {
      if (h.dataset.built) return;
      h.dataset.built = '1';
      const text = h.dataset.text;
      const sr = el('span', 'sr', h.textContent);
      h.textContent = '';
      h.appendChild(sr);
      const ucss = innerWidth < 720 ? 4 : 5;
      const w = buildWord(text, PX.F, ucss, { pad: 1.2, shadow: 1.25, specks: 0.07, seed: idx * 7 + 3, speed: 1.4 });
      h.appendChild(w.cv);
      const fl = el('span', 'ph-fl');
      fl.appendChild(PX.sprite('flowerS', pals[idx % 3], 5 * w.u));
      fl.style.left = (w.L.W + 1.2 - 2.2) * w.u + 'px';
      fl.style.top = (-2.6) * w.u + 'px';
      h.appendChild(fl);
      addDrawer(w.cv, t => w.G.draw(w.P, t + idx * 1.7));
      const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { h.classList.add('in'); o.disconnect(); } }, { threshold: 0.6 });
      o.observe(h);
    });
  }

  function miniLogos() {
    [['#miniLogo', innerWidth < 720 ? 1.7 : 2.2], ['#footLogo', 3]].forEach(([sel, uc]) => {
      const old = $(sel);
      const w = buildWord('THE DUCK', PX.LOGO, uc, { pad: 1.5, shadow: 1.3, specks: 0.07, seed: 5, speed: 1.1 });
      w.cv.id = old.id;
      w.cv.setAttribute('aria-label', 'THE DUCK');
      old.replaceWith(w.cv);
      addDrawer(w.cv, t => w.G.draw(w.P, t), 30);
    });
  }

  function chrome() {
    $('#fav').href = PX.bakeSprite(PX.SPRITES.duckling, Object.assign({}, PX.SPAL), 3, { outline: true }).toDataURL();
    $('#meAva').appendChild(PX.sprite('duckling', 'gold', 24));
    const pc = document.createElement('canvas');
    pc.width = 48; pc.height = 48;
    const g = pc.getContext('2d');
    g.fillStyle = '#f8e8b4';
    [[4, 2], [2, 4], [4, 4], [6, 4], [4, 6]].forEach(([x, y]) => g.fillRect(x + 4, y + 4, 2, 2));
    g.fillStyle = '#f6e3ac';
    g.fillRect(34, 32, 2, 2);
    document.documentElement.style.setProperty('--pat', `url(${pc.toDataURL()})`);
    const top = $('#top');
    const onScroll = () => top.classList.toggle('is-solid', scrollY > 24);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const mc = $('#meadow');
    const st = {};
    const sizeM = () => { mc.width = Math.ceil(mc.clientWidth / 4); mc.height = 30; st.base = null; };
    sizeM();
    addEventListener('resize', sizeM);
    addDrawer(mc, t => World.meadow(mc, t, st), 12);
  }

  const counts = () => ({
    work: TASKS.filter(t => t.st === 'work').length,
    review: TASKS.filter(t => t.st === 'review').length,
    ready: PROJECTS.filter(p => p.st === 'ready').length,
    new: TASKS.filter(t => t.st === 'new').length
  });
  let statsShown = false;
  function countTo(node, to) {
    const from = +node.dataset.cur || 0;
    node.dataset.cur = to;
    const s = performance.now(), dur = 900;
    const f = (n) => {
      const k = clamp((n - s) / dur, 0, 1);
      const e = 1 - Math.pow(1 - k, 3);
      node.textContent = Math.round(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
    if (from !== to && statsShown) { node.parentElement.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-8px) rotate(-1.5deg)' }, { transform: 'translateY(0)' }], { duration: 500, easing: 'cubic-bezier(.3,1.5,.5,1)' }); }
  }
  function updateCounts() {
    const c = counts();
    if (statsShown) $$('.stat').forEach(s => countTo($('.num', s), c[s.dataset.stat]));
    $('#tcP').textContent = PROJECTS.length;
    $('#tcT').textContent = TASKS.filter(t => t.st !== 'done').length;
    $('#tcF').textContent = FEED.length;
    $('#navTasks').textContent = c.new + c.review;
  }
  function initStats() {
    const o = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      o.disconnect();
      statsShown = true;
      const c = counts();
      $$('.stat').forEach((s, i) => setTimeout(() => countTo($('.num', s), c[s.dataset.stat]), i * 120));
    }, { threshold: 0.4 });
    o.observe($('#stats'));
    updateCounts();
  }

  const mosaic = (() => {
    const cv = $('#mosaic');
    const ctx = cv.getContext('2d');
    const PAL = ['#fff2c2', '#ffe27a', '#ffd23a', '#fff8de', '#ffcf3f', '#ffffff'];
    let cells = [];
    function grid(r) {
      const W = innerWidth, H = innerHeight;
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
      const S = W < 720 ? 30 : 40;
      const x0 = Math.max(-S, r.left - 10), y0 = Math.max(-S, r.top - 10), x1 = Math.min(W + S, r.right + 10), y1 = Math.min(H + S, r.bottom + 10);
      cells = [];
      const cx0 = x0 - ((x0 - r.left) % S + S) % S;
      for (let y = y0; y < y1; y += S) for (let x = cx0; x < x1; x += S) {
        const d = ((x - x0) / Math.max(1, x1 - x0)) * 0.42 + ((y - y0) / Math.max(1, y1 - y0)) * 0.26 + Math.random() * 0.18;
        cells.push({ x, y, S, d, c: PAL[(Math.random() * PAL.length) | 0], st: Math.random() < 0.3 });
      }
    }
    function frame(mode, k) {
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const c of cells) {
        const l = clamp((k - c.d) / 0.32, 0, 1);
        let s = mode === 'cover' ? (l < 1 ? 1 - Math.pow(1 - l, 3) * (1 + 0) : 1) : 1 - l * l * (3 - 2 * l);
        if (mode === 'cover' && l > 0 && l < 1) s = Math.min(1.12, s * 1.12);
        if (s <= 0.01) continue;
        const z = Math.round(c.S * s / 4) * 4;
        if (z <= 0) continue;
        const ox = c.x + (c.S - z) / 2, oy = c.y + (c.S - z) / 2;
        ctx.fillStyle = c.c;
        ctx.fillRect(ox, oy, z, z);
        if (c.st && z > 8) { ctx.fillStyle = 'rgba(238,138,15,.35)'; ctx.fillRect(ox, oy + z - 4, z, 4); }
      }
    }
    function run(mode, dur) {
      return new Promise(res => {
        const s = performance.now();
        const f = (n) => {
          const k = clamp((n - s) / dur, 0, 1) * 1.0;
          frame(mode, k * 1.0);
          if (k < 1) requestAnimationFrame(f);
          else { if (mode === 'reveal') ctx.clearRect(0, 0, cv.width, cv.height); res(); }
        };
        requestAnimationFrame(f);
      });
    }
    return {
      cover: (r) => { grid(r); return run('cover', 430); },
      reveal: () => run('reveal', 560)
    };
  })();

  let view = 'projects', busy = false;
  function placeInd() {
    const btn = $(`.tab[data-view="${view}"]`);
    const ind = $('#tabInd');
    ind.style.width = btn.offsetWidth + 'px';
    ind.style.transform = `translateX(${btn.offsetLeft}px)`;
  }
  async function switchView(v) {
    if (v === view || busy) return;
    busy = true;
    const views = $('#views');
    view = v;
    $$('.tab').forEach(t => { const on = t.dataset.view === v; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on); });
    $$('.nav-b').forEach(b => b.classList.toggle('is-on', b.dataset.go === v));
    placeInd();
    const r = views.getBoundingClientRect();
    const vr = { left: r.left, top: Math.max(r.top, $('#top').getBoundingClientRect().bottom), right: r.right, bottom: Math.min(r.bottom, innerHeight) };
    if (vr.bottom - vr.top < 120) vr.bottom = vr.top + 400;
    const h0 = views.offsetHeight;
    views.style.height = h0 + 'px';
    await mosaic.cover(vr);
    $$('.view').forEach(x => { const on = x.id === 'v-' + v; x.hidden = !on; x.classList.toggle('is-on', on); });
    if (v === 'projects') renderGrid();
    if (v === 'tasks') renderKanban();
    if (v === 'feed') renderFeed();
    const cur = $('#v-' + v);
    const h1 = cur.offsetHeight;
    views.style.height = h1 + 'px';
    setTimeout(() => { views.style.height = ''; }, 520);
    await mosaic.reveal();
    busy = false;
  }
  async function go(v, extra = {}) {
    const board = $('#board');
    const y = board.getBoundingClientRect().top + scrollY - ($('#top').offsetHeight + 18);
    if (Math.abs(scrollY - y) > 60) await smoothScroll(y);
    await switchView(v);
    if (extra.col) {
      await wait(80);
      const c = $(`.col[data-st="${extra.col}"]`);
      if (c) { c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); c.scrollIntoView({ block: 'nearest', inline: 'center' }); }
    }
    if (extra.filter) setFilter(extra.filter);
  }

  let pFilter = 'all';
  function setFilter(f) {
    pFilter = f;
    $$('#pf .chip').forEach(c => c.classList.toggle('is-on', c.dataset.f === f));
    const cards = $$('#grid .pcard');
    cards.forEach(c => c.classList.add('out'));
    setTimeout(renderGrid, cards.length ? 230 : 0);
  }
  function actionBtn(label, icon, cls, fn) {
    const b = el('button', 'btn ' + cls);
    b.type = 'button';
    if (icon) b.appendChild(ico(icon));
    b.appendChild(el('span', '', label));
    b.addEventListener('click', fn);
    return b;
  }
  function projectActions(p, wrap, big) {
    const sz = big ? '' : ' btn-sm';
    if (p.st === 'ready' && p.kind === 'game') wrap.append(actionBtn('Играть', 'play', 'btn-y' + sz, () => play(p)), actionBtn('Открыть', 'open', 'btn-w' + sz, () => openProject(p)));
    else if (p.st === 'ready') wrap.append(actionBtn('Скачать', 'down', 'btn-y' + sz, () => toast(`Скачиваем «${p.name}» · FBX`, 'down', { bar: true })), actionBtn('Открыть', 'open', 'btn-w' + sz, () => openProject(p)));
    else if (p.st === 'review') wrap.append(actionBtn('Проверить', 'eye', 'btn-y' + sz, () => { closeModal(); go('tasks', { col: 'review' }); }), actionBtn('Открыть', 'open', 'btn-w' + sz, () => openProject(p)));
    else if (p.st === 'work') wrap.append(actionBtn('Открыть', 'open', 'btn-y' + sz, () => openProject(p)), actionBtn('Правка', 'wrench', 'btn-w' + sz, () => prefill(p.id, 'fix', '')));
    else wrap.append(actionBtn('Открыть', 'open', 'btn-y' + sz, () => openProject(p)), actionBtn('Обсудить', 'chat', 'btn-w' + sz, () => prefill(p.id, 'ask', '')));
  }
  function stChip(st) {
    const s = el('span', 'st st-' + st);
    s.appendChild(el('i', 'dot'));
    s.appendChild(document.createTextNode(ST[st]));
    return s;
  }
  function renderGrid() {
    const grid = $('#grid');
    grid.innerHTML = '';
    const list = PROJECTS.filter(p => pFilter === 'all' || p.kind === pFilter || p.st === pFilter);
    list.forEach((p, i) => {
      const a = el('article', 'pcard card in');
      a.style.setProperty('--dl', i * 70 + 'ms');
      const cov = el('div', 'cover');
      const c = World.cover(p.cover);
      c.draw(0);
      cov.appendChild(c.cv);
      cov.appendChild(stChip(p.st));
      const kd = el('span', 'kind');
      kd.appendChild(ico(KIND[p.kind][1]));
      kd.appendChild(document.createTextNode(KIND[p.kind][0]));
      cov.appendChild(kd);
      cov.addEventListener('click', () => openProject(p));
      cov.style.cursor = 'pointer';
      a.appendChild(cov);
      const b = el('div', 'pc-body');
      b.appendChild(el('h3', '', p.name));
      b.appendChild(el('div', 'meta', `<span>${p.ver}</span><i class="sep"></i><span>${p.upd}</span>`));
      if (p.stats) {
        const ps = el('div', 'pstats');
        p.stats.forEach(([ic, v]) => { const x = el('span', 'pstat'); x.appendChild(ico(ic)); x.appendChild(document.createTextNode(v)); ps.appendChild(x); });
        b.appendChild(ps);
      }
      if (p.st !== 'ready') {
        b.appendChild(el('div', 'bar-l', `<span>${p.st === 'queue' ? 'Скоро старт' : 'Готовность'}</span><span>${p.p}%</span>`));
        const bar = el('div', 'bar' + (p.st === 'review' ? ' rv' : ''));
        const fillEl = el('i');
        bar.appendChild(fillEl);
        b.appendChild(bar);
        requestAnimationFrame(() => requestAnimationFrame(() => { fillEl.style.width = p.p + '%'; }));
      }
      const act = el('div', 'pc-act');
      projectActions(p, act, false);
      b.appendChild(act);
      a.appendChild(b);
      grid.appendChild(a);
      addDrawer(c.cv, t => c.draw(t + i * 1.3), 12);
    });
  }

  function taskCard(t, fresh) {
    const p = byId(t.p);
    const a = el('article', 'task px' + (fresh ? ' fresh' : ''));
    a.dataset.id = t.id;
    const top = el('div', 't-top');
    const pc = el('span', 'pchip');
    pc.appendChild(thumb(p ? p.cover : 'obby', document.createElement('canvas'), 44, 26));
    pc.appendChild(document.createTextNode(p ? p.name : 'Новый проект'));
    top.appendChild(pc);
    a.appendChild(top);
    a.appendChild(el('h4', '', t.t.replace(/</g, '&lt;')));
    const m = el('div', 't-meta');
    const due = el('span'); due.appendChild(ico('clock')); due.appendChild(document.createTextNode(t.due));
    const cm = el('span'); cm.appendChild(ico('chat')); cm.appendChild(document.createTextNode(t.c));
    const ty = el('span'); ty.appendChild(ico(TYPE_ICO[t.type] || 'game'));
    m.append(due, cm, ty);
    if (t.files) { const f = el('span'); f.appendChild(ico('clip')); f.appendChild(document.createTextNode(t.files)); m.appendChild(f); }
    if (t.urg) { const u = el('span', 'urg'); u.appendChild(ico('fire')); u.appendChild(document.createTextNode('срочно')); m.appendChild(u); }
    a.appendChild(m);
    if (t.st === 'review') {
      const act = el('div', 't-act');
      act.append(actionBtn('Принять', 'check', 'btn-y btn-sm', () => accept(t.id)), actionBtn('Правка', 'wrench', 'btn-w btn-sm', () => prefill(t.p, 'fix', `Правка к «${t.t}»: `)));
      a.appendChild(act);
    }
    return a;
  }
  function renderKanban(freshId) {
    const k = $('#kanban');
    const sl = k.scrollLeft;
    k.innerHTML = '';
    COLS.forEach(([st, name], ci) => {
      const col = el('section', 'col card');
      col.dataset.st = st;
      const list = TASKS.filter(t => t.st === st);
      col.appendChild(el('header', '', `<i class="dot"></i><span>${name}</span><em>${list.length}</em>`));
      const ul = el('div', 'col-list');
      list.forEach(t => ul.appendChild(taskCard(t, t.id === freshId)));
      col.appendChild(ul);
      k.appendChild(col);
    });
    k.scrollLeft = sl;
  }
  function accept(id) {
    const t = TASKS.find(x => x.id === id);
    if (!t) return;
    const old = $(`#kanban [data-id="${id}"]`);
    const r0 = old.getBoundingClientRect();
    t.st = 'done';
    TASKS = [t, ...TASKS.filter(x => x !== t)];
    renderKanban();
    const nw = $(`#kanban [data-id="${id}"]`);
    const r1 = nw.getBoundingClientRect();
    nw.style.position = 'relative';
    nw.style.zIndex = 5;
    nw.animate([
      { transform: `translate(${r0.left - r1.left}px,${r0.top - r1.top}px) rotate(-2deg) scale(1.03)` },
      { transform: `translate(${(r0.left - r1.left) * 0.45}px,${(r0.top - r1.top) * 0.45 - 40}px) rotate(3deg) scale(1.08)`, offset: 0.45 },
      { transform: 'none' }
    ], { duration: 820, easing: 'cubic-bezier(.3,1.2,.45,1)' }).onfinish = () => {
      nw.style.zIndex = '';
      const r = nw.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + 10, 14, 1);
    };
    toast('Принято! Задача в «Готово»', 'check');
    updateCounts();
  }

  function renderFeed() {
    const f = $('#feed');
    f.innerHTML = '';
    FEED.forEach((it, i) => {
      const p = byId(it.p);
      const li = el('li', 'fi new-in');
      li.style.setProperty('--dl', i * 80 + 'ms');
      const ic = el('span', 'fi-ico t-' + it.tone);
      ic.appendChild(ico(it.ic));
      li.appendChild(ic);
      const card = el('div', 'fi-card card' + (it.thumbs ? ' has-th' : ''));
      card.appendChild(el('div', 'fi-top', `<b>${it.title}</b><time>${it.time}</time>`));
      card.appendChild(el('p', 'fi-sub', `${p.name} · ${it.sub}`));
      if (it.thumbs) {
        const th = el('div', 'fi-thumbs');
        const c = World.cover(p.cover);
        c.draw(0);
        th.appendChild(c.cv);
        addDrawer(c.cv, t => c.draw(t + i), 10);
        card.appendChild(th);
      }
      if (it.act) {
        const act = el('div', 'fi-act');
        if (it.act === 'play') act.appendChild(actionBtn('Играть', 'play', 'btn-y btn-sm', () => play(p)));
        if (it.act === 'review') act.appendChild(actionBtn('Проверить', 'eye', 'btn-y btn-sm', () => go('tasks', { col: 'review' })));
        if (it.act === 'open') act.appendChild(actionBtn('Открыть', 'open', 'btn-y btn-sm', () => openProject(p)));
        act.appendChild(actionBtn('Ответить', 'chat', 'btn-w btn-sm', () => prefill(p.id, 'ask', '')));
        card.appendChild(act);
      }
      li.appendChild(card);
      f.appendChild(li);
    });
  }

  function play(p) {
    toast(`Запускаем «${p.name}» в Roblox`, 'play', { bar: true, time: 2600 });
  }

  let mDrawer = null;
  function openProject(p) {
    const m = $('#modal');
    m.hidden = false;
    m.classList.remove('closing');
    const old = $('#mCover');
    const c = World.cover(p.cover);
    c.cv.id = 'mCover';
    old.replaceWith(c.cv);
    c.draw(0);
    if (mDrawer) mDrawer.target = c.cv;
    mDrawer = addDrawer(c.cv, t => c.draw(t), 12);
    const st = $('#mSt');
    st.className = 'st st-' + p.st;
    st.innerHTML = `<i class="dot"></i>${ST[p.st]}`;
    const kd = $('#mKind');
    kd.innerHTML = '';
    kd.className = 'kind';
    kd.appendChild(ico(KIND[p.kind][1]));
    kd.appendChild(document.createTextNode(KIND[p.kind][0]));
    $('#mTitle').textContent = p.name;
    $('#mMeta').textContent = `${p.ver} · ${p.upd}`;
    const steps = ['Идея', 'Макет', 'Контент', 'Тест', 'Релиз'];
    const cur = p.st === 'ready' ? 5 : p.st === 'review' ? 3 : p.st === 'queue' ? 0 : Math.min(3, Math.floor(p.p / 25));
    const ol = $('#mSteps');
    ol.innerHTML = '';
    $('#mStepL').innerHTML = `Этап <b>${steps[Math.min(4, cur)]}</b> · ${Math.min(5, cur + 1)} из 5`;
    steps.forEach((s, i) => {
      const li = el('li', i < cur ? 'done' : i === cur ? 'cur' : '', `<i></i><span>${s}</span>`);
      li.title = s;
      li.style.setProperty('--k', i);
      ol.appendChild(li);
    });
    const vs = $('#mVers');
    vs.innerHTML = '';
    (p.vers.length ? p.vers : [['—', 'Версий пока нет', '']]).forEach(([v, d, w]) => vs.appendChild(el('li', '', `<b>${v}</b>${d}<span>${w}</span>`)));
    const act = $('#mAct');
    act.innerHTML = '';
    projectActions(p, act, true);
    $$('#mAct .btn').forEach(b => { if (b.textContent === 'Открыть') b.remove(); });
    act.appendChild(actionBtn('Новая задача', 'plus', 'btn-w', () => { closeModal(); prefill(p.id, 'game', ''); }));
    setTimeout(() => $('.m-x', m).focus({ preventScroll: true, focusVisible: false }), 50);
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    const m = $('#modal');
    if (m.hidden) return;
    m.classList.add('closing');
    document.body.style.overflow = '';
    setTimeout(() => { m.hidden = true; m.classList.remove('closing'); }, 300);
  }

  const form = { type: 'game', project: 'pets', due: 'week', files: [] };
  function setType(type) {
    form.type = type;
    $$('#types .type').forEach(b => { const on = b.dataset.type === type; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on); });
  }
  function setProject(id) {
    form.project = id;
    const p = byId(id);
    $('#ddName').textContent = p ? p.name : 'Новый проект';
    const th = $('#ddB .dd-th');
    if (p) thumb(p.cover, th, 48, 28);
    else { th.width = 48; th.height = 28; const g = th.getContext('2d'); g.fillStyle = '#fffbea'; g.fillRect(0, 0, 48, 28); g.fillStyle = '#ffd23a'; g.fillRect(21, 7, 6, 14); g.fillRect(17, 11, 14, 6); }
    $$('#ddM li').forEach(li => li.classList.toggle('is-on', li.dataset.id === id));
  }
  function setDue(d) {
    form.due = d;
    const seg = $('#due');
    let on = null;
    $$('button', seg).forEach(b => { const k = b.dataset.due === d; b.classList.toggle('is-on', k); b.setAttribute('aria-checked', k); if (k) on = b; });
    const ind = $('.seg-ind', seg);
    ind.style.width = on.offsetWidth + 'px';
    ind.style.transform = `translateX(${on.offsetLeft}px)`;
    ind.classList.toggle('fire', d === 'fire');
  }
  function renderFiles() {
    const box = $('#files');
    box.innerHTML = '';
    form.files.forEach((f, i) => {
      const c = el('span', 'file');
      c.appendChild(document.createTextNode(f.length > 26 ? f.slice(0, 23) + '…' : f));
      const x = el('button');
      x.type = 'button';
      x.setAttribute('aria-label', 'Убрать файл');
      x.appendChild(ico('close'));
      x.addEventListener('click', () => { form.files.splice(i, 1); renderFiles(); });
      c.appendChild(x);
      box.appendChild(c);
    });
  }
  function grow() {
    const ta = $('#taskText');
    ta.style.height = 'auto';
    ta.style.height = Math.min(260, Math.max(108, ta.scrollHeight)) + 'px';
    $('#count').textContent = `${ta.value.length} / 1000`;
    if (ta.value.trim()) $('#hint').classList.remove('on');
  }
  async function prefill(pid, type, text) {
    closeModal();
    setType(type);
    setProject(pid);
    const ta = $('#taskText');
    ta.value = text;
    grow();
    const y = $('#composer').getBoundingClientRect().top + scrollY - ($('#top').offsetHeight + 20);
    await smoothScroll(y);
    ta.focus();
    ta.setSelectionRange(ta.value.length, ta.value.length);
    const f = $('#field');
    f.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.015)' }, { transform: 'scale(1)' }], { duration: 450, easing: 'cubic-bezier(.3,1.5,.5,1)' });
  }
  function dueLabel() {
    if (form.due === 'calm') return 'без срока';
    if (form.due === 'fire') return 'завтра';
    const d = new Date(Date.now() + 7 * 864e5);
    return `до ${d.getDate()} ${MONTHS[d.getMonth()]}`;
  }
  function fly(from, to) {
    return new Promise(res => {
      const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
      const f = el('div', 'flyer');
      const duck = PX.sprite('duckling', 'gold', 60);
      const mail = PX.sprite('mail', 'daisy', 24);
      mail.style.cssText = 'position:absolute;left:40px;top:36px';
      f.append(duck, mail);
      document.body.appendChild(f);
      const x0 = a.left + a.width / 2 - 23, y0 = a.top - 10, x1 = b.left + b.width / 2 - 23, y1 = b.top + b.height / 2 - 20;
      const dir = x1 < x0 ? -1 : 1;
      const mx = (x0 + x1) / 2 + (x1 - x0) * 0.15 - 120 * dir, my = Math.max(90, (y0 + y1) / 2 - 90);
      f.animate([
        { transform: `translate(${x0}px,${y0 + 30}px) scale(${dir * .3},.3)`, opacity: 0 },
        { transform: `translate(${x0}px,${y0 - 20}px) scale(${dir * 1.1},1.1)`, opacity: 1, offset: 0.14 },
        { transform: `translate(${lerp(x0, mx, .6)}px,${lerp(y0, my, .8)}px) scale(${dir},1) rotate(${-dir * 10}deg)`, offset: 0.4 },
        { transform: `translate(${mx}px,${my}px) scale(${dir},1) rotate(${dir * 6}deg)`, offset: 0.58 },
        { transform: `translate(${x1}px,${y1}px) scale(${dir * .55},.55)`, opacity: 1, offset: 0.92 },
        { transform: `translate(${x1}px,${y1}px) scale(${dir * .1},.1)`, opacity: 0 }
      ], { duration: 1250, easing: 'cubic-bezier(.45,.05,.4,1)' }).onfinish = () => { f.remove(); res(); };
    });
  }
  let nextId = 100;
  async function submit(e) {
    e.preventDefault();
    const ta = $('#taskText');
    const text = ta.value.trim();
    const field = $('#field');
    if (text.length < 3) {
      field.classList.remove('shake'); void field.offsetWidth; field.classList.add('shake');
      $('#hint').classList.add('on');
      ta.focus();
      return;
    }
    const send = $('#send');
    const r = send.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 16, 1.2);
    const navT = $('#navTasks');
    const target = navT.offsetParent ? navT : $('#topNew');
    const task = { id: nextId++, t: text.length > 70 ? text.slice(0, 68) + '…' : text, p: form.project, st: 'new', type: form.type, due: dueLabel(), c: 0, urg: form.due === 'fire', files: form.files.length || 0 };
    ta.value = '';
    form.files = [];
    renderFiles();
    grow();
    field.animate([{ background: '#fff2c2' }, { background: '#fffdf6' }], { duration: 700 });
    await fly(send, target);
    TASKS = [task, ...TASKS];
    target.classList.remove('bump'); void target.offsetWidth; target.classList.add('bump');
    updateCounts();
    if (view === 'tasks') renderKanban(task.id);
    else renderKanban(task.id);
    toast('Задача отправлена — уже в «Новых»', 'send');
  }

  function initComposer() {
    $$('#types .type').forEach(b => b.addEventListener('click', () => { setType(b.dataset.type); hop(b.querySelector('.type-ico')); }));
    const dd = $('#dd'), m = $('#ddM'), btn = $('#ddB');
    PROJECTS.forEach(p => {
      const li = el('li');
      li.dataset.id = p.id;
      li.setAttribute('role', 'option');
      li.appendChild(thumb(p.cover, document.createElement('canvas'), 48, 28));
      li.appendChild(document.createTextNode(p.name));
      m.appendChild(li);
    });
    const nl = el('li');
    nl.dataset.id = 'new';
    nl.setAttribute('role', 'option');
    const np = el('span', 'newp');
    np.appendChild(ico('plus'));
    nl.append(np, document.createTextNode('Новый проект'));
    m.appendChild(nl);
    const open = (v) => { dd.classList.toggle('open', v); btn.setAttribute('aria-expanded', v); };
    btn.addEventListener('click', (e) => { e.stopPropagation(); open(!dd.classList.contains('open')); });
    m.addEventListener('click', (e) => { const li = e.target.closest('li'); if (!li) return; setProject(li.dataset.id); open(false); });
    document.addEventListener('click', (e) => { if (!dd.contains(e.target)) open(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { open(false); closeModal(); } });
    setProject('pets');
    $$('#due button').forEach(b => b.addEventListener('click', () => setDue(b.dataset.due)));
    requestAnimationFrame(() => setDue('week'));
    const ta = $('#taskText'), field = $('#field');
    ta.addEventListener('input', grow);
    ta.addEventListener('focus', () => field.classList.add('focus'));
    ta.addEventListener('blur', () => field.classList.remove('focus'));
    ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) $('#composer').requestSubmit(); });
    $('#fileIn').addEventListener('change', (e) => { form.files.push(...[...e.target.files].map(f => f.name)); e.target.value = ''; renderFiles(); });
    ['dragenter', 'dragover'].forEach(n => field.addEventListener(n, (e) => { e.preventDefault(); field.classList.add('drag'); }));
    ['dragleave', 'drop'].forEach(n => field.addEventListener(n, (e) => { e.preventDefault(); field.classList.remove('drag'); }));
    field.addEventListener('drop', (e) => { form.files.push(...[...(e.dataTransfer?.files || [])].map(f => f.name)); renderFiles(); });
    $('#composer').addEventListener('submit', submit);
  }

  function initNav() {
    document.addEventListener('click', (e) => {
      const g = e.target.closest('[data-go]');
      if (g) {
        e.preventDefault();
        go(g.dataset.go, { col: g.dataset.col, filter: g.dataset.filter });
        return;
      }
      const c = e.target.closest('[data-act="compose"]');
      if (c) { e.preventDefault(); prefill(form.project, form.type, $('#taskText').value); return; }
      const s = e.target.closest('[data-scroll]');
      if (s) { e.preventDefault(); smoothScroll(0); return; }
      const t = e.target.closest('[data-toast]');
      if (t) toast(t.dataset.toast, 'chat');
      if (e.target.closest('[data-close]')) closeModal();
    });
    document.addEventListener('pointerdown', (e) => {
      const b = e.target.closest('.btn, .stat, .chip, .tab, .type');
      if (b) burst(e.clientX, e.clientY, 6, 0.55);
    });
    $$('.tab').forEach(t => t.addEventListener('click', () => switchView(t.dataset.view)));
    $$('#pf .chip').forEach(c => c.addEventListener('click', () => { if (c.dataset.f !== pFilter) setFilter(c.dataset.f); }));
    $('#logo').addEventListener('click', quack);
    $$('.nav-b').forEach(b => b.classList.toggle('is-on', b.dataset.go === view));
    requestAnimationFrame(placeInd);
  }

  let rw = innerWidth;
  addEventListener('resize', () => {
    clearTimeout(addEventListener.rt);
    addEventListener.rt = setTimeout(() => {
      placeInd();
      setDue(form.due);
      if (Math.abs(innerWidth - rw) > 40) { rw = innerWidth; buildLogo(); }
    }, 180);
  });

  function boot() {
    hydrate();
    buildScene();
    buildLogo();
    blinkLoop();
    duckIdle();
    petals();
    floaters();
    buildHeadings();
    miniLogos();
    chrome();
    initComposer();
    initNav();
    renderGrid();
    renderKanban();
    renderFeed();
    initStats();
    requestAnimationFrame(tick);
    window.DUCK = { go, quack, switchView, toast, accept, openProject: (id) => openProject(byId(id)), state: () => ({ view, TASKS: TASKS.length }) };
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(boot); else boot();
})();
