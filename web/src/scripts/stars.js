/* 首页星野：淡星点 + 偶尔一颗流星
 * 原生 JS、零依赖；只在首页挂载（一层 position: fixed 的背景画布，z-index:-1）
 * 配色跟主题走（--star-rgb / --star-warm-rgb，随 html[data-style] 切换）；系统开「减弱动效」时只画一帧静态星点
 * 省电：切到后台标签页即停；DPR 封顶 2；resize 有 180ms 防抖
 * 来源：功能参考自 DanKoe双语站 stars.js，按本站 class / data-style 适配
 */
(function () {
  'use strict';

  var canvas = document.querySelector('.mc-stars');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var width = 0;
  var height = 0;
  var dpr = 1;
  var stars = [];
  var meteors = [];
  var nextMeteorAt = 0;
  var lastFrame = 0;
  var rafId = 0;
  // 默认值 = C 素笺极简（浅色）；切到 A 时由 readPalette 从 token 读深色值
  var palette = { star: '100, 98, 90', warm: '200, 69, 43' };

  function readPalette() {
    var cs = window.getComputedStyle(document.documentElement);
    var star = (cs.getPropertyValue('--star-rgb') || '').trim();
    var warm = (cs.getPropertyValue('--star-warm-rgb') || '').trim();
    if (star) palette.star = star;
    if (warm) palette.warm = warm;
  }

  function makeStars() {
    // 首屏氛围：比「几乎看不见」亮一档，但仍不抢正文
    var total = Math.min(170, Math.max(34, Math.round((width * height) / 10000)));
    stars = [];
    for (var i = 0; i < total; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.38 + Math.random() * 1.12,
        alpha: 0.24 + Math.random() * 0.46,
        phase: Math.random() * Math.PI * 2,
        speed: 0.25 + Math.random() * 0.55,
        warm: Math.random() > 0.78
      });
    }
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    makeStars();
    if (!rafId) drawStatic();
  }

  function starFill(star, alpha) {
    return 'rgba(' + (star.warm ? palette.warm : palette.star) + ', ' + alpha.toFixed(3) + ')';
  }

  function drawStars(time) {
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var twinkle = 0.68 + 0.32 * Math.sin(time * 0.001 * s.speed + s.phase);
      var alpha = s.alpha * twinkle;

      ctx.beginPath();
      ctx.fillStyle = starFill(s, alpha);
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();

      // 最大的几颗带一圈极淡光晕，让星点看起来是「亮」而不是「脏点」
      if (s.r > 1.15) {
        ctx.beginPath();
        ctx.fillStyle = starFill(s, alpha * 0.12);
        ctx.arc(s.x, s.y, s.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    drawStars(0);
  }

  function spawnMeteor() {
    if (meteors.length >= 3) return; // 最多三颗同时在飞，再多就像放烟花了

    var fromRight = Math.random() > 0.3;
    var speed = 340 + Math.random() * 200;
    var angle = (30 + Math.random() * 12) * (Math.PI / 180);
    var dirX = fromRight ? -1 : 1;

    meteors.push({
      x: fromRight ? width * (0.55 + Math.random() * 0.45) : width * Math.random() * 0.45,
      y: -20 + Math.random() * height * 0.35,
      vx: Math.cos(angle) * speed * dirX,
      vy: Math.sin(angle) * speed,
      len: 110 + Math.random() * 90,
      life: 0,
      ttl: 1.0 + Math.random() * 0.6,
      width: 1.0 + Math.random() * 0.6
    });
  }

  function drawMeteors(delta) {
    for (var i = meteors.length - 1; i >= 0; i--) {
      var m = meteors[i];
      m.life += delta;
      m.x += m.vx * delta;
      m.y += m.vy * delta;

      var progress = m.life / m.ttl;
      if (progress >= 1 || m.x < -40 || m.x > width + 40 || m.y > height + 40) {
        meteors.splice(i, 1);
        continue;
      }

      var fade = Math.sin(Math.PI * progress) * 0.82; // 峰值 82% 透明度：看得清一颗流星，但仍压得住不刺眼
      var speed = Math.sqrt(m.vx * m.vx + m.vy * m.vy) || 1;
      var tailX = m.x - (m.vx / speed) * m.len;
      var tailY = m.y - (m.vy / speed) * m.len;

      var grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
      // 拖尾别「一秒就断」：头亮，35% 处还留一半亮度，尾段才收干净
      grad.addColorStop(0, 'rgba(' + palette.star + ', ' + fade.toFixed(3) + ')');
      grad.addColorStop(0.35, 'rgba(' + palette.warm + ', ' + (fade * 0.5).toFixed(3) + ')');
      grad.addColorStop(1, 'rgba(' + palette.warm + ', 0)');

      ctx.beginPath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = m.width;
      ctx.lineCap = 'round';
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      ctx.beginPath();
      ctx.fillStyle = 'rgba(' + palette.star + ', ' + (fade * 1.1).toFixed(3) + ')';
      ctx.arc(m.x, m.y, m.width * 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function frame(time) {
    var delta = lastFrame ? Math.min(0.05, (time - lastFrame) / 1000) : 0.016;
    lastFrame = time;

    ctx.clearRect(0, 0, width, height);
    drawStars(time);
    drawMeteors(delta);

    if (time > nextMeteorAt) {
      spawnMeteor();
      // 1.8–3.4 秒一颗：抬眼就能扫到一颗，但亮度不变
      nextMeteorAt = time + 1800 + Math.random() * 1600;
    }

    rafId = window.requestAnimationFrame(frame);
  }

  function start() {
    if (reduce || rafId || document.hidden) return;
    lastFrame = 0;
    rafId = window.requestAnimationFrame(frame);
  }

  function stop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  readPalette();
  resize();
  nextMeteorAt = window.performance.now() + 800;
  start();

  var resizeTimer = 0;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 180);
  });

  // 切换风格时换一套星色（浅色 C 墨灰，深色 A 米白）
  if (window.MutationObserver) {
    new MutationObserver(function () {
      readPalette();
      if (!rafId) drawStatic();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-style'] });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });
})();
