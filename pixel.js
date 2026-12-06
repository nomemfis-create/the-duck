const PX = (() => {
  const INK = '#4d2307';
  const STEP = '#e37a0a';
  const ZONES = [
    { L: '#ffe64f', M: '#ffbd2a', H: '#ff980c' },
    { L: '#ffd944', M: '#ffb82b', H: '#ff9c10' },
    { L: '#ffd05c', M: '#ffb335', H: '#ffa11a' },
    { L: '#ffdc88', M: '#ffc257', H: '#ffab2c' },
    { L: '#ffeab2', M: '#ffdc92', H: '#ffcd6c' }
  ];
  const SPECK = ['#fff8da', '#fff3c2', '#ffbd34'];

  const LOGO = {
    h: 14,
    space: 5,
    T: [
      '############', '############', '############',
      '....####....', '....####....', '....####....', '....####....', '....####....',
      '....####....', '....####....', '....####....', '....####....', '....####....', '....####....'
    ],
    H: [
      '####..####', '####..####', '####..####', '####..####', '####..####', '####..####',
      '##########', '##########', '##########',
      '####..####', '####..####', '####..####', '####..####', '####..####'
    ],
    E: [
      '#########', '#########', '#########', '####.....', '####.....',
      '########.', '########.', '########.', '####.....', '####.....',
      '#########', '#########', '#########', '#########'
    ],
    D: [
      '########..', '#########.', '##########',
      '####..####', '####..####', '####..####', '####..####', '####..####',
      '####..####', '####..####', '####..####',
      '##########', '#########.', '########..'
    ],
    U: [
      '####..####', '####..####', '####..####', '####..####', '####..####', '####..####',
      '####..####', '####..####', '####..####', '####..####', '####..####',
      '##########', '##########', '.########.'
    ],
    C: [
      '..########', '.#########', '##########', '##########',
      '####......', '####......', '####......', '####......', '####......', '####......',
      '##########', '##########', '.#########', '..########'
    ],
    K: [
      '####..####', '####..####', '####.####.', '########..', '#######...',
      '######....', '######....', '#######...', '########..', '####.####.',
      '####..####', '####..####', '####..####', '####..####'
    ]
  };

  const F = {
    h: 7,
    space: 3,
    'А': ['.####.', '######', '##..##', '######', '##..##', '##..##', '##..##'],
    'Б': ['######', '######', '##....', '#####.', '##..##', '######', '#####.'],
    'В': ['#####.', '######', '##..##', '#####.', '##..##', '######', '#####.'],
    'Г': ['######', '######', '##....', '##....', '##....', '##....', '##....'],
    'Д': ['..####..', '.######.', '.##..##.', '.##..##.', '.##..##.', '########', '##....##'],
    'Е': ['######', '######', '##....', '#####.', '##....', '######', '######'],
    'Ж': ['##..##..##', '.##.##.##.', '..######..', '..######..', '.##.##.##.', '##..##..##', '##..##..##'],
    'З': ['#####.', '######', '....##', '.####.', '....##', '######', '#####.'],
    'И': ['##...##', '##..###', '##.####', '####.##', '###..##', '##...##', '##...##'],
    'К': ['##..##', '##.##.', '####..', '###...', '####..', '##.##.', '##..##'],
    'Л': ['..####', '.#####', '.##.##', '.##.##', '.##.##', '##..##', '##..##'],
    'М': ['##....##', '###..###', '########', '##.##.##', '##....##', '##....##', '##....##'],
    'Н': ['##..##', '##..##', '##..##', '######', '##..##', '##..##', '##..##'],
    'О': ['.####.', '######', '##..##', '##..##', '##..##', '######', '.####.'],
    'П': ['######', '######', '##..##', '##..##', '##..##', '##..##', '##..##'],
    'Р': ['#####.', '######', '##..##', '######', '#####.', '##....', '##....'],
    'С': ['.#####', '######', '##....', '##....', '##....', '######', '.#####'],
    'Т': ['######', '######', '..##..', '..##..', '..##..', '..##..', '..##..'],
    'У': ['##..##', '##..##', '##..##', '######', '.#####', '....##', '#####.'],
    'Ф': ['...##...', '.######.', '##.##.##', '##.##.##', '.######.', '...##...', '...##...'],
    'Х': ['##..##', '##..##', '.####.', '..##..', '.####.', '##..##', '##..##'],
    'Ц': ['##..##.', '##..##.', '##..##.', '##..##.', '##..##.', '#######', '.....##'],
    'Ч': ['##..##', '##..##', '##..##', '######', '.#####', '....##', '....##'],
    'Ш': ['##.##.##', '##.##.##', '##.##.##', '##.##.##', '##.##.##', '########', '########'],
    'Щ': ['##.##.##.', '##.##.##.', '##.##.##.', '##.##.##.', '##.##.##.', '#########', '.......##'],
    'Ъ': ['###....', '###....', '.##....', '.#####.', '.##..##', '.######', '.#####.'],
    'Ы': ['##.....##', '##.....##', '#####..##', '######.##', '##..##.##', '######.##', '#####..##'],
    'Ь': ['##....', '##....', '#####.', '######', '##..##', '######', '#####.'],
    'Э': ['#####.', '######', '....##', '.#####', '....##', '######', '#####.'],
    'Ю': ['##..####.', '##.######', '##.##..##', '#####..##', '##.##..##', '##.######', '##..####.'],
    'Я': ['.#####', '######', '##..##', '######', '.#####', '.##.##', '##..##'],
    'D': ['#####.', '######', '##..##', '##..##', '##..##', '######', '#####.'],
    'U': ['##..##', '##..##', '##..##', '##..##', '##..##', '######', '.####.'],
    'I': ['##', '##', '##', '##', '##', '##', '##'],
    'L': ['##....', '##....', '##....', '##....', '##....', '######', '######'],
    'G': ['.#####', '######', '##....', '##.###', '##..##', '######', '.####.'],
    'R': ['#####.', '######', '##..##', '#####.', '####..', '##.##.', '##..##'],
    'S': ['.#####', '######', '##....', '.####.', '....##', '######', '#####.'],
    'N': ['##...##', '###..##', '####.##', '##.####', '##..###', '##...##', '##...##'],
    'F': ['######', '######', '##....', '#####.', '##....', '##....', '##....'],
    'V': ['##..##', '##..##', '##..##', '##..##', '.####.', '.####.', '..##..'],
    'W': ['##....##', '##....##', '##....##', '##.##.##', '########', '###..###', '##....##'],
    'Z': ['######', '######', '...##.', '..##..', '.##...', '######', '######'],
    'J': ['....##', '....##', '....##', '....##', '##..##', '######', '.####.'],
    'Q': ['.####.', '######', '##..##', '##..##', '##.###', '######', '.#####'],
    'Y': ['##..##', '##..##', '######', '.####.', '..##..', '..##..', '..##..'],
    '0': ['.####.', '######', '##..##', '##..##', '##..##', '######', '.####.'],
    '1': ['.###', '####', '..##', '..##', '..##', '..##', '..##'],
    '2': ['#####.', '######', '....##', '.####.', '##....', '######', '######'],
    '4': ['##..##', '##..##', '##..##', '######', '######', '....##', '....##'],
    '5': ['######', '######', '##....', '#####.', '....##', '######', '#####.'],
    '6': ['.####.', '##....', '#####.', '######', '##..##', '######', '.####.'],
    '7': ['######', '######', '...##.', '..##..', '..##..', '.##...', '.##...'],
    '8': ['.####.', '##..##', '.####.', '######', '##..##', '######', '.####.'],
    '9': ['.####.', '######', '##..##', '######', '.#####', '....##', '.####.'],
    '!': ['##', '##', '##', '##', '..', '##', '##'],
    '?': ['#####.', '######', '....##', '..###.', '..##..', '......', '..##..'],
    '-': ['....', '....', '....', '####', '....', '....', '....'],
    '.': ['..', '..', '..', '..', '..', '##', '##'],
    ',': ['..', '..', '..', '..', '##', '##', '#.'],
    ':': ['..', '##', '##', '..', '##', '##', '..'],
    '+': ['......', '..##..', '..##..', '######', '..##..', '..##..', '......']
  };
  const ALIAS = { 'Ё': 'Е', 'Й': 'И', 'A': 'А', 'B': 'В', 'C': 'С', 'E': 'Е', 'H': 'Н', 'K': 'К', 'M': 'М', 'O': 'О', 'P': 'Р', 'T': 'Т', 'X': 'Х', '3': 'З' };

  const SPRITES = {
    flower: ['..PPP..', '..pPp..', 'PpCcCpP', 'PPcDcPP', 'PpCcCpP', '..pPp..', '..PPP..'],
    bud: ['.P.', 'PCP', '.P.'],
    flowerS: ['.PPP.', 'PpCpP', 'PCDCP', 'PpCpP', '.PPP.'],
    feather: ['....P', '...Pp', '..PpP', '.PpP.', 'PpP..', 'p....'],
    spark: ['..W..', '..W..', 'WWMWW', '..W..', '..W..'],
    duckling: [
      '...YYY....',
      '..YYYYY...',
      '..YYEYYOO.',
      '..YYYYYOOO',
      'Y..YYYYo..',
      'YY.YYYYY..',
      'yYYYWWYYY.',
      'yyYYYWWYY.',
      '.yyyyyyy..'
    ],
    ducklingB: [
      '...YYY....',
      '..YYYYY...',
      '..YYyYYOO.',
      '..YYYYYOOO',
      'Y..YYYYo..',
      'YY.YYYYY..',
      'yYYYWWYYY.',
      'yyYYYWWYY.',
      '.yyyyyyy..'
    ],
    ducklingQ: [
      '...YYY....',
      '..YYYYY.OO',
      '..YYEYYOO.',
      '..YYYYY...',
      'Y..YYYYOO.',
      'YY.YYYYYOO',
      'yYYYWWYYY.',
      'yyYYYWWYY.',
      '.yyyyyyy..'
    ],
    mail: ['MMMMMMM', 'MsMMMsM', 'MMsMsMM', 'MMMsMMM', 'MMMMMMM'],
  };

  const SPAL = {
    K: INK, k: '#7a4214',
    Y: '#ffd93a', y: '#f2ae1b', W: '#fff6c4', M: '#ffffff', s: '#e9dcc0',
    O: '#ff8c1a', o: '#d9620b', E: '#2a1303',
    P: '#fff6d2', p: '#ffe08a', C: '#ffa21a', c: '#ffc23d', D: '#e66f0c'
  };
  const FLOWER_PAL = {
    gold: { P: '#fff3c6', p: '#ffd768', C: '#ff9a14', c: '#ffbb35', D: '#e0650a' },
    daisy: { P: '#ffffff', p: '#f6ecd0', C: '#ffc928', c: '#ffe066', D: '#f39c12' },
    lemon: { P: '#fff27a', p: '#ffde3a', C: '#ff9f1a', c: '#ffc23d', D: '#e66f0c' },
    ghost: { P: '#e3c06a', p: '#d2a650', C: '#bf8433', c: '#c9923e', D: '#a36a24' }
  };

  const ICONS = {
    play: ['##......', '####....', '######..', '########', '########', '######..', '####....', '##......'],
    open: ['...#####', '.....###', '....####', '...###.#', '..###...', '.###....', '###.....', '##......'],
    plus: ['...##...', '...##...', '...##...', '########', '########', '...##...', '...##...', '...##...'],
    send: ['...##...', '..####..', '.######.', '########', '...##...', '...##...', '...##...', '...##...'],
    clip: ['.####...', '##..##..', '##..##..', '##.###..', '##.###..', '##.###..', '##..##..', '.####...'],
    bell: ['...##...', '..####..', '.######.', '.######.', '.######.', '########', '........', '...##...'],
    check: ['.......#', '......##', '.....###', '#...###.', '##.###..', '#####...', '.###....', '..#.....'],
    clock: ['..####..', '.##..##.', '##.#..##', '##.#..##', '##.###.#', '##....##', '.##..##.', '..####..'],
    game: ['.######.', '########', '#.##.#.#', '...#.###', '#.##.#.#', '########', '###..###', '##....##'],
    cube: ['...##...', '.######.', '##.##.##', '#.####.#', '#..##..#', '#..##..#', '##.##.##', '..####..'],
    wrench: ['.....##.', '....#..#', '....#..#', '...#####', '..###...', '.###....', '###.....', '##......'],
    ask: ['.#####..', '##...##.', '.....##.', '...###..', '...##...', '........', '...##...', '...##...'],
    chat: ['########', '#......#', '#.####.#', '#......#', '#.##...#', '########', '.##.....', '#.......'],
    fire: ['...#....', '...##...', '..###.#.', '.######.', '.##.###.', '##..####', '##...###', '.######.'],
    down: ['...##...', '...##...', '...##...', '########', '.######.', '..####..', '...##...', '########'],
    eye: ['........', '..####..', '.##..##.', '##.##.##', '##.##.##', '.##..##.', '..####..', '........'],
    spark: ['...#....', '...#....', '..###...', '#######.', '..###...', '...#..#.', '...#.###', '......#.'],
    flag: ['##......', '#####...', '#######.', '########', '#######.', '##......', '##......', '##......'],
    list: ['##.#####', '##.#####', '........', '##.#####', '##.#####', '........', '##.#####', '##.#####'],
    grid: ['###.###.', '###.###.', '###.###.', '........', '###.###.', '###.###.', '###.###.', '........'],
    feed: ['#.......', '##.####.', '#.......', '........', '#.......', '##.####.', '#.......', '........'],
    close: ['##....##', '###..###', '.######.', '..####..', '..####..', '.######.', '###..###', '##....##'],
    arrow: ['...##...', '....##..', '.....##.', '########', '########', '.....##.', '....##..', '...##...'],
    pond: ['..####..', '.#....#.', '#.##...#', '#.......', '#...##.#', '#......#', '.#....#.', '..####..'],
    heart: ['.##..##.', '########', '########', '########', '.######.', '..####..', '...##...', '........'],
    duck: ['..###...', '.#####..', '.##.####', '.#####..', '..###...', '########', '#######.', '.#####..']
  };

  const dpr = () => Math.min(2.5, window.devicePixelRatio || 1);
  const hash = (x, y, s = 0) => {
    let h = (x * 374761393 + y * 668265263 + s * 2246822519) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };

  function cellsOf(rows) {
    const out = [];
    rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== '.') out.push([x, y, r[x]]); });
    return out;
  }

  function layout(text, font, gap = 1) {
    const items = [];
    let x = 0;
    for (const raw of text.toUpperCase()) {
      if (raw === ' ') { x += font.space; continue; }
      const key = font[raw] ? raw : ALIAS[raw];
      const rows = font[key];
      if (!rows) { x += font.space; continue; }
      items.push({ ch: raw, key, x, rows, w: rows[0].length });
      x += rows[0].length + gap;
    }
    return { items, W: Math.max(1, x - gap), H: font.h };
  }

  const PERIOD = 9;
  function zoneOf(ux, uy, H) {
    const j = hash(((ux % PERIOD) + PERIOD) % PERIOD, 7) < 0.35 ? 1 : 0;
    const f = (uy + j * 0.999) / H;
    if (H <= 8) return f < 0.3 ? 0 : f < 0.52 ? 1 : f < 0.72 ? 2 : f < 0.88 ? 3 : 4;
    return f < 0.27 ? 0 : f < 0.47 ? 1 : f < 0.68 ? 2 : f < 0.84 ? 3 : 4;
  }

  const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const ZRGB = ZONES.map(z => ({ L: rgb(z.L), M: rgb(z.M), H: rgb(z.H) }));

  function makeSheet(Wu, Hu, U) {
    const x0 = -4, x1 = Wu + PERIOD + 6;
    const w = Math.ceil((x1 - x0) * U), h = Math.ceil(Hu * U);
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(w, h);
    const d = img.data;
    const span = PERIOD * U;
    const k = span / Math.SQRT2;
    for (let py = 0; py < h; py++) {
      const uy = (py + 0.5) / U;
      for (let px = 0; px < w; px++) {
        const ux = x0 + (px + 0.5) / U;
        const z = ZRGB[zoneOf(Math.floor(ux), Math.floor(uy), Hu)];
        let s = (ux + uy) / PERIOD;
        s -= Math.floor(s);
        const edges = [0, 0.46, 0.54, 1];
        const cols = [z.H, z.M, z.L];
        let band = s < 0.46 ? 0 : s < 0.54 ? 1 : 2;
        let c = cols[band];
        const lo = edges[band], hi = edges[band + 1];
        const dLo = (s - lo) * k, dHi = (hi - s) * k;
        let mix = null, a = 0;
        if (dLo < 0.5) { mix = cols[(band + 2) % 3]; a = 0.5 - dLo; }
        else if (dHi < 0.5) { mix = cols[(band + 1) % 3]; a = 0.5 - dHi; }
        const i = (py * w + px) * 4;
        if (mix) {
          d[i] = c[0] + (mix[0] - c[0]) * a; d[i + 1] = c[1] + (mix[1] - c[1]) * a; d[i + 2] = c[2] + (mix[2] - c[2]) * a;
        } else { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; }
        d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return { cv, x0 };
  }

  const R = (ctx, U, x, y, w, h) => {
    const X0 = Math.round(x * U), Y0 = Math.round(y * U);
    ctx.fillRect(X0, Y0, Math.round((x + w) * U) - X0, Math.round((y + h) * U) - Y0);
  };
  const RP = (p, U, x, y, w, h) => {
    const X0 = Math.round(x * U), Y0 = Math.round(y * U);
    p.rect(X0, Y0, Math.round((x + w) * U) - X0, Math.round((y + h) * U) - Y0);
  };

  class Glyphs {
    constructor(items, Hu, U, opts = {}) {
      this.items = items;
      this.Hu = Hu;
      this.U = U;
      this.o = opts.outline ?? 0.75;
      this.sh = opts.shadow ?? 1.3;
      this.pad = opts.pad ?? 1.5;
      this.speed = opts.speed ?? 1.15;
      this.specks = opts.specks ?? 0.075;
      this.seed = opts.seed ?? 1;
      this.W = items.reduce((m, it) => Math.max(m, it.x + it.w), 0);
      this.sheet = makeSheet(this.W, Hu, U);
    }
    prep(list, cv, override) {
      const U = this.U, o = this.o, sh = this.sh, pad = this.pad;
      const minX = Math.min(...list.map(it => it.x));
      const maxX = Math.max(...list.map(it => it.x + it.w));
      const ox = minX - pad;
      cv.width = Math.ceil((maxX - minX + pad * 2) * U);
      cv.height = Math.ceil((this.Hu + pad * 2 + sh) * U);
      const base = document.createElement('canvas');
      base.width = cv.width; base.height = cv.height;
      const b = base.getContext('2d');
      const cells = [];
      for (const it of list) {
        const rows = (override && override[it.key]) || it.rows;
        for (const [x, y, c] of cellsOf(rows)) cells.push([it.x + x, y, c]);
      }
      b.fillStyle = INK;
      for (const [x, y] of cells) R(b, U, x - ox - o, y + pad - o, 1 + o * 2, 1 + o * 2 + sh);
      b.fillStyle = STEP;
      for (const [x, y] of cells) R(b, U, x - ox, y + pad + sh * 0.8, 1, 1);
      const path = new Path2D();
      const specks = [];
      for (const [x, y] of cells) {
        RP(path, U, x - ox, y + pad, 1, 1);
        const hh = hash(x, y, this.seed);
        if (hh < this.specks) specks.push([x - ox, y + pad, hh < this.specks * 0.22 ? 2 : hh < this.specks * 0.6 ? 0 : 1, hash(x, y, 9) * 6.28]);
      }
      return { base, path, specks, ox, cv, ctx: cv.getContext('2d') };
    }
    draw(P, t) {
      const U = this.U, ctx = P.ctx;
      ctx.clearRect(0, 0, P.cv.width, P.cv.height);
      ctx.drawImage(P.base, 0, 0);
      ctx.save();
      ctx.clip(P.path);
      const span = PERIOD * U;
      const ph = ((t * this.speed * U) % span + span) % span;
      ctx.drawImage(this.sheet.cv, -(P.ox - this.sheet.x0) * U - ph, this.pad * U);
      for (const [x, y, k, p] of P.specks) {
        const a = k === 2 ? 1 : 0.55 + 0.45 * Math.sin(t * 1.7 + p);
        ctx.globalAlpha = Math.max(0, Math.min(1, a));
        ctx.fillStyle = SPECK[k];
        R(ctx, U, x, y, 1, 1);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }
  }

  function bakeSprite(rows, pal, res = 4, opts = {}) {
    const o = opts.outline ? Math.round(res * 0.75) : 0;
    const sh = opts.outline ? Math.round(res * (opts.shadow ?? 0.9)) : 0;
    const w = rows[0].length, h = rows.length;
    const cv = document.createElement('canvas');
    cv.width = w * res + o * 2;
    cv.height = h * res + o * 2 + sh;
    const ctx = cv.getContext('2d');
    if (o) {
      ctx.fillStyle = opts.ink || INK;
      rows.forEach((r, y) => { for (let x = 0; x < w; x++) if (r[x] !== '.') ctx.fillRect(x * res, y * res, res + o * 2, res + o * 2 + sh); });
    }
    rows.forEach((r, y) => {
      for (let x = 0; x < w; x++) {
        const c = r[x];
        if (c === '.') continue;
        ctx.fillStyle = pal[c] || SPAL[c] || '#f0f';
        ctx.fillRect(o + x * res, o + y * res, res, res);
      }
    });
    return cv;
  }

  const urlCache = new Map();
  function spriteURL(name, palName = 'gold', opts = {}) {
    const key = name + '|' + palName + '|' + JSON.stringify(opts);
    if (urlCache.has(key)) return urlCache.get(key);
    const pal = Object.assign({}, SPAL, FLOWER_PAL[palName] || {});
    const url = bakeSprite(SPRITES[name], pal, opts.res || 4, opts).toDataURL();
    urlCache.set(key, url);
    return url;
  }

  function iconURL(name) {
    const key = 'icon|' + name;
    if (urlCache.has(key)) return urlCache.get(key);
    const rows = ICONS[name];
    const cv = document.createElement('canvas');
    cv.width = 8; cv.height = 8;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#000';
    rows.forEach((r, y) => { for (let x = 0; x < 8; x++) if (r[x] === '#') ctx.fillRect(x, y, 1, 1); });
    const url = cv.toDataURL();
    urlCache.set(key, url);
    return url;
  }

  function icon(name, cls = '') {
    const s = document.createElement('i');
    s.className = 'ico ' + cls;
    s.style.setProperty('--ico', `url(${iconURL(name)})`);
    s.setAttribute('aria-hidden', 'true');
    return s;
  }

  function sprite(name, pal, size, opts = {}) {
    const img = new Image();
    img.src = spriteURL(name, pal, Object.assign({ outline: true }, opts));
    img.className = 'spr';
    img.alt = '';
    img.draggable = false;
    const rows = SPRITES[name];
    const res = opts.res || 4;
    const ol = opts.outline !== false;
    const o = ol ? Math.round(res * 0.75) : 0, sh = ol ? Math.round(res * (opts.shadow ?? 0.9)) : 0;
    const k = size / rows[0].length;
    img.style.width = ((rows[0].length * res + o * 2) * k / res) + 'px';
    img.style.height = ((rows.length * res + o * 2 + sh) * k / res) + 'px';
    return img;
  }

  return {
    INK, STEP, LOGO, F, SPRITES, ICONS, FLOWER_PAL, SPAL, PERIOD,
    dpr, hash, layout, cellsOf, Glyphs, bakeSprite, spriteURL, iconURL, icon, sprite
  };
})();
