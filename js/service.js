/* Dựng trang cho từng dịch vụ (body data-service) và trang tổng "Dịch vụ". Nội dung nằm ở js/data.js. */
(function () {
  const main = $('#main');
  const id = document.body.dataset.service;
  const s = FVN.services.find(x => x.id === id);
  const pic = (file, alt, cls = '') => `<img src="media/photo/${file}.jpg" alt="${esc(alt)}"${cls} loading="lazy">`;
  const serviceCard = x => `<a class="svc-card" href="${x.file}" data-reveal>
    <span class="pic"><img src="media/thumb/${x.card}.jpg" alt="" loading="lazy"></span>
    <strong>${x.title.join(' ')}</strong><span>${x.line}</span></a>`;
  const grid = (list, key) => `<div class="shots${list.length % 4 ? '' : ' four'}" data-set="${key}">${list.map(([f, alt], i) =>
    `<button type="button" class="tile" data-i="${i}" aria-label="Phóng to: ${esc(alt)}"><img src="media/thumb/${f}.jpg" alt="" loading="lazy"></button>`).join('')}</div>`;
  const head = (title, extra = '') => `<div class="sec-head" data-reveal><h2>${title}</h2>${extra}</div>`;
  const band = (title, href, label) => `<section class="band"><div class="wrap" data-reveal><h2>${title}</h2><a class="btn navy" href="${href}">${label}</a></div></section>`;

  if (!s) {
    main.innerHTML = `<section class="page-top"><div class="wrap">
        <h1><span class="ln"><span>Chọn cách bạn</span></span><span class="ln"><span>lên bầu trời</span></span></h1>
        <p class="lead">Bay ngắm cảnh, hoặc kết hợp thêm leo núi, đạp xe.</p></div></section>
      <section class="wrap svc-list">${FVN.services.map(serviceCard).join('')}</section>
      <section class="sec mist"><div class="wrap">${head('Vì sao chọn Fly Vietnam')}
        <div class="reasons">${FVN.reasons.map(([t, d]) => `<div data-reveal><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
      ${band('Chưa biết chọn gì?', 'lien-he.html', 'Hỏi chúng tôi')}`;
  } else {
    const packs = (s.packs || []).map(k => FVN.packages.find(p => p.id === k));
    const ask = `lien-he.html?dv=${encodeURIComponent(s.title.join(' '))}`;
    const primary = packs.length
      ? `<a class="btn" href="${packs.length > 1 ? '#goi' : 'dat-bay.html?goi=' + packs[0].id}">${packs.length > 1 ? 'Chọn gói bay' : 'Đặt bay'}</a>`
      : `<a class="btn" href="${ask}">Hỏi lịch và giá</a>`;
    const film = s.film && FVN.films.find(f => f.id === s.film);
    const route = s.route || (packs.length === 1 ? packs[0].route : null);
    const includes = [...(packs.length === 1 ? packs[0].extra : []), ...FVN.includes];

    let html = `<section class="svc-hero">
        <img src="media/photo/${s.hero}.jpg" alt="${esc(s.photos[0][1])}" fetchpriority="high">
        <div class="wrap">
          <h1>${s.title.map(t => `<span class="ln"><span>${t}</span></span>`).join('')}</h1>
          <p>${s.line}</p>
          <div class="svc-cta">${primary}${film ? `<button type="button" class="btn line" data-film="${film.id}">Xem phim ${film.time}</button>` : ''}</div>
        </div></section>
      <section class="sec"><div class="wrap">
        <div class="svc-intro">
          <p class="statement" data-reveal>${s.intro}</p>
          ${packs.length === 1 ? `<div class="svc-price" data-reveal><p class="price">${money(packs[0].price)}<small>/khách</small></p><a class="btn" href="dat-bay.html?goi=${packs[0].id}">Đặt bay</a></div>`
            : !packs.length && s.facts ? `<div class="svc-price" data-reveal><p>Giá tuỳ ngày và số khách.</p><a class="btn" href="${ask}">Hỏi lịch và giá</a></div>` : ''}
        </div>
        ${s.facts ? `<dl class="facts" data-reveal>${s.facts.map(([t, v]) => `<div><dt>${t}</dt><dd>${v.replace(/\d+:\d\d–\d+:\d\d/g, '<span style="white-space:nowrap">$&</span>')}</dd></div>`).join('')}</dl>` : ''}
        ${route ? `<ul class="route" aria-label="Cung đường bay">${route.map(r => `<li>${r}</li>`).join('')}</ul>` : ''}
      </div></section>`;

    if (packs.length > 1) html += `<section class="sec navy" id="goi"><div class="wrap">${head('Ba gói paramotor', `<a class="more" href="goi-bay.html">So sánh tất cả gói ${arrow}</a>`)}
      <div class="plans">${packs.map(p => `<article id="${p.id}" data-reveal>
        <span class="pic"><img src="media/thumb/${p.photo}.jpg" alt="" loading="lazy"></span>
        <h3>${p.name}</h3><p>${p.lead}</p>
        <p class="meta">${p.duration} · ${p.hours}</p>
        <ul class="route">${p.route.map(r => `<li>${r}</li>`).join('')}</ul>
        <p class="price">${money(p.price)}<small>/khách</small></p>
        <a class="btn" href="dat-bay.html?goi=${p.id}">Đặt gói này</a></article>`).join('')}</div></div></section>`;

    if (s.steps) html += `<section class="sec mist"><div class="wrap">${head('Hành trình của bạn')}
      <ol class="steps${s.steps.length % 3 ? ' four' : ''}">${s.steps.map(([t, d], i) => `<li data-reveal><b>${i + 1}</b><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>`;

    html += `<section class="sec"><div class="wrap svc-two">
      <div data-reveal><h2>Đã gồm trong chuyến</h2><ul class="ticks">${includes.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div data-reveal><h2>Cần biết trước</h2><ul class="ticks">${['Mang giày thể thao, không đi dép.', 'Không nhận người có bệnh tim mạch, huyết áp hoặc hen suyễn, và phụ nữ mang thai.', 'Không nhận người đã uống rượu bia hoặc dùng chất kích thích.', s.child || 'Trẻ em từ 20 kg, có người lớn đồng ý và giám sát.', 'Giờ chính xác được báo sau, tuỳ thời tiết và gió.', ...s.notes].map(x => `<li>${x}</li>`).join('')}</ul>
        <a class="more" href="an-toan.html">Quy trình an toàn ${arrow}</a></div></div></section>`;

    html += `<section class="sec svc-photos"><div class="wrap">${head('Hình ảnh')}${grid(s.photos, 'photos')}</div></section>`;
    if (s.also) html += `<section class="sec mist"><div class="wrap">${head(s.also.title)}<p class="lead" data-reveal>${s.also.text}</p>${grid(s.also.photos, 'also')}</div></section>`;

    html += `<section class="sec mist"><div class="wrap">${head('Dịch vụ khác', `<a class="more" href="dich-vu.html">Tất cả dịch vụ ${arrow}</a>`)}
      <div class="svc-others">${FVN.services.filter(x => x !== s).map(serviceCard).join('')}</div></div></section>`;
    html += packs.length ? band('Chọn ngày, chúng tôi lo phần còn lại.', 'dat-bay.html?goi=' + packs[0].id, 'Đặt bay')
      : band('Muốn đi hành trình này?', ask, 'Hỏi lịch và giá');
    main.innerHTML = html;

    $$('.shots', main).forEach(box => {
      const list = (box.dataset.set === 'also' ? s.also.photos : s.photos).map(([f, alt]) => [f, '', alt]);
      box.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) viewer.photos(list, +b.dataset.i); });
    });
  }

  reveal();
  dispatchEvent(new Event('scroll'));          // đầu trang đổi nền theo ảnh mở đầu vừa dựng
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior: 'instant'});
})();
