/* Phần dùng chung: đầu trang, chân trang, chuyển động khi cuộn, trình xem ảnh và phim. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const arrow = '<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8"/></svg>';

(function chrome() {
  const page = location.pathname.split('/').pop() || 'index.html';
  const nav = [['gioi-thieu.html', 'Giới thiệu'], ['dich-vu.html', 'Dịch vụ'], ['goi-bay.html', 'Gói bay'], ['thu-vien.html', 'Thư viện'], ['an-toan.html', 'An toàn'], ['thuong-hieu.html', 'Thương hiệu'], ['lien-he.html', 'Liên hệ']];
  const inService = FVN.services.some(s => s.file === page);
  const link = (h, t, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${h}"${h === page ? ' aria-current="page"' : h === 'dich-vu.html' && inService ? ' aria-current="true"' : ''}>${t}</a>`;
  const links = nav.map(([h, t]) => link(h, t)).join('');
  const head = $('header[data-header]');
  head.className = 'site-head';
  /* đầu trang theo layout PDF: logo, chọn điểm bay, Menu, ngôn ngữ, gạch mảnh */
  const c = FVN.company;
  const flag = '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><path fill="#DA251D" d="M0 0h30v20H0z"/><path fill="#FF0" d="m15 4 1.35 4.15h4.36l-3.53 2.57 1.35 4.15L15 12.3l-3.53 2.57 1.35-4.15-3.53-2.57h4.36z"/></svg>';
  const svg = body => `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${body}</svg>`;
  const star = (x, y, r) => `<path fill="#FF0" transform="translate(${x} ${y}) scale(${r})" d="M0-1 .22-.31H.95L.36.12.59.81 0 .38-.59.81-.36.12-.95-.31H-.22Z"/>`;
  /* mã hiện trên nút, tên viết bằng chính tiếng đó, cờ */
  const LANG_MENU = {
    vi: ['VI', 'Tiếng Việt', flag],
    en: ['EN', 'English', svg('<path fill="#012169" d="M0 0h30v20H0z"/><path stroke="#FFF" stroke-width="4" d="m0 0 30 20M30 0 0 20"/><path stroke="#C8102E" stroke-width="1.6" d="m0 0 30 20M30 0 0 20"/><path stroke="#FFF" stroke-width="6.6" d="M15 0v20M0 10h30"/><path stroke="#C8102E" stroke-width="4" d="M15 0v20M0 10h30"/>')],
    ru: ['RU', 'Русский', svg('<path fill="#FFF" d="M0 0h30v20H0z"/><path fill="#0039A6" d="M0 6.67h30v6.66H0z"/><path fill="#D52B1E" d="M0 13.33h30V20H0z"/>')],
    ko: ['KR', '한국어', svg('<path fill="#FFF" d="M0 0h30v20H0z"/><g transform="rotate(33.7 15 10)"><path fill="#CD2E3A" d="M10 10a5 5 0 0 1 10 0z"/><path fill="#0047A0" d="M10 10a5 5 0 0 0 10 0z"/><circle cx="12.5" cy="10" r="2.5" fill="#CD2E3A"/><circle cx="17.5" cy="10" r="2.5" fill="#0047A0"/></g><path stroke="#000" stroke-width=".9" d="m4 6.4 3-4.5M5.3 7.3l3-4.5M6.6 8.2l3-4.5M20.4 3.7l3 4.5M21.7 2.8l3 4.5M23 1.9l3 4.5M4 13.6l3 4.5M5.3 12.7l3 4.5M6.6 11.8l3 4.5M20.4 16.3l3-4.5M21.7 17.2l3-4.5M23 18.1l3-4.5"/>')],
    zh: ['CN', '简体中文', svg(`<path fill="#DE2910" d="M0 0h30v20H0z"/>${star(5, 5, 3)}${star(10, 2, 1)}${star(12, 4, 1)}${star(12, 7, 1)}${star(10, 9, 1)}`)],
  };
  const langs = LANGS.map(k => `<button type="button" data-lang="${k}"${k === LANG ? ' aria-current="true"' : ''}>${LANG_MENU[k][1]}</button>`);
  /* trong menu (màn nhỏ) năm thứ tiếng nằm một hàng nên dùng tên ngắn */
  const short = {vi: 'Việt', en: 'EN', ru: 'Рус', ko: '한글', zh: '中文'};
  const menuLangs = LANGS.map(k => `<button type="button" data-lang="${k}" aria-label="${LANG_MENU[k][1]}"${k === LANG ? ' aria-current="true"' : ''}>${short[k]}</button>`);
  const place = `<div class="place" role="group" aria-label="Điểm bay"><button type="button" aria-pressed="true">Nha Trang</button><button type="button" aria-pressed="false" data-soon="Phú Quốc sắp mở. Hỏi lịch qua hotline ${c.phone}.">Phú Quốc</button></div>`;
  head.innerHTML = `<a class="skip" href="#main">Tới nội dung</a>
    <div class="head-bar">
      <a class="logo" href="index.html" aria-label="Fly Vietnam, về trang chủ">
        <img class="on-light" src="media/brand/flyvietnam-mau.png" alt="Fly Vietnam" width="1416" height="432">
        <img class="on-dark" src="media/brand/flyvietnam-trang-cam.png" alt="" width="1416" height="432"></a>
      ${place}
      <a class="head-book" href="dat-bay.html">Đặt bay</a>
      <div class="drop"><button type="button" class="head-menu" aria-expanded="false" aria-controls="menu">Menu <span aria-hidden="true"><i></i><i></i><i></i></span></button>
        <div class="menu" id="menu" hidden>
          <div class="menu-lang" translate="no">${menuLangs.join('')}</div>
          <nav aria-label="Trang">${[['index.html', 'Trang chủ'], ...nav, ['dat-bay.html', 'Đặt bay']].map(([h, t]) =>
            link(h, t) + (h === 'dich-vu.html' ? FVN.services.map(s => link(s.file, s.title.join(' '), 'sub')).join('') : '')).join('')}</nav>
          <div class="menu-foot">${place}<p>Hotline <a href="tel:${c.phoneRaw}">${c.phone}</a> · <a href="https://zalo.me/${c.phoneRaw}" target="_blank" rel="noopener">Zalo ${arrow}</a></p></div>
        </div></div>
      <div class="lang"><button type="button" class="head-lang" aria-expanded="false" aria-label="Ngôn ngữ: Tiếng Việt">${LANG_MENU[LANG][0]} ${LANG_MENU[LANG][2]}</button>
        <ul hidden translate="no">${langs.map(b => `<li>${b}</li>`).join('')}</ul></div>
    </div>`;

  /* menu sổ xuống ngay dưới nút: đóng khi bấm ra ngoài, nhấn Esc hoặc rời khỏi bằng phím Tab */
  const drop = $('.drop', head), toggle = $('.head-menu', head), menu = $('.menu', head);
  const showMenu = open => { menu.hidden = !open; toggle.setAttribute('aria-expanded', open); };
  toggle.addEventListener('click', () => showMenu(menu.hidden));
  addEventListener('click', e => { if (!e.target.closest('.drop') || e.target.closest('.menu a')) showMenu(false); });
  addEventListener('keydown', e => {
    if (e.key !== 'Escape' || menu.hidden) return;
    if (drop.contains(document.activeElement)) toggle.focus();
    showMenu(false);
  });
  drop.addEventListener('focusout', e => { if (e.relatedTarget && !drop.contains(e.relatedTarget)) showMenu(false); });
  addEventListener('pagehide', () => showMenu(false));

  const lang = $('.head-lang', head), list = $('.lang ul', head);
  const showLang = open => { list.hidden = !open; lang.setAttribute('aria-expanded', open); };
  lang.addEventListener('click', () => showLang(list.hidden));
  addEventListener('keydown', e => { if (e.key === 'Escape') showLang(false); });
  addEventListener('click', e => { if (!e.target.closest('.lang')) showLang(false); });

  /* đổi tiếng: nhớ lựa chọn rồi tải lại trang */
  head.addEventListener('click', e => {
    const b = e.target.closest('[data-lang]');
    if (!b) return;
    if (b.dataset.lang === LANG) return showLang(false);
    try { localStorage.setItem('fvn-lang', b.dataset.lang); } catch {}
    const url = new URL(location.href);
    url.searchParams.set('lang', b.dataset.lang);
    location.replace(url);
  });

  /* mục chưa có nội dung thật thì báo rõ, không giả vờ chuyển */
  const note = document.createElement('div');
  note.className = 'toast soon'; note.setAttribute('role', 'status');
  document.body.append(note);
  let noteTimer;
  addEventListener('click', e => {
    const b = e.target.closest('[data-soon]');
    if (!b) return;
    showLang(false);
    showMenu(false);
    note.textContent = b.dataset.soon; note.classList.add('show');
    clearTimeout(noteTimer); noteTimer = setTimeout(() => note.classList.remove('show'), 3200);
  });

  /* trong suốt khi còn nằm trên cảnh mở đầu, trắng khi đã cuộn qua */
  const solid = () => { const sky = $('.sky, .svc-hero'); head.classList.toggle('solid', !sky || scrollY > sky.offsetHeight - 90); };
  addEventListener('scroll', solid, {passive: true}); addEventListener('resize', solid); solid();

  const foot = $('footer[data-footer]');
  if (!foot) return;
  foot.className = 'site-foot';
  foot.innerHTML = `<div class="wrap">
    <div class="foot-grid">
      <div><img src="media/brand/flyvietnam-trang-cam.png" alt="Fly Vietnam" width="190" height="58" loading="lazy">
        <p>${c.legal}<br>${c.address}</p></div>
      <div><h2>Khám phá</h2>${links}<a href="dat-bay.html">Đặt bay</a></div>
      <div><h2>Liên hệ</h2>
        <a href="tel:${c.phoneRaw}">${c.phone}</a>
        <a href="mailto:${c.email}">${c.email}</a>
        <a href="https://zalo.me/${c.phoneRaw}" target="_blank" rel="noopener">Zalo ${arrow}</a>
        <a href="${c.map}" target="_blank" rel="noopener">Bản đồ ${arrow}</a></div>
    </div>
    <div class="rule" aria-hidden="true"><i></i><i></i><i></i></div>
    <p class="fine">© 2026 Fly Vietnam · Bản demo giao diện, chưa phải web chính thức.</p>
  </div>`;
})();

/* ---------- chuyển động khi cuộn ---------- */
function reveal(root = document) {
  const items = $$('[data-reveal]:not(.in)', root);
  if (calm.matches || !('IntersectionObserver' in window)) return items.forEach(el => el.classList.add('in'));
  const io = reveal.io ||= new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), {rootMargin: '0px 0px -8% 0px'});
  items.forEach(el => io.observe(el));
}

/* số chạy lên khi nhìn thấy */
function counters() {
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count;
    if (calm.matches) return void (el.textContent = end);
    new IntersectionObserver(([e], io) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = t => {
        const k = Math.min(1, (t - t0) / 1100);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }).observe(el);
  });
}

/* ---------- trình xem ảnh và phim ---------- */
const viewer = (() => {
  let dlg, list = [], at = 0;
  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'viewer';
    dlg.innerHTML = `<button class="v-close" aria-label="Đóng">×</button>
      <button class="v-nav prev" aria-label="Ảnh trước">‹</button>
      <figure><div class="v-stage"></div><figcaption></figcaption></figure>
      <button class="v-nav next" aria-label="Ảnh sau">›</button>`;
    document.body.append(dlg);
    $('.v-close', dlg).onclick = () => dlg.close();
    $('.prev', dlg).onclick = () => show(at - 1);
    $('.next', dlg).onclick = () => show(at + 1);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { $('.v-stage', dlg).innerHTML = ''; });
    dlg.addEventListener('keydown', e => {
      if (list.length < 2) return;
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
    let x0 = null;
    dlg.addEventListener('pointerdown', e => { x0 = e.target.tagName === 'IMG' ? e.clientX : null; });
    dlg.addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) show(at + (e.clientX < x0 ? 1 : -1)); x0 = null; });
  }
  function show(i) {
    at = (i + list.length) % list.length;
    const [file, , alt] = list[at];
    $('.v-stage', dlg).innerHTML = `<img src="media/photo/${file}.jpg" alt="${esc(alt)}" draggable="false">`;
    $('figcaption', dlg).textContent = `${alt} · ${at + 1}/${list.length}`;
  }
  return {
    photos(items, i) {
      if (!dlg) build();
      list = items; dlg.classList.remove('film');
      show(i); dlg.showModal();
    },
    film(id) {
      if (!dlg) build();
      const f = FVN.films.find(x => x.id === id);
      list = []; dlg.classList.add('film');
      $('.v-stage', dlg).innerHTML = `<video src="media/video/${f.id}.mp4" poster="media/thumb/${f.id}.jpg" controls autoplay playsinline></video>`;
      $('figcaption', dlg).textContent = `${f.title} · ${f.time}`;
      dlg.showModal();
    }
  };
})();
document.addEventListener('click', e => {
  const t = e.target.closest('[data-film]');
  if (t) viewer.film(t.dataset.film);
});

/* video nền: nút dừng/chạy, tôn trọng chế độ giảm chuyển động */
function ambient(video, button) {
  const sync = () => {
    button.classList.toggle('paused', video.paused);
    button.setAttribute('aria-label', video.paused ? 'Chạy video nền' : 'Dừng video nền');
  };
  video.addEventListener('play', sync); video.addEventListener('pause', sync);
  button.addEventListener('click', () => video.paused ? video.play() : video.pause());
  if (calm.matches) { video.removeAttribute('autoplay'); video.pause(); } else video.play().catch(() => {});
  sync();
}

const packCard = p => `<a class="pack" href="${p.kind === 'pg' ? 'du-luon.html' : 'paramotor.html#' + p.id}" data-reveal>
  <span class="pic"><img src="media/thumb/${p.photo}.jpg" alt="" loading="lazy"></span>
  <strong>${p.name}</strong>
  <span class="kind">${p.sub}</span>
  <span class="meta">${p.duration} · ${p.hours}</span>
  <span class="price">${money(p.price)}<small>/khách</small></span>
</a>`;
