const World = (() => {
  const H = PX.hash;
  const fill = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const px = (c, col, x, y) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), 1, 1); };

  const MINI_DUCK = ['...YY...', '..YYYEO.', 'Y..YYY..', 'YYYYYYY.', 'yYYYYYy.', '.yyyyy..'];
  const MINI_DUCK_W = ['...MM...', '..MMMEO.', 'M..MMM..', 'MMMMMMM.', 'sMMMMMs.', '.sssss..'];
  const DP = { Y: '#ffd93a', y: '#eba51a', E: '#2a1303', O: '#ff8c1a', M: '#ffffff', s: '#dfe6ea' };
  function duck(c, x, y, flip = false, white = false) {
    const rows = white ? MINI_DUCK_W : MINI_DUCK;
    rows.forEach((r, j) => {
      for (let i = 0; i < r.length; i++) {
        const ch = r[i];
        if (ch === '.') continue;
        px(c, DP[ch], flip ? x + (r.length - 1 - i) : x + i, y + j);
      }
    });
  }

  function blob(c, cx, cy, rx, ry, cols, seed, density = 1) {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) {
      for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
        const dx = (x - cx) / rx, dy = (y - cy) / ry;
        const n = H(x >> 1, y >> 1, seed) * 0.35;
        if (dx * dx + dy * dy > 1 - n * density) continue;
        const shade = dy + H(x, y, seed + 1) * 0.6 - 0.3;
        const k = shade < -0.45 ? 0 : shade < 0.05 ? 1 : shade < 0.5 ? 2 : 3;
        px(c, cols[k], x, y);
      }
    }
  }

  function canopy(c, cx, cy, r, seed, cols) {
    const n = 7;
    for (let i = 0; i < n; i++) {
      const a = H(i, seed, 3) * Math.PI * 2;
      const d = H(i, seed, 4) * r * 0.55;
      const rr = r * (0.45 + H(i, seed, 5) * 0.35);
      blob(c, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.7, rr, rr * 0.8, cols, seed + i);
    }
    blob(c, cx, cy, r * 0.75, r * 0.6, cols, seed + 99);
  }

  function birch(c, x, y0, y1, w) {
    for (let y = y0; y < y1; y++) {
      for (let i = 0; i < w; i++) {
        const mark = H(x + i, y >> 1, 77) < 0.12;
        px(c, mark ? '#4a3a2a' : i === w - 1 ? '#d8cfbc' : '#f6f1e6', x + i, y);
      }
    }
  }

  const LEAF = ['#ffe680', '#ffc61f', '#f2a012', '#cf7a0c'];
  const LEAF_FAR = ['#f9e6a0', '#f4d060', '#ecbc42', '#d8a238'];

  function leafBlocks(c, cx, cy, rx, ry, cols, seed, q = 4) {
    const bx0 = Math.floor((cx - rx) / q), bx1 = Math.ceil((cx + rx) / q);
    const by0 = Math.floor((cy - ry) / q), by1 = Math.ceil((cy + ry) / q);
    for (let by = by0; by <= by1; by++) for (let bx = bx0; bx <= bx1; bx++) {
      const x = bx * q + q / 2, y = by * q + q / 2;
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy > 1 - H(bx, by, seed) * 0.5) continue;
      const shade = dy * 0.75 - dx * 0.15 + H(bx, by, seed + 1) * 0.55 - 0.28;
      const k = shade < -0.5 ? 0 : shade < -0.02 ? 1 : shade < 0.42 ? 2 : 3;
      for (let j = 0; j < q; j++) for (let i = 0; i < q; i++) {
        const r = H(bx * q + i, by * q + j, seed + 2);
        px(c, cols[r < 0.16 ? Math.min(3, k + 1) : r > 0.88 ? Math.max(0, k - 1) : k], bx * q + i, by * q + j);
      }
    }
  }
  function crown(c, cx, cy, r, seed, cols, q = 4) {
    for (let i = 0; i < 9; i++) {
      const a = H(i, seed, 3) * Math.PI * 2;
      const d = H(i, seed, 4) * r * 0.6;
      const rr = r * (0.42 + H(i, seed, 5) * 0.3);
      leafBlocks(c, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.65, rr, rr * 0.78, cols, seed * 13 + i, q);
    }
    leafBlocks(c, cx, cy, r * 0.8, r * 0.58, cols, seed * 13 + 99, q);
  }

  function heroLayers(W = 240, Hh = 128) {
    const mk = () => { const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh; return cv; };
    const sky = mk(), far = mk(), mid = mk(), ground = mk(), front = mk();
    let c = sky.getContext('2d');
    const skyCols = ['#fff6d8', '#fff0c4', '#ffeab0', '#ffe39e', '#ffdc8c', '#ffd47c'];
    for (let y = 0; y < Hh; y++) {
      const k = Math.min(skyCols.length - 1, Math.floor((y + (H(0, y, 2) < 0.5 ? 0 : 2)) / (Hh * 0.6 / skyCols.length)));
      fill(c, skyCols[k], 0, y, W, 1);
    }
    for (let y = -18; y <= 18; y++) for (let x = -18; x <= 18; x++) {
      const d = Math.sqrt(x * x + y * y);
      if (d < 8) px(c, '#ffffff', 150 + x, 26 + y);
      else if (d < 12) px(c, '#fffbe6', 150 + x, 26 + y);
      else if (d < 18 && H(x, y, 4) < 0.55) px(c, '#fff4cc', 150 + x, 26 + y);
    }

    c = far.getContext('2d');
    for (let x = 0; x < W; x++) {
      const h1 = 60 + Math.round(Math.sin(x / 21) * 5 + Math.sin(x / 7.3) * 1.5);
      fill(c, '#ece0a0', x, h1, 1, Hh - h1);
      const h2 = 70 + Math.round(Math.sin(x / 15 + 2) * 4 + Math.cos(x / 5.1));
      fill(c, '#dcd486', x, h2, 1, Hh - h2);
    }
    for (let i = 0; i < 22; i++) {
      const x = 40 + i * 8 + H(i, 2, 1) * 6;
      const y = 54 + H(i, 3, 1) * 12;
      birch(c, Math.round(x), Math.round(y), Math.round(y + 16), 2);
      leafBlocks(c, x + 1, y - 3, 6 + H(i, 1, 1) * 4, 6, LEAF_FAR, i + 40, 3);
    }
    crown(c, 118, 22, 26, 7, LEAF_FAR, 4);
    birch(c, 116, 34, 72, 3);

    c = mid.getContext('2d');
    birch(c, 18, 24, 104, 5);
    birch(c, 46, 46, 100, 3);
    crown(c, 16, 8, 46, 11, LEAF);
    crown(c, 58, 30, 18, 12, LEAF);
    birch(c, 214, 28, 104, 5);
    crown(c, 224, 8, 42, 13, LEAF);
    crown(c, 186, 34, 16, 14, LEAF);
    for (let i = 0; i < 6; i++) {
      const x = 70 + i * 18 + H(i, 1, 30) * 10;
      leafBlocks(c, x, -2 + H(i, 2, 30) * 5, 7 + H(i, 3, 30) * 6, 6, LEAF, 300 + i, 4);
    }

    c = ground.getContext('2d');
    const gCols = ['#d4ea86', '#bcdc68', '#a2cf55', '#8cc148', '#79b23e'];
    for (let x = 0; x < W; x++) {
      const top = 86 + Math.round(Math.sin(x / 17) * 2 + Math.sin(x / 6.1) * 0.8);
      for (let y = top; y < Hh; y++) {
        const k = Math.min(gCols.length - 1, Math.floor((y - top + H(x, y, 31) * 3) / 8));
        px(c, gCols[k], x, y);
      }
    }
    const pc = [120, 104], prx = 48, pry = 11;
    for (let y = -pry; y <= pry; y++) for (let x = -prx; x <= prx; x++) {
      const d = (x * x) / (prx * prx) + (y * y) / (pry * pry);
      if (d > 1) continue;
      const col = d > 0.84 ? '#eefafd' : (y + H(x >> 2, y, 5) * 3) < -3 ? '#c4ebf6' : (y < 3 ? '#a8def0' : '#8fd2ea');
      px(c, col, pc[0] + x, pc[1] + y);
    }
    for (let i = 0; i < 16; i++) {
      const x = pc[0] - 38 + H(i, 0, 61) * 76, y = pc[1] - 6 + H(i, 1, 61) * 12;
      fill(c, '#ffffff', x, y, 3 + (i % 3), 1);
    }
    [[88, 100], [146, 107], [104, 109], [132, 97]].forEach(([x, y], i) => { fill(c, '#6fbf4a', x, y, 5, 2); fill(c, '#529e3a', x + 1, y + 2, 3, 1); if (i === 1) px(c, '#fff6d2', x + 2, y); });
    duck(c, 112, 95, false, true);
    duck(c, 124, 100, false);
    duck(c, 133, 102, false);
    duck(c, 98, 104, true, true);
    for (let i = 0; i < 520; i++) {
      const x = H(i, 1, 70) * W, y = 88 + Math.pow(H(i, 2, 70), 0.7) * (Hh - 88);
      const dx = (x - pc[0]) / (prx + 3), dy = (y - pc[1]) / (pry + 2);
      if (dx * dx + dy * dy < 1) continue;
      const r = H(i, 3, 70);
      const col = r < 0.42 ? '#ffd21f' : r < 0.7 ? '#ffffff' : r < 0.85 ? '#ffa81e' : '#fff07a';
      px(c, col, x, y);
      if (y > 110 && r < 0.6) { px(c, col, x + 1, y); px(c, col, x, y + 1); px(c, col, x + 1, y + 1); }
    }

    c = front.getContext('2d');
    const bush = (cx, cy, s) => {
      for (let i = 0; i < 26; i++) {
        const a = H(i, s, 9) * Math.PI, d = H(i, s, 8) * 22;
        leafBlocks(c, cx + Math.cos(a) * d * 1.4, cy - Math.sin(a) * d, 4 + H(i, s, 7) * 3, 3.5, ['#d6ef8a', '#a9d65a', '#86bb44', '#6aa338'], s * 50 + i, 2);
      }
      for (let i = 0; i < 10; i++) {
        const x = cx - 24 + H(i, s, 12) * 48, y = cy - 18 + H(i, s, 13) * 14;
        fill(c, i % 3 === 0 ? '#ffffff' : '#ffd21f', x, y, 3, 3);
        px(c, '#ff9a14', x + 1, y + 1);
      }
    };
    bush(10, 128, 1);
    bush(234, 126, 2);
    return { sky, far, mid, ground, front };
  }

  function cloudCanvas(seed, w = 40, h = 14) {
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const c = cv.getContext('2d');
    for (let i = 0; i < 5; i++) {
      const x = 4 + H(i, seed, 1) * (w - 16), y = 3 + H(i, seed, 2) * (h - 9);
      fill(c, '#ffffff', x, y, 8 + H(i, seed, 3) * 10, 4 + H(i, seed, 4) * 4);
    }
    fill(c, '#ffffff', 2, h - 6, w - 4, 4);
    fill(c, '#fff3cf', 3, h - 3, w - 6, 2);
    return cv;
  }

  const SKY_DAY = ['#d8f1fb', '#e3f5fc', '#eef9fd', '#f7fcfe'];

  function stepSky(c, w, h, cols, frac = 1) {
    for (let y = 0; y < h * frac; y++) fill(c, cols[Math.min(cols.length - 1, Math.floor(y / (h * frac / cols.length)))], 0, y, w, 1);
  }

  function block(c, x, y, w, h, top, face, side) {
    fill(c, face, x, y, w, h);
    fill(c, top, x, y, w, 1);
    fill(c, side, x, y + h - 1, w, 1);
    fill(c, side, x + w - 1, y, 1, h);
  }

  const covers = {
    obby(c, t, W, Hh) {
      stepSky(c, W, Hh, SKY_DAY);
      [[10, 8, 0.6], [60, 14, 0.4], [34, 4, 0.8]].forEach(([x, y, s], i) => {
        const xx = ((x + t * 3 * s) % (W + 30)) - 20;
        fill(c, '#ffffff', xx, y, 16, 3); fill(c, '#ffffff', xx + 4, y - 2, 8, 2);
      });
      fill(c, '#a9dff3', 0, Hh - 10, W, 10);
      for (let x = 0; x < W; x += 6) px(c, '#e3f6fc', x + ((t * 4) | 0) % 6, Hh - 9);
      const steps = [[4, 46, 14], [20, 40, 12], [34, 33, 11], [48, 27, 11], [62, 21, 11], [76, 15, 14]];
      steps.forEach(([x, y, w], i) => {
        const b = Math.round(Math.sin(t * 2 + i) * 0.8);
        const pal = i % 2 ? ['#fff3a8', '#ffd23a', '#e09b16'] : ['#ffffff', '#fff1c4', '#e6c27a'];
        block(c, x, y + b, w, 4, pal[0], pal[1], pal[2]);
        fill(c, 'rgba(70,40,10,0.12)', x + 1, y + b + 4, w - 1, 1);
      });
      fill(c, '#ff6b4a', 56, 30 + Math.round(Math.sin(t * 2 + 3.5) * 0.8), 3, 2);
      const fy = 15 + Math.round(Math.sin(t * 2 + 5) * 0.8);
      fill(c, '#7a4214', 86, fy - 9, 1, 9);
      fill(c, (Math.floor(t * 3) % 2) ? '#ff8c1a' : '#ffb02e', 87, fy - 9, 5, 3);
      const dy = Math.round(Math.abs(Math.sin(t * 3)) * -3);
      duck(c, 77, 9 + dy + Math.round(Math.sin(t * 2 + 5) * 0.8), false);
    },
    pets(c, t, W, Hh) {
      for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x += 1) {
        const k = H(x >> 1, y >> 1, 3);
        if (y < Hh) px(c, k < 0.15 ? '#c9e77e' : k < 0.85 ? '#b6dc69' : '#a3cf58', x, y);
      }
      const cx = 46, cy = 32;
      for (let y = -18; y <= 18; y++) for (let x = -40; x <= 40; x++) {
        const d = (x * x) / 1600 + (y * y) / 324;
        if (d > 1) continue;
        const wave = Math.sin(x * 0.4 + t * 3 + y) > 0.92;
        px(c, d > 0.86 ? '#eaf8fc' : wave ? '#d6f2fa' : y < -6 ? '#b4e4f2' : '#9dd8ec', cx + x, cy + y);
      }
      [[20, 24], [70, 40], [58, 20], [30, 42]].forEach(([x, y], i) => { fill(c, '#69b94a', x, y, 6, 3); fill(c, '#4f9a3a', x + 2, y + 1, 2, 1); });
      const ds = [[30, 26, 0], [44, 32, 1.6], [56, 28, 3.1], [38, 38, 4.2]];
      ds.forEach(([x, y, p], i) => {
        const xx = x + Math.round(Math.sin(t * 0.9 + p) * 3), yy = y + Math.round(Math.sin(t * 3 + p) * 0.6);
        duck(c, xx, yy, Math.cos(t * 0.9 + p) < 0, i === 1);
        fill(c, 'rgba(255,255,255,0.7)', xx, yy + 6, 7, 1);
      });
      fill(c, '#c99a52', 78, 44, 16, 4); fill(c, '#a87a3a', 79, 47, 14, 2);
      [[80, 39], [85, 38], [90, 40]].forEach(([x, y], i) => {
        fill(c, '#ffffff', x, y, 4, 6); fill(c, '#ffffff', x + 1, y - 1, 2, 1);
        px(c, i === 1 ? '#ffd23a' : '#7fc8e8', x + 1, y + 2); px(c, i === 1 ? '#ffd23a' : '#7fc8e8', x + 2, y + 4);
      });
      if (Math.sin(t * 2.2) > 0.6) { px(c, '#ffffff', 86, 34); px(c, '#ffffff', 85, 35); px(c, '#ffffff', 87, 35); px(c, '#ffffff', 86, 36); }
    },
    horror(c, t, W, Hh) {
      stepSky(c, W, Hh, ['#1b1f38', '#232848', '#2c3256', '#363c62']);
      for (let i = 0; i < 24; i++) if (H(i, 1, 4) < 0.8) px(c, Math.sin(t * 2 + i) > 0.3 ? '#fff6d0' : '#8a8fb0', H(i, 2, 4) * W, H(i, 3, 4) * 24);
      for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) if (x * x + y * y <= 36) px(c, (x + 2) * (x + 2) + (y - 1) * (y - 1) < 9 ? '#efe2a8' : '#fff4c4', 76 + x, 12 + y);
      const pine = (x, y, h, col) => { for (let j = 0; j < h; j++) { const w = Math.floor(j / 2) + 1; fill(c, col, x - w, y + j, w * 2 + 1, 1); } fill(c, col, x - 1, y + h, 3, 4); };
      [[8, 18, 22], [22, 24, 18], [92, 16, 24], [64, 26, 16], [40, 28, 14]].forEach(([x, y, h]) => pine(x, y, h, '#12162a'));
      fill(c, '#151a30', 0, 44, W, 16);
      const fl = 0.75 + Math.sin(t * 13) * 0.1 + Math.sin(t * 7.7) * 0.08;
      [[22, 0.1], [15, 0.14], [9, 0.2]].forEach(([r, a]) => {
        c.globalAlpha = a * fl;
        for (let j = -r; j <= r; j += 2) { const w = Math.floor(Math.sqrt(r * r - j * j) / 2) * 2; fill(c, '#ffb02e', 48 - w, 42 + j, w * 2 + 1, 2); }
      });
      c.globalAlpha = 1;
      for (let j = 0; j < 12; j++) fill(c, j < 10 ? '#e8862a' : '#b8601a', 48 - j, 36 + j, j * 2 + 1, 1);
      fill(c, '#2a1303', 47, 41, 3, 7);
      fill(c, '#ffd23a', 58, 42, 2, 3);
      c.globalAlpha = fl; fill(c, '#fff3a8', 58, 42, 1, 1); c.globalAlpha = 1;
      if ((t % 4) > 0.25) { px(c, '#fff16a', 86, 34); px(c, '#fff16a', 89, 34); }
      if (((t + 1.6) % 5) > 0.2) { px(c, '#ff6b4a', 14, 38); px(c, '#ff6b4a', 17, 38); }
    },
    race(c, t, W, Hh) {
      for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
        const s = Math.floor((x - y * 0.6 + t * 14) / 6);
        px(c, s % 2 ? '#86d0ec' : '#9ad9f0', x, y);
      }
      for (let x = 0; x < W; x++) {
        const a = 12 + Math.round(Math.sin(x / 13) * 2), b = 46 + Math.round(Math.sin(x / 11 + 1) * 2);
        fill(c, '#ffd23a', x, 0, 1, a); fill(c, ((x >> 2) % 2) ? '#ffffff' : '#ff6b4a', x, a - 2, 1, 2);
        fill(c, '#ffd23a', x, b, 1, Hh - b); fill(c, ((x >> 2) % 2) ? '#ffffff' : '#ff6b4a', x, b, 1, 2);
      }
      for (let y = 14; y < 46; y++) for (let x = 82; x < 86; x++) px(c, ((x + (y >> 1)) % 2) ? '#ffffff' : '#2a1303', x, y);
      const tub = (x, y, p) => {
        const bx = Math.round(x), by = Math.round(y);
        fill(c, '#ffffff', bx, by, 14, 5); fill(c, '#dfe6ea', bx + 1, by + 4, 12, 1); fill(c, '#ffffff', bx - 1, by, 1, 3);
        fill(c, '#c9d4dc', bx + 2, by + 5, 2, 1); fill(c, '#c9d4dc', bx + 10, by + 5, 2, 1);
        duck(c, bx + 4, by - 5, false, p);
        for (let i = 0; i < 3; i++) px(c, '#ffffff', bx - 3 - i * 2 - ((t * 20 + i) % 2), by + 3 + (i % 2));
      };
      tub(((t * 9) % 120) - 20, 20 + Math.sin(t * 3) * 0.6, false);
      tub(((t * 7 + 50) % 120) - 20, 33 + Math.sin(t * 3 + 2) * 0.6, true);
    },
    knight(c, t, W, Hh) {
      for (let y = 0; y < Hh; y++) fill(c, y < 40 ? (y % 8 < 4 ? '#fff6dc' : '#fff1cc') : '#f7e2b0', 0, y, W, 1);
      for (let x = 0; x < W; x += 8) fill(c, '#f0d79c', x, 40, 1, Hh - 40);
      for (let y = 44; y < Hh; y += 5) fill(c, '#f0d79c', 0, y, W, 1);
      for (let y = -4; y <= 4; y++) for (let x = -26; x <= 26; x++) if ((x * x) / 676 + (y * y) / 16 <= 1) px(c, y < 0 ? '#e9cf90' : '#d9b46a', 48 + x, 46 + y);
      const flip = Math.sin(t * 0.8) < 0;
      const b = Math.round(Math.sin(t * 2.4) * 1);
      const K = [
        '.....RR.......',
        '....RRR.......',
        '...SSSSS......',
        '..SSSSSSS.....',
        '..SSNNNSSOO...',
        '..SSSSSSSOOO..',
        '...SSSSSS.....',
        '..YYYYYYYY..I.',
        '.YYYYYYYYYY.I.',
        'YYYYYGGYYYY.I.',
        'YYYYYGGYYYYGGG',
        'YyYYYYYYYYY.T.',
        '.yyYYYYYYYy...',
        '..yyyyyyyy....',
        '...OO..OO.....'
      ];
      const pal = { R: '#ff6b4a', S: '#d4dde4', N: '#2a1303', O: '#ff8c1a', Y: '#ffd93a', y: '#eba51a', G: '#ffbe33', I: '#e9eef2', T: '#7a4214' };
      const ox = 34, oy = 22 + b;
      K.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.') continue; const xx = flip ? ox + (r.length - 1 - i) * 2 : ox + i * 2; fill(c, pal[ch], xx, oy + j * 2 - 6, 2, 2); } });
      if (Math.sin(t * 3) > 0.7) { px(c, '#ffffff', 70, 14); px(c, '#ffffff', 69, 15); px(c, '#ffffff', 71, 15); px(c, '#ffffff', 70, 16); }
    },
    island(c, t, W, Hh) {
      stepSky(c, W, Hh, SKY_DAY, 0.45);
      for (let y = Math.floor(Hh * 0.45); y < Hh; y++) for (let x = 0; x < W; x++) {
        const w = Math.sin(x * 0.35 + t * 2 + y * 0.9) > 0.88;
        px(c, w ? '#d4f1fa' : y < Hh * 0.6 ? '#7fd0ec' : '#62c0e2', x, y);
      }
      for (let y = -7; y <= 7; y++) for (let x = -26; x <= 26; x++) if ((x * x) / 676 + (y * y) / 49 <= 1 && y > -5) px(c, y < -1 ? '#ffe9a8' : '#ffd77a', 48 + x, 40 + y);
      for (let j = 0; j < 18; j++) fill(c, j % 3 ? '#a9743d' : '#8a5a2b', 52 + Math.round(Math.sin(j / 6) * 2), 18 + j, 2, 1);
      [[-1, 0], [1, 0], [-1, 1], [1, 1], [0, -1]].forEach(([dx, dy], i) => {
        for (let k = 0; k < 9; k++) fill(c, k % 2 ? '#5fb84a' : '#4fa63c', 53 + dx * k, 17 + dy * 2 + Math.round(k * k * 0.06 * (dy + 1)), 2, 2);
      });
      fill(c, '#8a5a2b', 32, 33, 10, 6); fill(c, '#a9743d', 32, 31, 10, 3); fill(c, '#ffd23a', 36, 34, 2, 2);
      if (Math.sin(t * 2.6) > 0.5) px(c, '#ffffff', 37, 30);
      duck(c, 70 + Math.round(Math.sin(t) * 2), 44 + Math.round(Math.sin(t * 3) * 0.6), true);
    },
    bakery(c, t, W, Hh) {
      for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) px(c, ((x >> 3) + (y >> 3)) % 2 ? '#fff0d0' : '#ffe8bd', x, y);
      [14, 30].forEach(y => { fill(c, '#a9743d', 6, y, 84, 3); fill(c, '#7a5128', 6, y + 3, 84, 1); });
      const loaf = (x, y) => { fill(c, '#e8a24a', x, y, 10, 4); fill(c, '#f6c272', x + 1, y - 1, 8, 1); fill(c, '#c97a2a', x + 2, y + 1, 1, 2); fill(c, '#c97a2a', x + 5, y + 1, 1, 2); };
      const crois = (x, y) => { fill(c, '#f2b45a', x, y + 1, 9, 3); fill(c, '#e08f32', x + 2, y, 5, 4); fill(c, '#fbd28a', x + 3, y, 3, 1); };
      loaf(10, 10); crois(24, 10); loaf(38, 10); crois(54, 10); loaf(70, 10);
      crois(12, 26); loaf(28, 26); crois(46, 26); loaf(60, 26);
      fill(c, '#ffffff', 74, 22, 12, 8); fill(c, '#ff9ab0', 74, 22, 12, 2); fill(c, '#ff6b4a', 79, 20, 2, 2);
      fill(c, '#c99a52', 0, 42, W, Hh - 42); fill(c, '#a87a3a', 0, 42, W, 2);
      for (let i = 0; i < 3; i++) {
        const k = (t * 6 + i * 4) % 12;
        c.globalAlpha = 1 - k / 12;
        px(c, '#ffffff', 16 + i * 30 + Math.round(Math.sin(k + i) * 1.4), 8 - k * 0.6);
        c.globalAlpha = 1;
      }
      duck(c, 42 + Math.round(Math.sin(t * 1.4) * 10), 36, Math.cos(t * 1.4) < 0);
    }
  };

  function cover(kind, W = 96, Hh = 56) {
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = Hh;
    const c = cv.getContext('2d');
    const fn = covers[kind] || covers.obby;
    return { cv, draw: (t) => { c.clearRect(0, 0, W, Hh); fn(c, t, W, Hh); } };
  }

  function meadow(cv, t, state) {
    const c = cv.getContext('2d');
    const W = cv.width, Hh = cv.height;
    c.clearRect(0, 0, W, Hh);
    if (!state.base) {
      const b = document.createElement('canvas');
      b.width = W; b.height = Hh;
      const g = b.getContext('2d');
      for (let x = 0; x < W; x++) {
        const top = 10 + Math.round(Math.sin(x / 9) * 1.5 + H(x >> 1, 1, 3) * 1.4);
        for (let y = top; y < Hh; y++) {
          const k = (y - top + H(x, y, 4) * 2) / 4;
          g.fillStyle = k < 1 ? '#c9e77e' : k < 2.5 ? '#ace05f' : k < 4.5 ? '#94cc4e' : '#83bd44';
          g.fillRect(x, y, 1, 1);
        }
        if (H(x, 7, 5) < 0.35) { g.fillStyle = '#9fd457'; g.fillRect(x, top - 1 - (H(x, 8, 5) < 0.4 ? 1 : 0), 1, 2); }
      }
      for (let i = 0; i < W / 3; i++) {
        const x = H(i, 1, 9) * W, y = 13 + H(i, 2, 9) * (Hh - 14), r = H(i, 3, 9);
        g.fillStyle = r < 0.45 ? '#ffd52e' : r < 0.75 ? '#ffffff' : '#ffb02e';
        g.fillRect(Math.round(x), Math.round(y), 1, 1);
      }
      state.base = b;
    }
    c.drawImage(state.base, 0, 0);
    const n = 4, speed = 7, span = W + 60;
    const head = ((t * speed) % span) - 30;
    for (let i = 0; i < n; i++) {
      const x = head - i * 11;
      const hop = Math.round(Math.abs(Math.sin(t * 7 + i)) * -1.5);
      duck(c, Math.round(x), 4 + hop + (i ? 1 : 0), false, i === 0);
    }
  }

  return { heroLayers, cloudCanvas, cover, meadow, duck };
})();
