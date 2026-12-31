/* Cảnh mở đầu: chờ ảnh tải xong rồi mới "cất cánh", sau đó trôi theo cuộn trang và chuột. */
(function () {
  const sky = $('.sky');
  const ready = Promise.all($$('img', sky).map(i => i.decode().catch(() => {})));
  Promise.race([ready, new Promise(r => setTimeout(r, 2500))]).then(() => sky.classList.add('go'));

  /* nút dừng chuyển động lặp */
  const hold = $('.hold', sky);
  hold.addEventListener('click', () => {
    const still = sky.classList.toggle('still');
    hold.setAttribute('aria-pressed', still);
    hold.setAttribute('aria-label', still ? 'Chạy chuyển động' : 'Dừng chuyển động');
  });

  if (!calm.matches) {
    const want = {p: 0, mx: 0, my: 0}, now = {p: 0, mx: 0, my: 0};
    let raf = 0;
    const tick = () => {
      let moving = false;
      for (const k in want) {
        const gap = want[k] - now[k];
        now[k] = Math.abs(gap) < .001 ? want[k] : now[k] + gap * .11;
        if (now[k] !== want[k]) moving = true;
        sky.style.setProperty('--' + k, now[k].toFixed(4));
      }
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { raf ||= requestAnimationFrame(tick); };
    const scrolled = () => { want.p = Math.min(1, Math.max(0, scrollY / sky.offsetHeight)); kick(); };
    addEventListener('scroll', scrolled, {passive: true});
    if (matchMedia('(pointer: fine)').matches) {
      sky.addEventListener('pointermove', e => {
        if (sky.classList.contains('still')) return;
        want.mx = e.clientX / innerWidth * 2 - 1; want.my = e.clientY / innerHeight * 2 - 1; kick();
      });
      sky.addEventListener('pointerleave', () => { want.mx = want.my = 0; kick(); });
    }
    scrolled();
  }

  /* thanh đặt lịch: đúng bước 1 của trang đặt bay (gói, ngày, buổi, số khách); giờ chính xác được báo sau */
  const form = $('.quick', sky), pick = form.elements.goi, date = form.elements.date;
  const out = $('.q-step output', form), alertBox = $('[role=alert]', form);
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  let draft = {};
  try { draft = JSON.parse(sessionStorage.getItem('fvn-draft')) || {}; } catch { /* chế độ riêng tư */ }
  let guests = Math.min(10, Math.max(1, draft.guests || 1));
  const pack = () => FVN.packages.find(p => p.id === pick.value);
  const buoi = form.elements.buoi;
  let session = draft.session || 'Sáng';                 // buổi khách muốn, giữ lại khi đổi qua gói bay đêm

  pick.innerHTML = FVN.packages.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
  if (FVN.packages.some(p => p.id === draft.pack)) pick.value = draft.pack;
  date.min = iso(new Date());
  date.max = iso(new Date(Date.now() + 365 * 864e5));
  if (draft.date >= date.min) date.value = draft.date;

  function sync() {
    out.textContent = guests;
    $$('.q-step button', form).forEach(b => b.disabled = +b.dataset.d < 0 ? guests <= 1 : guests >= 10);
    $('.q-total', form).textContent = money(pack().price * guests);
    const all = FVN.sessions(pack());
    buoi.innerHTML = all.map(v => `<option value="${v}">${v}</option>`).join('');
    buoi.value = all.includes(session) ? session : all[0];
    showHours();
  }
  function showHours() { form.elements.hours.value = pack().slots?.[buoi.value] || pack().hours; }
  function mark(bad) {
    const label = $('[data-label="date"]', form);
    label.textContent = bad ? 'Chọn ngày bay' : 'Ngày bay';
    label.parentElement.classList.toggle('bad', bad);
    date.setAttribute('aria-invalid', bad);
    alertBox.textContent = bad ? 'Chọn ngày bay' : '';
  }

  sync();
  pick.addEventListener('change', sync);
  buoi.addEventListener('change', () => { session = buoi.value; showHours(); });
  date.addEventListener('input', () => mark(false));
  $('.q-step', form).addEventListener('click', e => {
    const b = e.target.closest('[data-d]');
    if (b) { guests = Math.min(10, Math.max(1, guests + +b.dataset.d)); sync(); }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = !date.value || date.value < date.min || date.value > date.max;
    mark(bad);
    if (bad) return date.focus();
    Object.assign(draft, {pack: pick.value, date: date.value, session, guests});
    delete draft.slot;
    /* bớt khách thì lượt quay flycam đã chọn trước đó không còn khớp */
    if (Object.values(draft.addons || {}).reduce((a, b) => a + b, 0) > guests) draft.addons = {};
    try {
      sessionStorage.setItem('fvn-draft', JSON.stringify(draft));
      location.href = `dat-bay.html?goi=${pick.value}#tiep`;
    } catch { location.href = `dat-bay.html?goi=${pick.value}`; }
  });
})();
