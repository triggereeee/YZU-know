/* 开屏页油画风江景（分层 + 江水流动）
   图层：sky 远天远山 → mid 两岸樱花与拱桥 → water 江水（横向流动）→ boat 江舟（轻微起伏）
   每层独立画布，互不糊在一起；江水用预渲染图案循环平移，开销只有一次 drawImage。 */
(function () {
  var art = document.querySelector('.art');
  if (!art) return;
  var skyC = document.getElementById('ry-sky');
  var midC = document.getElementById('ry-mid');
  var cloudC = document.getElementById('ry-cloud');
  var waterC = document.getElementById('ry-water');
  var boatC = document.getElementById('ry-boat');
  if (!skyC || !waterC) return;

  var W = 1440, H = 480;
  var HOR = 262;            // 地平线
  var seed = 20261201;
  function rnd() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
  function range(a, b) { return a + rnd() * (b - a); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function jitter(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.max(0, Math.min(255, (n >> 16) + range(-amt, amt)));
    var g = Math.max(0, Math.min(255, ((n >> 8) & 255) + range(-amt, amt)));
    var b = Math.max(0, Math.min(255, (n & 255) + range(-amt, amt)));
    return 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
  }
  // 一笔：控制点由外部给定，便于同一条笔触在循环边界处按整幅宽度复制
  function dabAt(ctx, x, y, len, w, ang, color, alpha, ctl) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(-len / 2, 0);
    ctx.quadraticCurveTo(0, ctl, len / 2, 0);
    ctx.lineWidth = w;
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.stroke();
    ctx.restore();
  }

  function dab(ctx, x, y, len, w, ang, color, alpha) {
    dabAt(ctx, x, y, len, w, ang, color, alpha, (rnd() - 0.5) * w);
  }

  // 跨越左右边界的笔触在另一侧补一笔完全相同的形状，接缝处才能对上
  function wrappedDab(ctx, x, y, len, w, ang, color, alpha, ctl, wrap) {
    dabAt(ctx, x, y, len, w, ang, color, alpha, ctl);
    if (!wrap) return;
    if (x - len / 2 < 0) dabAt(ctx, x + wrap, y, len, w, ang, color, alpha, ctl);
    if (x + len / 2 > wrap) dabAt(ctx, x - wrap, y, len, w, ang, color, alpha, ctl);
  }
  function field(ctx, n, x0, x1, y0, y1, palette, o) {
    o = o || {};
    for (var i = 0; i < n; i++) {
      var len = range(o.minLen || 26, o.maxLen || 82);
      var w = range(o.minW || 8, o.maxW || 20);
      wrappedDab(ctx, range(x0, x1), range(y0, y1), len, w,
        (o.angle || 0) + range(-(o.spread || 0.12), o.spread || 0.12),
        jitter(pick(palette), o.jitter || 14), range(o.minA || 0.3, o.maxA || 0.7),
        (rnd() - 0.5) * w, o.wrap || 0);
    }
  }

  /* ---------------- 远天、云、远山 ---------------- */
  function paintSky(ctx) {
    seed = 20261201;
    var sky = ctx.createLinearGradient(0, 0, 0, HOR + 8);
    sky.addColorStop(0, '#4f9ad2');
    sky.addColorStop(0.52, '#a8cde5');
    sky.addColorStop(1, '#f2e4cf');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, HOR + 8);
    field(ctx, 380, -40, W + 40, 0, HOR - 80, ['#4f95cc', '#6fb0d9', '#93c4e2', '#c4dcec'],
      { angle: 0.03, spread: 0.08, minLen: 70, maxLen: 160, minW: 14, maxW: 26, minA: 0.2, maxA: 0.5, jitter: 14 });
    field(ctx, 200, -40, W + 40, HOR - 110, HOR - 4, ['#f3e6d2', '#e9d3b4'],
      { angle: 0.02, spread: 0.06, minLen: 80, maxLen: 180, minW: 14, maxW: 24, minA: 0.18, maxA: 0.4, jitter: 10 });

    // 云：块面清楚，不糊成一片
    for (var c = 0; c < 4; c++) {
      var cx = range(160, 1280), cy = range(40, 128);
      for (var k = 0; k < 46; k++) {
        dab(ctx, cx + range(-96, 96), cy + range(-16, 16), range(44, 96), range(12, 20), 0, jitter('#f9f4ea', 8), range(0.3, 0.6));
      }
    }

    // 远山（低对比、偏冷）
    var hill = ctx.createLinearGradient(0, HOR - 58, 0, HOR + 6);
    hill.addColorStop(0, '#6f96b6');
    hill.addColorStop(1, '#4f7797');
    ctx.fillStyle = hill;
    ctx.beginPath();
    ctx.moveTo(0, HOR - 6);
    for (var x = 0; x <= W; x += 30) {
      ctx.lineTo(x, HOR - 40 + Math.sin(x / 210) * 16 + Math.sin(x / 76) * 5);
    }
    ctx.lineTo(W, HOR + 8);
    ctx.lineTo(0, HOR + 8);
    ctx.closePath();
    ctx.fill();

    // 地平线薄雾：把远景与中景分开
    var haze = ctx.createLinearGradient(0, HOR - 26, 0, HOR + 10);
    haze.addColorStop(0, 'rgba(240, 236, 226, 0)');
    haze.addColorStop(0.6, 'rgba(240, 236, 226, 0.38)');
    haze.addColorStop(1, 'rgba(240, 236, 226, 0.7)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, HOR - 26, W, 36);
  }

  /* ---------------- 两岸樱花、拱桥 ---------------- */
  function paintMid(ctx) {
    seed = 771;
    function bank(x0, x1, dir) {
      var g = ctx.createLinearGradient(0, HOR - 24, 0, HOR + 26);
      g.addColorStop(0, '#6f8f7a');
      g.addColorStop(1, '#2f4a3d');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x0, HOR + 26);
      ctx.lineTo(x0, HOR - 6);
      for (var i = 0; i <= 12; i++) {
        ctx.lineTo(x0 + (x1 - x0) * i / 12, HOR - 6 + Math.sin(i * 1.1 + dir) * 4);
      }
      ctx.lineTo(x1, HOR + 26);
      ctx.closePath();
      ctx.fill();
      // 岸线：一条实边，让岸与水分开
      ctx.strokeStyle = '#23392f';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x0, HOR + 1);
      for (var j = 0; j <= 12; j++) {
        ctx.lineTo(x0 + (x1 - x0) * j / 12, HOR - 3 + Math.sin(j * 1.1 + dir) * 4);
      }
      ctx.stroke();

      for (var t = 0; t < 3; t++) {
        var tx = x0 + (x1 - x0) * (0.18 + t * 0.32);
        ctx.strokeStyle = '#2a3a30';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(tx, HOR + 10);
        ctx.quadraticCurveTo(tx + 8 * dir, HOR - 40, tx - 6 * dir, HOR - 84);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(tx + 2, HOR - 44);
        ctx.lineTo(tx + 30 * dir, HOR - 66);
        ctx.stroke();

        // 花团：先铺深色，再压亮粉，最后点亮白，层次就出来了
        // 花团：暗底 → 花瓣 → 高光，小块叠出细碎层次
        for (var b = 0; b < 250; b++) {
          dab(ctx, tx + range(-112, 112), range(HOR - 124, HOR - 26), range(10, 22), range(6, 10),
            range(0, 3.1), jitter(pick(['#c9758d', '#b85f78']), 8), range(0.5, 0.8));
        }
        for (var b2 = 0; b2 < 300; b2++) {
          dab(ctx, tx + range(-108, 108), range(HOR - 120, HOR - 30), range(8, 18), range(5, 9),
            range(0, 3.1), jitter(pick(['#e8a8ba', '#f2c3cf', '#f7dbe2']), 6), range(0.6, 0.92));
        }
        for (var b3 = 0; b3 < 180; b3++) {
          dab(ctx, tx + range(-100, 100), range(HOR - 116, HOR - 36), range(5, 12), range(3, 6),
            range(0, 3.1), jitter('#fdf3f5', 4), range(0.6, 0.95));
        }
        // 零星花瓣：小点，拉开颗粒感
        for (var b4 = 0; b4 < 110; b4++) {
          ctx.globalAlpha = range(0.45, 0.9);
          ctx.fillStyle = jitter(pick(['#fbe6ea', '#f8dbe2']), 5);
          ctx.beginPath();
          ctx.ellipse(tx + range(-106, 106), range(HOR - 118, HOR - 34), range(1.4, 3.2), range(1.1, 2.4), range(0, 3), 0, 6.3);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    }
    bank(-40, 300, 1);
    bank(1160, 1480, -1);

    // 拱桥：实剪影 + 空气桥洞
    ctx.fillStyle = '#4b6f8c';
    ctx.beginPath();
    ctx.moveTo(770, HOR - 16);
    ctx.quadraticCurveTo(900, HOR - 104, 1030, HOR - 16);
    ctx.lineTo(1030, HOR - 8);
    ctx.quadraticCurveTo(900, HOR - 78, 770, HOR - 8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#35546c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(758, HOR - 12);
    ctx.lineTo(1042, HOR - 12);
    ctx.stroke();
    ctx.fillStyle = '#3d5d76';
    for (var p = 0; p < 4; p++) ctx.fillRect(796 + p * 80, HOR - 10, 8, 22);
    for (var q = 0; q < 9; q++) ctx.fillRect(774 + q * 34, HOR - 36 - Math.abs(4 - q) * 5, 4, 20);
    // 桥面高光
    ctx.strokeStyle = 'rgba(214, 228, 236, 0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(772, HOR - 18);
    ctx.quadraticCurveTo(900, HOR - 104, 1028, HOR - 18);
    ctx.stroke();
  }

  /* ---------------- 江水（预渲染图案，循环平移） ---------------- */
  function buildWater() {
    var h = H - HOR;
    var cv = document.createElement('canvas');
    cv.width = W;
    cv.height = h;
    var ctx = cv.getContext('2d');
    seed = 4451;

    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#4183ac');
    g.addColorStop(0.35, '#2c6488');
    g.addColorStop(1, '#1b4564');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, h);

    // 远水：细而淡
    field(ctx, 110, -60, W + 60, 4, 70, ['#79aecb', '#93c0d8', '#4b86ab'],
      { angle: 0, spread: 0.03, minLen: 90, maxLen: 190, minW: 3, maxW: 6, minA: 0.16, maxA: 0.34, jitter: 8, wrap: W });
    // 中水
    field(ctx, 110, -60, W + 60, 60, 140, ['#5e9dbf', '#3f7ea8', '#7fb0cb'],
      { angle: 0, spread: 0.04, minLen: 110, maxLen: 240, minW: 7, maxW: 13, minA: 0.22, maxA: 0.44, jitter: 10, wrap: W });
    // 近水：厚、深
    field(ctx, 80, -60, W + 60, 140, h - 4, ['#2a5e83', '#1f4a6a', '#3b7ba6'],
      { angle: 0, spread: 0.05, minLen: 140, maxLen: 300, minW: 14, maxW: 26, minA: 0.28, maxA: 0.55, jitter: 10, wrap: W });
    // 水面天光
    field(ctx, 120, -60, W + 60, 20, 150, ['#cfe3ea', '#a9cfe0'],
      { angle: 0, spread: 0.03, minLen: 40, maxLen: 120, minW: 2, maxW: 5, minA: 0.15, maxA: 0.35, jitter: 8, wrap: W });

    // 让图案左右无缝：越界的笔触在另一侧补一笔
    var wrap = cv.getContext('2d');
    return cv;
  }

  /* ---------------- 江舟 ---------------- */
  function paintBoat(ctx) {
    seed = 991;
    var bx = 700, by = HOR + 62;
    // 船影
    for (var r = 0; r < 70; r++) {
      dab(ctx, bx + range(-52, 52), by + range(10, 34), range(20, 54), range(4, 10), 0, jitter('#123853', 8), range(0.3, 0.6));
    }
    // 船身
    ctx.beginPath();
    ctx.moveTo(bx - 68, by);
    ctx.quadraticCurveTo(bx, by + 18, bx + 72, by - 6);
    ctx.quadraticCurveTo(bx + 44, by + 34, bx, by + 36);
    ctx.quadraticCurveTo(bx - 48, by + 32, bx - 68, by);
    ctx.closePath();
    ctx.fillStyle = '#2b1a12';
    ctx.fill();
    ctx.strokeStyle = '#a2704a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(bx - 66, by + 1);
    ctx.quadraticCurveTo(bx, by + 17, bx + 70, by - 5);
    ctx.stroke();
    // 桅
    ctx.strokeStyle = '#2d1c12';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(bx + 6, by + 4);
    ctx.lineTo(bx + 6, by - 108);
    ctx.stroke();
    // 帆
    ctx.beginPath();
    ctx.moveTo(bx + 10, by - 102);
    ctx.quadraticCurveTo(bx + 82, by - 86, bx + 74, by - 28);
    ctx.lineTo(bx + 12, by - 22);
    ctx.closePath();
    ctx.fillStyle = '#ecd9b8';
    ctx.fill();
    ctx.strokeStyle = '#8b6a48';
    ctx.lineWidth = 4;
    for (var s = 0; s < 4; s++) {
      var yy = by - 92 + s * 18;
      ctx.beginPath();
      ctx.moveTo(bx + 11, yy);
      ctx.lineTo(bx + 74 - s, yy + 2);
      ctx.stroke();
    }
    // 帆的亮部
    ctx.fillStyle = 'rgba(255, 249, 235, 0.55)';
    ctx.beginPath();
    ctx.moveTo(bx + 16, by - 96);
    ctx.quadraticCurveTo(bx + 52, by - 84, bx + 50, by - 40);
    ctx.lineTo(bx + 22, by - 36);
    ctx.closePath();
    ctx.fill();
    // 旗
    ctx.fillStyle = '#b4402f';
    ctx.beginPath();
    ctx.moveTo(bx + 6, by - 108);
    ctx.lineTo(bx + 34, by - 100);
    ctx.lineTo(bx + 6, by - 92);
    ctx.closePath();
    ctx.fill();
  }

  var waterPattern = null, waterOffset = 0, cloudPattern = null, cloudOffset = 0, last = 0, raf = 0, running = false;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SPEED = 9; // px/s

  // 宽屏按宽度铺满（多出的高度变成天空）；窄屏按高度铺满（裁两侧）
  function fitOf(c) {
    var sw = c.width / W;
    var sc = Math.max(c.width / W, c.height / H);
    if (c.width / c.height >= 2.2) return { s: sw, ty: c.height - H * sw, tx: 0 };
    return { s: sc, ty: (c.height - H * sc) / 2, tx: (c.width - W * sc) / 2 };
  }

  function sizeCanvas(c) {
    var rect = c.getBoundingClientRect();
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.max(1, Math.round(rect.width * dpr));
    c.height = Math.max(1, Math.round(rect.height * dpr));
    var f = fitOf(c);
    var ctx = c.getContext('2d');
    ctx.setTransform(f.s, 0, 0, f.s, f.tx, f.ty);
    return { ctx: ctx, s: f.s, ty: f.ty, tx: f.tx };
  }

  function drawStatic() {
    var fit = sizeCanvas(skyC);
    var ctx = fit.ctx;
    ctx.fillStyle = '#4f9ad2';
    ctx.fillRect(0, -fit.ty / fit.s, W, (skyC.height) / fit.s + 2);
    paintSky(ctx);
    if (midC) { paintMid(sizeCanvas(midC).ctx); }
    if (boatC) { paintBoat(sizeCanvas(boatC).ctx); }
    waterPattern = buildWater();
    cloudPattern = buildClouds();
    sizeCanvas(waterC);
    sizeCanvas(cloudC);
    drawWater(0);
    drawClouds(0);
  }

  function drawWater(offset) {
    var ctx = waterC.getContext('2d');
    var Wc = waterC.width, Hc = waterC.height;
    var f = fitOf(waterC);
    var s = f.s, ty = f.ty, tx = f.tx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, Wc, Hc);
    var off = (offset % W) * s;
    var wW = W * s;
    var waterTop = ty + HOR * s;
    var waterH = (H - HOR) * s;
    ctx.drawImage(waterPattern, tx - off, waterTop, wW, waterH);
    ctx.drawImage(waterPattern, tx - off + wW, waterTop, wW, waterH);
  }

  /* ---------------- 云（同样循环平移，速度更慢） ---------------- */
  function buildClouds() {
    var cv = document.createElement('canvas');
    cv.width = W;
    cv.height = HOR;
    var c = cv.getContext('2d');
    seed = 313;
    var centers = [[180, 88], [520, 62], [860, 104], [1180, 74], [1400, 96]];
    centers.forEach(function (p) {
      var cx = p[0], cy = p[1];
      for (var i = 0; i < 46; i++) {
        var ang = range(0, 6.283), ra = Math.pow(rnd(), 0.7);
        var x = cx + Math.cos(ang) * ra * 92;
        var y = cy + Math.sin(ang) * ra * 30;
        var len = range(28, 62), w = range(9, 17);
        var col = jitter('#fbf7ee', 6), a = range(0.45, 0.78);
        wrappedDab(c, x, y, len, w, range(-0.15, 0.15), col, a, (rnd() - 0.5) * w, W);
      }
    });
    return cv;
  }

  function drawClouds(offset) {
    if (!cloudC) return;
    var ctx = cloudC.getContext('2d');
    var Wc = cloudC.width, Hc = cloudC.height;
    var f = fitOf(cloudC);
    var s = f.s, ty = f.ty, tx = f.tx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, Wc, Hc);
    var off = (offset % W) * s;
    var cW = W * s;
    var cTop = ty;
    var cH = HOR * s;
    ctx.drawImage(cloudPattern, tx - off, cTop, cW, cH);
    ctx.drawImage(cloudPattern, tx - off + cW, cTop, cW, cH);
  }

  function tick(now) {
    if (!last) last = now;
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduced) {
      waterOffset = (waterOffset + SPEED * dt) % W;
      cloudOffset = (cloudOffset + 3.2 * dt) % W;
      drawWater(waterOffset);
      drawClouds(cloudOffset);
    }
    if (running) raf = requestAnimationFrame(tick);
  }

  function start() { if (running) return; running = true; last = 0; raf = requestAnimationFrame(tick); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  drawStatic();
  if (!reduced) start();
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
    }, { threshold: 0.05 }).observe(art);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else if (!reduced) start();
  });

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { drawStatic(); }, 200);
  });

  /* ---------------- 入场：小船加速冲出画面，船尾激起水花 ---------------- */
  var splashC = document.getElementById('ry-splash');

  function sizeSplash() {
    if (!splashC) return null;
    var rect = splashC.getBoundingClientRect();
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    splashC.width = Math.max(1, Math.round(rect.width * dpr));
    splashC.height = Math.max(1, Math.round(rect.height * dpr));
    var ctx = splashC.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    return { ctx: ctx, dpr: splashC.width / Math.max(1, rect.width) };
  }

  window.yzuExit = function (onDone, freezeMs) {
    if (!boatC) { if (onDone) onDone(); return; }
    boatC.classList.add('sailing');
    var fit = fitOf(boatC);
    var rect = boatC.getBoundingClientRect();
    var dpr = boatC.width / Math.max(1, rect.width);
    var hullX = fit.tx + 700 * fit.s;          // 船体在设备像素里的横向位置
    var hullY = fit.ty + (HOR + 62) * fit.s;   // 吃水线
    var sp = sizeSplash();
    var parts = [];
    var x = 0, v = 0, last = performance.now(), finished = false;

    function step(dt) {
      v += 1500 * dt;                          // 迎风加速
      x += v * dt;
      boatC.style.transform = 'translate3d(' + x + 'px,' +
        (-Math.min(9, v * 0.006)) + 'px,0) rotate(' +
        (-Math.min(8, v * 0.004)) + 'deg)';

      var n = Math.min(6, 1 + Math.round(v / 260));
      for (var i = 0; i < n; i++) {
        parts.push({
          x: hullX + x * dpr - 34 * dpr + (rnd() - 0.5) * 46 * dpr,
          y: hullY + (rnd() - 0.5) * 12 * dpr,
          vx: -(120 + rnd() * 240) * dpr,
          vy: -(70 + rnd() * 210) * dpr,
          life: 0.45 + rnd() * 0.4,
          age: 0,
          r: (2 + rnd() * 4.5) * dpr
        });
      }
      for (var j = parts.length - 1; j >= 0; j--) {
        var q = parts[j];
        q.age += dt;
        if (q.age > q.life) { parts.splice(j, 1); continue; }
        q.vy += 900 * dpr * dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
      }
      if (sp) {
        var c = sp.ctx;
        c.clearRect(0, 0, splashC.width, splashC.height);
        for (var k = 0; k < parts.length; k++) {
          var q2 = parts[k];
          var f = 1 - q2.age / q2.life;
          c.globalAlpha = f * 0.85;
          c.fillStyle = f > 0.6 ? '#f4f9fc' : '#b9d8e8';
          c.beginPath();
          c.ellipse(q2.x, q2.y, q2.r * f, q2.r * f * 0.78, 0, 0, 6.3);
          c.fill();
        }
        c.globalAlpha = 1;
      }
      return x;
    }

    if (freezeMs) {                        // 调试用：按固定步长把动画推进到指定时刻
      var elapsed = 0;
      while (elapsed < freezeMs) { step(1 / 60); elapsed += 1000 / 60; }
      return;
    }

    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      var px = step(dt);
      if (px < window.innerWidth + 320) {
        requestAnimationFrame(frame);
      } else if (!finished) {
        finished = true;
        if (onDone) onDone();
      }
    }
    requestAnimationFrame(frame);
  };
})();
