/* Quy trình một chuyến bay. Sửa chữ, ảnh, thời lượng từng bước ở FLOW bên dưới.
   Toạ độ sơ đồ viết trên khung 1000 x 560, tự co theo màn hình.
   Dù lượn và paramotor đều hạ cánh đúng nơi cất cánh. */
(function () {
  const root = $('#flow');
  if (!root) return;

  const ROAD_PG = 'M110 470 C190 470 235 468 270 450 S355 420 345 390 S285 350 335 318 S420 300 400 262 S395 215 430 190';
  const FLOW = {
    pg: {
      start: '110 470',
      labels: [[110, 488, 'Nha Trang'], [398, 178, 'Đỉnh Hòn Én · 520 m', 'Cất và hạ cánh', 'left'], [815, 488, 'Hồ Đắc Lộc']],
      scene: [
        ['ground', 'M0 470 L1000 470'],
        ['land', 'M205 470 C280 440 300 350 352 300 S400 215 430 190 C455 180 480 215 515 260 S575 350 625 368 S680 420 735 470'],
        ['detail', 'M640 470 C680 430 720 400 760 408 S850 372 900 392 S960 440 1000 446'],
        ['detail', 'M765 478 L870 478 M790 486 L845 486'],
        ['detail', 'M62 470 L62 440 L80 440 L80 470 M86 470 L86 424 L102 424 L102 470 M122 470 L122 446 L144 446 L144 470'],
        ['guide', 'M430 196 L430 470']
      ],
      steps: [
        {name: 'Đón khách', title: 'Đón tại trung tâm', text: 'Xe Fly Vietnam đón bạn tại Nha Trang và đưa tới chân núi.', photo: 'pho-bien', time: 3.2},
        {name: 'Lên núi', title: 'Lên đỉnh Hòn Én', text: 'Xe địa hình đưa bạn lên điểm cất cánh ở độ cao 520 m, mất khoảng 30–40 phút.', photo: 'hon-en-ba-canh', time: 4.2, path: ROAD_PG},
        {name: 'Kiểm tra', title: 'Kiểm tra an toàn', text: 'Phi công kiểm tra trước khi bay và hướng dẫn bạn.', photo: 'hon-en-co', time: 4.8,
          check: ['Thời tiết và gió', 'Cánh dù và dây', 'Đai an toàn', 'Mũ bảo hiểm', 'Hiệu lệnh với khách']},
        {name: 'Cất cánh', title: 'Cất cánh', text: 'Bạn cùng phi công chạy đà trên sườn núi, cánh dù nâng cả hai lên.', photo: 'hon-en-bai-bay', time: 3, path: 'M430 190 C455 194 478 170 505 150', air: true},
        {name: 'Bay', title: 'Bay và ghi hình', text: 'Lượn 10–15 phút trên thung lũng Đắc Lộc và hồ. GoPro quay suốt chuyến.', photo: 'hon-en-toan-canh', time: 7, path: 'M505 150 C600 92 760 70 870 130 C968 186 952 300 832 320 C722 338 645 292 592 232', air: true},
        {name: 'Hạ cánh', title: 'Hạ cánh', text: 'Trở về đúng điểm cất cánh, nghỉ uống nước, nhận chứng chỉ rồi xe đưa bạn về.', photo: 'hon-en-ho', time: 4, path: 'M592 232 C546 178 478 148 430 190', air: true}
      ]
    },
    pm: {
      start: '110 470',
      labels: [[110, 488, 'Nha Trang'], [355, 488, 'Đồng Vĩnh Phương', 'Cất và hạ cánh'], [600, 488, 'Sông Cái'], [860, 488, 'Thành phố biển']],
      scene: [
        ['ground', 'M0 470 L1000 470'],
        ['detail', 'M62 470 L62 440 L80 440 L80 470 M86 470 L86 424 L102 424 L102 470 M122 470 L122 446 L144 446 L144 470'],
        ['detail', 'M270 478 L425 478 M292 486 L405 486'],
        ['detail', 'M500 478 C525 472 545 484 570 478 S620 472 645 478 S665 482 680 478'],
        ['land', 'M560 470 C600 440 640 405 680 420 S740 452 760 470'],
        ['detail', 'M780 470 L780 420 L798 420 L798 470 M806 470 L806 388 L822 388 L822 470 M832 470 L832 432 L852 432 L852 470 M862 470 L862 402 L876 402 L876 470 M888 470 L888 440 L910 440 L910 470'],
        ['detail', 'M924 478 L990 478 M940 486 L978 486']
      ],
      steps: [
        {name: 'Đón khách', title: 'Đón tại trung tâm', text: 'Xe Fly Vietnam đón bạn tại Nha Trang.', photo: 'pho-bien', time: 3.2},
        {name: 'Ra bãi', title: 'Đến đồng Vĩnh Phương', text: 'Bãi cất cánh nằm ngay trên đồng lúa, đường đi dễ.', photo: 'ruong-duong', time: 3.6, path: 'M110 470 C170 458 250 476 340 470'},
        {name: 'Kiểm tra', title: 'Kiểm tra an toàn', text: 'Phi công kiểm tra theo quy trình paramotor và hướng dẫn bạn.', photo: 'can-canh-paramotor', time: 5.2,
          check: ['Thời tiết và gió', 'Nhiên liệu', 'Cánh dù và dây', 'Động cơ', 'Đai và mũ bảo hiểm', 'Hiệu lệnh với khách']},
        {name: 'Cất cánh', title: 'Cất cánh', text: 'Cánh dù được nâng lên, mở cân đối thì tăng ga và rời mặt ruộng.', photo: 'nui-dong-lua', time: 3, path: 'M340 470 C398 470 425 398 470 330', air: true},
        {name: 'Bay', title: 'Bay và ghi hình', text: 'Bay 10–25 phút tuỳ gói, dọc sông Cái nhìn về thành phố và biển. GoPro quay suốt chuyến.', photo: 'song-cai', time: 7, path: 'M470 330 C540 228 640 170 760 170 C892 170 955 240 892 300 C826 362 645 328 522 340', air: true},
        {name: 'Hạ cánh', title: 'Hạ cánh', text: 'Trở về bãi cất cánh, nhận chứng chỉ rồi xe đưa bạn về.', photo: 'hoang-hon-duong', time: 4, path: 'M522 340 C430 350 425 470 340 470', air: true}
      ]
    }
  };

  const NS = 'http://www.w3.org/2000/svg';
  const map = $('.flow-map', root), svg = $('svg', map), labels = $('.flow-labels', map);
  const photo = $('.flow-photo', root), text = $('.flow-text', root), rail = $('.flow-rail ol', root), play = $('.flow-play', root);
  const el = (name, attrs, parent = svg) => { const n = document.createElementNS(NS, name); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.append(n); return n; };

  let kind = 'pg', step = 0, t = 0, hold = 0, wanted = !calm.matches, visible = false, raf = 0, last = 0;
  let lines = [], stops = [], points = [], marker, wing, halo, bars = [], shots = [], checks = [];

  const data = () => FLOW[kind];
  const clamp = v => Math.min(1, Math.max(0, v));
  const smooth = v => v * v * (3 - 2 * v);

  /* vẽ lại sơ đồ theo đúng cỡ khung hiện tại, nét luôn mảnh và đều */
  function draw() {
    const w = map.clientWidth, h = map.clientHeight;
    if (!w || !h) return;
    const scale = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${(x * w / 1000).toFixed(1)} ${((y - 55) * h / 475).toFixed(1)}`);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.textContent = '';
    data().scene.forEach(([cls, d]) => el('path', {class: cls, d: scale(d)}));

    let here = scale(data().start).split(' ').map(Number);
    points = [here];
    lines = data().steps.map(s => {
      if (!s.path) { points.push(here); return null; }
      el('path', {class: 'guide', d: scale(s.path)});
      const line = el('path', {class: 'done', d: scale(s.path)});
      line.len = line.getTotalLength();
      line.style.strokeDasharray = `${line.len} ${line.len}`;
      const end = line.getPointAtLength(line.len);
      here = [end.x, end.y];
      points.push(here);
      return line;
    });
    /* hai điểm mốc: chỗ đón và bãi cất/hạ cánh (sáng lên khi tới bước 2) */
    stops = [points[0], points[2]].map(([x, y]) => el('circle', {class: 'stop', cx: x, cy: y, r: 4}));
    halo = el('circle', {class: 'halo', r: 7});
    if (calm.matches) halo.style.display = 'none';
    marker = el('g', {class: 'marker'});
    wing = el('g', {class: 'wing'}, marker);
    el('path', {class: 'cord', d: 'M-27 -37 0 0 -10 -45M27 -37 0 0 10 -45'}, wing);
    el('path', {class: 'canopy', d: 'M-31 -35 Q0 -61 31 -35 Q0 -49 -31 -35Z'}, wing);
    if (kind === 'pm') el('circle', {class: 'cage', r: 11}, wing);
    el('circle', {class: 'dot', r: 5.5}, marker);

    labels.innerHTML = data().labels.map(([x, y, a, b, side]) =>
      `<span class="${side || ''}" style="left:${x / 10}%;top:${(y - 55) / 4.75}%">${a}${b ? `<i>${b}</i>` : ''}</span>`).join('');
    paint();
  }

  /* đặt mọi thứ đúng theo bước hiện tại và phần đã đi của bước đó (t từ 0 đến 1) */
  function paint() {
    if (!marker) return;
    const s = data().steps[step];
    const u = s.air ? (step === 3 ? t * t : smooth(t)) : smooth(clamp(t / .9));
    let [x, y] = points[step], tilt = 0;
    lines.forEach((line, i) => { if (line) line.style.strokeDashoffset = line.len * (1 - (i < step ? 1 : i > step ? 0 : u)); if (line) line.style.opacity = i < step || (i === step && u > 0) ? 1 : 0; });
    if (lines[step]) {
      const line = lines[step], at = line.len * u, p = line.getPointAtLength(at);
      const q = line.getPointAtLength(Math.min(line.len, at + 6)), r = line.getPointAtLength(Math.max(0, at - 6));
      x = p.x; y = p.y;
      tilt = Math.max(-11, Math.min(11, (q.y - r.y) * 1.2 * Math.sign(q.x - r.x || 1)));
    }
    marker.setAttribute('transform', `translate(${x} ${y})`);
    wing.setAttribute('transform', `rotate(${tilt})`);
    wing.style.opacity = s.air ? 1 : 0;
    halo.setAttribute('cx', x); halo.setAttribute('cy', y);
    stops.forEach((c, i) => c.classList.toggle('past', step > i || (step === i && t >= .9)));
    bars.forEach((b, i) => b.style.transform = `scaleX(${i < step ? 1 : i > step ? 0 : t})`);
    checks.forEach((li, i) => li.classList.toggle('ok', t >= (i + 1) / (checks.length + 1)));
  }

  function go(i, at = 0) {
    step = i; t = at; hold = 0;
    const s = data().steps[i];
    shots.forEach((img, k) => img.classList.toggle('on', k === i));
    $('h3', text).textContent = `${i + 1}. ${s.title}`;
    $('p', text).textContent = s.text;
    $('ul', text).innerHTML = (s.check || []).map(c => `<li>${c}</li>`).join('');
    checks = $$('li', text);
    $('.btn', text).hidden = i !== data().steps.length - 1;
    $$('button', rail).forEach((b, k) => k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    paint();
  }

  function load(next) {
    kind = next;
    $$('[data-kind]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === kind));
    photo.innerHTML = data().steps.map(s => `<img src="media/photo/${s.photo}.jpg" alt="" loading="lazy">`).join('');
    shots = $$('img', photo);
    rail.innerHTML = data().steps.map((s, i) => `<li><button type="button" data-step="${i}" aria-label="Bước ${i + 1}: ${s.title}"><span class="bar"><i></i></span>${i + 1}<span class="name">. ${s.name}</span></button></li>`).join('');
    bars = $$('.bar i', rail);
    draw();
    go(0, calm.matches ? 1 : 0);
  }

  function tick(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    const s = data().steps[step];
    if (t < 1) t = Math.min(1, t + dt / s.time);
    else if (step < data().steps.length - 1) { if ((hold += dt) > .25) go(step + 1); }
    else { paint(); wanted = false; return run(); }
    paint();
    raf = requestAnimationFrame(tick);
  }
  function run() {
    cancelAnimationFrame(raf);
    play.classList.toggle('stopped', !wanted);
    play.setAttribute('aria-label', wanted ? 'Tạm dừng' : 'Tự chạy');
    if (wanted && visible) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }

  root.addEventListener('click', e => {
    const tab = e.target.closest('[data-kind]'), dot = e.target.closest('[data-step]');
    if (tab) { wanted = !calm.matches; load(tab.dataset.kind); run(); }
    /* đang dừng thì hiện luôn cảnh hoàn chỉnh của bước vừa bấm */
    if (dot) go(+dot.dataset.step, wanted ? 0 : 1);
  });
  play.addEventListener('click', () => {
    wanted = !wanted;
    if (wanted && step === data().steps.length - 1 && t >= 1) go(0);
    run();
  });

  /* mở đè trên trang chủ: nút đóng, phím Esc, "Đặt bay" chuyển cả trang */
  if (document.documentElement.classList.contains('xem')) {
    const close = $('#flowClose'), shut = () => frameElement?.closest('dialog')?.close();
    close.hidden = false;
    close.addEventListener('click', shut);
    addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
    $('.btn', text).target = '_top';
    close.focus({focusVisible: false});
  }
  new ResizeObserver(draw).observe(map);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }, {threshold: .25}).observe(root);
  load('pg');
  run();
})();
