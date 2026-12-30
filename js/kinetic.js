/* Chữ chuyển động theo cuộn: cất cánh, khẩu hiệu và cánh dù, cửa sổ Nha Trang, độ cao. */
(function () {
  const kt = $('#kt'), still = calm.matches;
  const embedded = document.documentElement.classList.contains('xem');
  const a1 = $('.a1', kt), a2 = $('.a2', kt), a3 = $('.a3', kt), a4 = $('.a4', kt);
  const video = $('video', a3), rig = $('.rig', a2), wing = $('.wing', a2), pilot = $('.pilot', a2), canopy = $('.canopy', a2);
  const hole = $('.hole', a3), cover = $('.cover', a3);
  const clamp = v => Math.max(0, Math.min(1, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const out = t => 1 - Math.pow(1 - t, 3);
  const both = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const mix = (a, b, t) => a + (b - a) * t;

  /* ---------- dựng chữ ---------- */
  const first = [];
  $$('.row', a1).forEach(row => {
    const text = row.textContent.normalize('NFC');
    row.textContent = '';
    for (const c of text) { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; row.append(s); first.push({el: s}); }
  });
  const slogan = 'EVERYONE CAN FLY';
  const second = [...slogan].map((c, i) => {
    const el = document.createElement('span');
    el.textContent = c;
    if (i === 0 || i === 13) el.className = 'or';        // chữ E và F màu cam như khẩu hiệu
    wing.append(el);
    return {el, gap: c === ' '};
  });
  const cords = Array.from({length: 18}, () => {           // mỗi bên 6 dây trên, 3 dây dưới
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('pathLength', '1'); $('.cords', a2).append(p); return p;
  });

  /* ---------- cánh dù: lưỡi cong mảnh, nhọn hai đầu ---------- */
  const polar = (a, r) => [arc.px + r * Math.sin(a), arc.cy - r * Math.cos(a)];
  const thick = (a, ext) => arc.T * Math.pow(Math.max(0, 1 - Math.pow(a / ext, 2)), .8);
  const line = pts => pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('');
  const steps = (from, to) => Array.from({length: 61}, (_, i) => from + (to - from) * i / 60);
  const blade = ext => line([
    ...steps(-ext, ext).map(a => polar(a, arc.Rw + thick(a, ext) / 2)),
    ...steps(ext, -ext).map(a => polar(a, arc.Rw - thick(a, ext) / 2))]) + 'Z';

  /* ---------- đo theo kích thước màn hình ---------- */
  let W = 0, H = 0, arc = {}, zoom = {};
  function measure() {
    const stage = $('.kt-stage', kt);
    W = stage.clientWidth; H = still ? Math.max(520, innerHeight) : stage.clientHeight;

    const tallTitle = H >= W;
    $('.title', a1).style.fontSize = (tallTitle ? Math.min(W * .74 / 3.4, H * .13) : Math.min(W * .78 / 6.4, H * .2)) + 'px';
    first.forEach(l => { l.el.style.transform = 'none'; });
    const base = a1.getBoundingClientRect();
    first.forEach(l => { const r = l.el.getBoundingClientRect(); l.dx = r.left - base.left + r.width / 2 - W / 2; });

    /* đo cả câu bằng canvas để giữ khoảng cách từng cặp chữ, cộng thêm khoảng giãn */
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.font = '500 100px Inter';
    const gap = 22, at = i => ctx.measureText(slogan.slice(0, i)).width + i * gap;
    const sum = at(slogan.length) - gap;
    const fs = Math.min(W * .86 / (sum / 100), H * .055);
    const length = sum * fs / 100, R = length / 1.5, Rw = R - fs * 1.15;
    const ph = Math.max(40, Math.min(76, H * .075)), s = ph / 100;
    const top = Math.max(108 + fs, (H - R * 1.2 - ph) / 2);
    const py = Math.min(top + R * 1.2, H - 66 - ph);
    arc = {fs, R, Rw, A: .98, T: fs * .36, s, px: W / 2, cy: top + R, py, k: -1};
    second.forEach((l, i) => {
      const mid = (at(i) + at(i + 1) - gap) / 2 * fs / 100;
      l.el.style.fontSize = fs + 'px'; l.el.style.transform = 'none';
      Object.assign(l, {a: (mid - length / 2) / R, w: l.el.offsetWidth});
    });
    let n = 0;
    [-1, 1].forEach(side => {
      const riser = [arc.px + side * 14 * s, py];
      const hold = [.06, .2, .36, .52, .68, .84].map(a => polar(side * a, Rw - thick(a, arc.A) / 2));
      for (let g = 0; g < 3; g++) {
        const [p1, p2] = [hold[g * 2], hold[g * 2 + 1]];
        const node = [0, 1].map(d => mix((p1[d] + p2[d]) / 2, riser[d], .56));
        cords[n++].setAttribute('d', line([p1, node]));
        cords[n++].setAttribute('d', line([p2, node]));
        cords[n++].setAttribute('d', line([node, riser]));
      }
    });

    /* cửa sổ chữ: màn dọc xếp hai dòng */
    const tall = H > W * 1.1;
    const lines = tall ? ['NHA', 'TRANG'] : ['NHA TRANG'];
    let size = tall ? Math.min(W * .27, H * .17) : Math.min(W * .15, H * .28);
    hole.innerHTML = lines.map((t, i) => `<text x="${W / 2}" y="${H / 2 + size * .36 + (i - (lines.length - 1) / 2) * size}" font-size="${size}">${t}</text>`).join('');
    const widest = Math.max(...[...hole.children].map(t => t.getComputedTextLength()));
    if (widest > W * .88) {
      size *= W * .88 / widest;
      [...hole.children].forEach((t, i) => { t.setAttribute('font-size', size); t.setAttribute('y', H / 2 + size * .36 + (i - (lines.length - 1) / 2) * size); });
    }
    [cover, $('.keep', a3), $('#ktMask')].forEach(r => { r.setAttribute('x', 0); r.setAttribute('y', 0); r.setAttribute('width', W); r.setAttribute('height', H); });
    /* phóng vào thân chữ T để khung video mở ra hết màn hình */
    const word = hole.lastElementChild, t = word.textContent.indexOf('T');
    const e = word.getExtentOfChar(t), ox = e.x + e.width / 2, oy = +word.getAttribute('y') - size * .32;
    zoom = {ox, oy, max: 1.2 * Math.max(Math.max(ox, W - ox) / (size * .07), Math.max(oy, H - oy) / (size * .3))};
  }

  /* ---------- bốn cảnh, mỗi cảnh nhận tiến độ chung p ---------- */
  let born = performance.now();

  function scene1(p, now) {
    const up = both(seg(p, .05, .21));
    first.forEach((l, i) => {
      const t = still ? 1 : out(clamp((now - born - 200 - i * 90) / 1100));
      l.el.style.opacity = t * (1 - up);
      l.el.style.transform = `translate(${l.dx * up * .35}px,${(1 - t) * 34 - up * H * .12}px)`;
    });
    $('.cue', a1).style.opacity = 1 - seg(p, .01, .05);
  }

  function scene2(p, now) {
    const a = seg(p, .2, .39), leave = both(seg(p, .45, .51));
    second.forEach((l, i) => {
      if (l.gap) return;
      const t = out(clamp((a - i * .022) / .34));
      const [x, y] = polar(l.a, arc.R + (1 - t) * arc.fs * 1.3);
      l.el.style.transform = `translate(${x - l.w / 2}px,${y - arc.fs / 2}px) rotate(${l.a * 180 / Math.PI}deg)`;
      l.el.style.opacity = t;
    });
    const k = out(seg(a, .32, .72));                       // cánh mở từ giữa về hai đầu
    if (k !== arc.k) { arc.k = k; canopy.setAttribute('d', k > 0 ? blade(arc.A * k) : ''); }
    const drawn = both(seg(a, .6, .92));
    cords.forEach((path, i) => {                          // mỗi nhóm ba: hai dây trên rồi tới dây dưới
      const t = i % 3 === 2 ? seg(drawn, .5, 1) : seg(drawn, 0, .5);
      path.style.strokeDashoffset = 1 - t; path.style.opacity = t ? 1 : 0;
    });
    const here = out(seg(a, .76, 1));
    pilot.style.opacity = here;
    pilot.setAttribute('transform', `translate(${arc.px} ${arc.py + (1 - here) * 18}) scale(${arc.s})`);
    const sway = still ? 0 : Math.sin(now / 1600) * .45 * drawn;
    rig.style.transformOrigin = `${arc.px}px ${arc.py}px`;
    rig.style.transform = `translateY(${-leave * H * .18}px) rotate(${sway}deg)`;
  }

  function scene3(p) {
    const a = seg(p, .47, .74);
    const grow = both(seg(a, .14, .74));
    const s = Math.exp(Math.log(zoom.max) * grow);
    const rise = (1 - out(seg(a, 0, .14))) * 70;
    hole.setAttribute('transform', `translate(${zoom.ox} ${zoom.oy + rise}) scale(${s}) translate(${-zoom.ox} ${-zoom.oy})`);
    cover.style.opacity = 1 - seg(a, .7, .8);
    $$('.caption span', a3).forEach((el, i) => {
      const t = out(seg(a, .74 + i * .06, .84 + i * .06));
      el.style.opacity = t;
      el.style.transform = `translateY(${(1 - t) * 46}px)`;
    });
  }

  function scene4(p) {
    const a = seg(p, .77, .95);
    $('#ktAlt').textContent = Math.round(520 * out(seg(a, 0, .7)));
    const rows = ['.num', '.sub', '.cta'];                 // ba dòng hiện lần lượt
    rows.forEach((q, i) => {
      const t = out(seg(a, .16 * i, .16 * i + .4));
      const el = $(q, a4);
      el.style.opacity = t;
      el.style.transform = `translateY(${(1 - t) * 22}px)`;
    });
  }

  const show = (el, on, opacity = 1) => { el.style.visibility = on ? 'visible' : 'hidden'; el.style.opacity = opacity; };
  function draw(p, now) {
    show(a1, p < .25, 1 - seg(p, .2, .25)); if (p < .25) scene1(p, now);
    show(a2, p > .19 && p < .51, seg(p, .19, .22) * (1 - seg(p, .47, .51))); if (p > .19 && p < .51) scene2(p, now);
    const window_ = p > .46 && p < .8;
    show(a3, window_, seg(p, .46, .5)); if (window_) scene3(p);
    if (window_ && video.paused) video.play().catch(() => {});
    if (!window_ && !video.paused) video.pause();
    show(a4, p > .735, seg(p, .735, .79)); if (p > .735) scene4(p);
    const now_ = p < .22 ? 0 : p < .48 ? 1 : p < .77 ? 2 : 3;
    $$('.dots button', kt).forEach((b, i) => i === now_ ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  }

  /* ---------- vòng chạy ---------- */
  const range = () => kt.offsetHeight - $('.kt-stage', kt).offsetHeight;
  const start = () => kt.getBoundingClientRect().top + scrollY;
  const progress = () => clamp((scrollY - start()) / range());
  const jump = p => scrollTo({top: start() + p * range(), behavior: 'instant'});
  const button = $('.play-all', kt);
  let smooth = 0, raf = 0, auto = null, last = 0;

  function stopAuto() { auto = null; button.textContent = 'Tự phát'; button.setAttribute('aria-pressed', 'false'); }
  function frame(now) {
    const dt = Math.min(64, now - (last || now)); last = now;
    if (auto !== null) {
      auto = Math.min(1, auto + dt / 17000);                // cả bốn cảnh chạy trong 17 giây
      jump(auto);
      if (auto >= 1) stopAuto();
    }
    const target = progress();
    smooth += (target - smooth) * Math.min(1, dt / 90);
    if (Math.abs(target - smooth) < .0004) smooth = target;
    draw(smooth, now);
    raf = requestAnimationFrame(frame);
  }
  const run = on => { if (on && !raf) { last = 0; raf = requestAnimationFrame(frame); } if (!on && raf) { cancelAnimationFrame(raf); raf = 0; video.pause(); } };

  function setup() {
    measure();
    if (!still) return draw(progress(), performance.now());
    /* bản tĩnh: mỗi cảnh ở trạng thái hoàn chỉnh */
    [a1, a2, a3, a4].forEach(el => show(el, true));
    scene1(0, born); scene2(.425, born); scene3(.53); scene4(1);
  }

  if (still) kt.classList.add('still');
  document.fonts.ready.then(() => {
    born = performance.now();
    setup();
    if (still) return;
    new IntersectionObserver(([e]) => run(e.isIntersecting)).observe(kt);
    if (embedded) button.click();                          // mở từ trang chủ thì tự chạy
  });
  let timer;
  addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(setup, 150); });

  button.addEventListener('click', () => {
    if (auto !== null) return stopAuto();
    auto = progress() > .99 ? 0 : progress();
    if (!auto) born = performance.now();
    button.textContent = 'Dừng'; button.setAttribute('aria-pressed', 'true');
  });
  $('#ktAgain').addEventListener('click', () => { jump(0); smooth = 0; born = performance.now(); auto = 0; button.textContent = 'Dừng'; button.setAttribute('aria-pressed', 'true'); });
  $('.dots', kt).addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { stopAuto(); jump(+b.dataset.go); } });
  /* đang mở đè trên trang chủ: có nút Đóng, phím Esc; nút Đặt bay chuyển cả trang */
  if (embedded) {
    const close = () => frameElement?.closest('dialog')?.close();
    $('#ktClose').hidden = false;
    $('#ktClose').addEventListener('click', close);
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    $('.cta a', kt).target = '_top';
    $('#ktClose').focus({focusVisible: false});
  }
  /* người xem tự cuộn thì thôi tự phát */
  ['wheel', 'touchstart'].forEach(t => addEventListener(t, e => { if (auto !== null && e.target !== button) stopAuto(); }, {passive: true}));
  addEventListener('keydown', e => { if (auto !== null && /Arrow|Page|Home|End| /.test(e.key) && e.target !== button) stopAuto(); });
})();
