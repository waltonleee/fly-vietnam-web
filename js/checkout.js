/* Đặt bay: 2 bước, tính tiền, kiểm tra dữ liệu, tạo phiếu.
   Chưa có máy chủ: đơn lưu trên máy khách và chỉ tới Fly Vietnam khi khách gửi qua Zalo hoặc email. */
(function () {
  const form = $('#form'), company = FVN.company, pay = FVN.payment;
  const store = {
    get(k, box = localStorage) { try { return JSON.parse(box.getItem(k)); } catch { return null; } },
    set(k, v, box = localStorage) { try { box.setItem(k, JSON.stringify(v)); } catch { /* chế độ riêng tư */ } }
  };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const vnDate = s => s ? s.split('-').reverse().join('/') : '';
  const pack = () => FVN.packages.find(p => p.id === state.pack);
  const phoneText = s => s.dial && s.dial !== '+84' ? `${s.dial} ${s.phone}` : s.phone;
  const siteOf = s => FVN.sites[FVN.packages.find(p => p.id === s.pack).kind];
  const pickupText = s => s.transport === 'self' ? `Tự đến điểm bay · ${siteOf(s)}` : s.pickup || (s.transport ? 'Đón tại khách sạn, báo tên khách sạn sau' : 'Báo sau');

  const fresh = () => ({pack: 'paragliding', date: '', session: 'Sáng', guests: 1, addons: {}, name: '', dial: '+84', phone: '', channel: 'Zalo', transport: 'hotel', pickup: '', note: '', weights: [], agree: false, method: 'bank'});
  const state = Object.assign(fresh(), store.get('fvn-draft', sessionStorage) || {});
  const wanted = new URLSearchParams(location.search).get('goi');
  if (FVN.packages.some(p => p.id === wanted)) state.pack = wanted;
  if (!pack()) state.pack = 'paragliding';
  if (!(state.method === 'bank' || state.method === 'site' && pay.payOnSite)) state.method = 'bank';
  let step = 1;
  /* buổi đang áp dụng: gói bay đêm chỉ có buổi tối, đổi lại gói khác thì về đúng buổi khách đã chọn */
  const session = () => { const all = FVN.sessions(pack()); return all.includes(state.session) ? state.session : all[0]; };
  const atSession = s => s ? 'buổi ' + s.toLowerCase() : '';
  function renderSession() {
    const box = $('#session'), all = FVN.sessions(pack());
    if (box.dataset.all !== all.join()) {
      box.dataset.all = all.join();
      box.innerHTML = all.map(v => `<label><input type="radio" name="session" value="${v}"><span>${v}</span></label>`).join('');
    }
    $$('input', box).forEach(r => r.checked = r.value === session());
  }

  /* ---------- tiền ---------- */
  function lines() {
    const p = pack();
    const out = [[`${p.name} × ${state.guests}`, p.price * state.guests]];
    FVN.addons.forEach(a => { const n = state.addons[a.id] || 0; if (n) out.push([`${a.name} × ${n}`, a.price * n]); });
    return out;
  }
  const total = () => lines().reduce((s, [, v]) => s + v, 0);
  const filmed = () => FVN.addons.reduce((s, a) => s + (state.addons[a.id] || 0), 0);

  /* ---------- dựng các lựa chọn ---------- */
  $('#packages').innerHTML = FVN.packages.map(p => `<label class="choice">
    <input type="radio" name="pack" value="${p.id}">
    <img src="media/thumb/${p.photo}.jpg" alt="">
    <span><b>${p.name}</b><small>${p.duration} · ${p.hours}</small><span class="p">${money(p.price)}</span></span></label>`).join('');
  $('#addons').innerHTML = FVN.addons.map(a => `<div class="addon"><div><b>${a.name} · ${money(a.price)}</b><small>${a.desc}</small></div>
    <div class="stepper"><button type="button" data-qty="${a.id}" data-d="-1" aria-label="Bớt ${a.name}">−</button><output data-out="${a.id}">0</output><button type="button" data-qty="${a.id}" data-d="1" aria-label="Thêm ${a.name}">+</button></div></div>`).join('');

  const methods = [
    {id: 'bank', on: true, title: 'Chuyển khoản qua mã QR', desc: 'Quét bằng ứng dụng ngân hàng, số tiền và nội dung được điền sẵn.', tags: ['VietQR', 'Ngân hàng Việt Nam'],
      hint: 'Bấm Đặt bay để tạo đơn. Chưa cần chuyển tiền: bạn chỉ chuyển sau khi Fly Vietnam xác nhận.',
      stages: ['Bạn gửi đơn', 'Fly Vietnam xác nhận và báo giờ bay', 'Bạn chuyển khoản và gửi biên lai', 'Đi bay']},
    {id: 'site', on: pay.payOnSite, title: 'Trả tại điểm bay', desc: 'Không cần chuyển trước, bạn trả khi gặp nhân viên.', tags: [],
      hint: 'Bấm Đặt bay để tạo đơn. Bạn trả tiền khi đến điểm bay.',
      stages: ['Bạn gửi đơn', 'Fly Vietnam xác nhận và báo giờ bay', 'Đi bay và trả tiền tại chỗ']}
  ].filter(m => m.on);
  $('#methods').innerHTML = methods.map(m => `<label class="choice"><input type="radio" name="method" value="${m.id}"><span class="radio" aria-hidden="true"></span><span><b>${m.title}</b><small>${m.desc}</small>${m.tags.length ? `<span class="tags">${m.tags.map(t => `<i>${t}</i>`).join('')}</span>` : ''}</span></label>`).join('');

  function renderWeights() {
    const p = pack();
    $('#weightHint').textContent = `${p.name}: mỗi khách từ 20 đến ${p.maxKg} kg.`;
    state.weights.length = state.guests;
    $('#weights').innerHTML = Array.from({length: state.guests}, (_, i) => `<label class="field">Khách ${i + 1} (kg)
      <input type="number" inputmode="decimal" name="w${i}" min="20" max="${p.maxKg}" value="${esc(state.weights[i] || '')}"><span class="err" data-err="w${i}"></span></label>`).join('');
  }

  function summary() {
    const p = pack();
    renderSession();
    $('#sumPhoto').src = `media/thumb/${p.photo}.jpg`;
    $('#sumName').textContent = p.name;
    $('#sumWhen').textContent = [vnDate(state.date) || 'Chưa chọn ngày', atSession(session()), state.guests + ' khách'].join(' · ');
    $('#sumLines').innerHTML = lines().map(([t, v]) => `<li><span>${t}</span><span>${money(v)}</span></li>`).join('');
    $('#sumTotal').textContent = money(total());
    const day = state.date ? new Date(state.date + 'T12:00:00').toLocaleDateString('vi-VN', {weekday: 'short'}) + ' ' + vnDate(state.date) : 'Chưa chọn ngày';
    $('#h1Pack').textContent = p.name;
    $('#heldName').textContent = p.name;
    $('#heldWhen').textContent = `· ${day} · ${atSession(session())} · ${state.guests} khách`;
    $('#billLines').innerHTML = $('#sumLines').innerHTML;
    $('#billTotal').textContent = money(total());
    $('#pay').textContent = `Đặt bay ${money(total())}`;
    $('#payHint').textContent = methods.find(m => m.id === state.method)?.hint || '';
    $('#guests').textContent = state.guests;
    $('#pickupField').hidden = state.transport !== 'hotel';
    $('#selfPlace').textContent = siteOf(state);
    $$('[data-out]').forEach(o => o.textContent = state.addons[o.dataset.out] || 0);
    $$('[data-qty]').forEach(b => {
      const d = +b.dataset.d, id = b.dataset.qty;
      b.disabled = id === 'guests' ? (d < 0 ? state.guests <= 1 : state.guests >= 10)
        : (d < 0 ? !state.addons[id] : filmed() >= state.guests);
    });
    store.set('fvn-draft', state, sessionStorage);
  }

  /* ---------- kiểm tra ---------- */
  function check(n) {
    const bad = {}, p = pack();
    if (n === 1) {
      const today = iso(new Date());
      if (!state.date) bad.date = 'Bạn chọn ngày bay nhé.';
      else if (state.date < today) bad.date = 'Ngày này đã qua.';
      else if (state.date > iso(new Date(Date.now() + 365 * 864e5))) bad.date = 'Chỉ nhận đặt trong vòng một năm.';
    }
    if (n === 2) {
      const digits = state.phone.replace(/[\s.\-()]/g, '');
      if (state.name.trim().length < 2) bad.name = 'Bạn nhập họ tên.';
      if (!(state.dial === '+84' ? /^(\+?84|0)?\d{9}$/ : /^\d{5,14}$/).test(digits)) bad.phone = state.dial === '+84' ? 'Số điện thoại chưa đúng. Ví dụ 912 345 678.' : 'Số điện thoại chưa đúng.';
      for (let i = 0; i < state.guests; i++) {
        const w = +state.weights[i];
        if (!w) bad['w' + i] = 'Nhập cân nặng.';
        else if (w < 20) bad['w' + i] = 'Cần từ 20 kg trở lên.';
        else if (w > p.maxKg) bad['w' + i] = `${p.name} nhận tối đa ${p.maxKg} kg.`;
      }
      if (!state.agree) bad.agree = 'Bạn xác nhận mục này để được bay.';
    }
    if (n === 2 && !methods.some(m => m.id === state.method)) bad.method = 'Bạn chọn một cách thanh toán.';
    return bad;
  }

  function showErrors(bad) {
    $$('[data-err]', form).forEach(el => {
      const msg = bad[el.dataset.err] || '';
      el.textContent = msg;
      const field = el.closest('.field');
      field?.classList.toggle('bad', !!msg);
      field?.querySelector('input')?.setAttribute('aria-invalid', !!msg);
    });
    const first = Object.keys(bad)[0];
    if (!first) return;
    const el = $(`[data-err="${first}"]`, form);
    el.setAttribute('role', 'alert');
    const input = form.querySelector(`[name="${first}"]:not(:disabled)`) || el.closest('.field, fieldset')?.querySelector('input:not(:disabled)');
    input?.focus({preventScroll: true});
    (el.closest('.field, fieldset') || el).scrollIntoView({block: 'center', behavior: calm.matches ? 'instant' : 'smooth'});
  }

  /* ---------- chuyển bước ---------- */
  function go(n, push = true) {
    for (let i = 1; i < n; i++) if (Object.keys(check(i)).length) { n = i; break; }
    step = n;
    if (n === 2) renderWeights();
    $$('.step').forEach(s => s.hidden = +s.dataset.step !== n);
    $$('#progress li').forEach((li, i) => {
      li.classList.toggle('on', i + 1 === n); li.classList.toggle('was', i + 1 < n);
      const b = $('button', li); b.disabled = i + 1 >= n; i + 1 === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
    });
    showErrors({});
    summary();
    if (push) history.pushState(null, '', '#buoc-' + n);
    else if (location.hash && location.hash !== '#buoc-' + n) history.replaceState(null, '', '#buoc-' + n);
  }

  /* ---------- phiếu ---------- */
  function newCode() {
    const abc = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', r = crypto.getRandomValues(new Uint8Array(4));
    return 'FVN-' + iso(new Date()).slice(2).replace(/-/g, '') + '-' + [...r].map(x => abc[x % abc.length]).join('');
  }
  /* khách xem tiếng nào khác tiếng Việt thì tin gửi đi viết tiếng Anh, để nhân viên đọc được */
  const orderEn = o => [
    `FLIGHT BOOKING ${o.code}`, `${o.packName} × ${o.guests} ${o.guests === 1 ? 'guest' : 'guests'}`,
    [`Date ${T.en(vnDate(o.date))}`, T.en(atSession(o.session)), 'Fly Vietnam to confirm the exact time'].filter(Boolean).join(', '),
    ...o.lines.map(([t, v]) => `- ${T.en(t)}: ${T.en(money(v))}`), `Total: ${T.en(money(o.total))}`, `Payment: ${T.en(o.methodName)}`,
    `Booked by: ${o.name}, ${phoneText(o)}`, o.channel ? `Please reply on ${o.channel}` : '', `Pick-up: ${T.en(pickupText(o))}`,
    `Weight: ${o.weights.join(', ')} kg`, o.note ? 'Notes: ' + o.note : ''
  ].filter(Boolean).join('\n');
  const orderText = o => LANG !== 'vi' ? orderEn(o) : [
    `ĐƠN ĐẶT BAY ${o.code}`, `${o.packName} × ${o.guests} khách`, [`Ngày ${vnDate(o.date)}`, atSession(o.session), 'giờ chính xác nhờ Fly Vietnam báo sau'].filter(Boolean).join(', '),
    ...o.lines.map(([t, v]) => `- ${t}: ${money(v)}`), `Tổng: ${money(o.total)}`, `Thanh toán: ${o.methodName}`,
    `Người đặt: ${o.name}, ${phoneText(o)}`, o.channel ? `Nhắn lại cho tôi qua ${o.channel}` : '', `Đón khách: ${pickupText(o)}`,
    `Cân nặng: ${o.weights.join(', ')} kg`, o.note ? 'Ghi chú: ' + o.note : ''
  ].filter(Boolean).join('\n');

  function download(blob, name) {
    const a = Object.assign(document.createElement('a'), {href: URL.createObjectURL(blob), download: name});
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function calendar(o) {
    /* chưa có giờ bay nên ghi sự kiện cả ngày */
    const day = o.date.replace(/-/g, ''), next = new Date(o.date + 'T12:00:00');
    next.setDate(next.getDate() + 1);
    const clean = s => String(s).replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Fly Vietnam//Dat bay//VI', 'BEGIN:VEVENT',
      `UID:${o.code}@flyvietnam`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
      `DTSTART;VALUE=DATE:${day}`, `DTEND;VALUE=DATE:${iso(next).replace(/-/g, '')}`, `SUMMARY:${clean(`${T('Bay cùng Fly Vietnam')}: ${o.packName}`)}`,
      `DESCRIPTION:${clean([`${T('Mã đơn')} ${o.code} (${T('chờ xác nhận')})`, T(atSession(o.session)), 'Hotline ' + company.phone].filter(Boolean).join('. '))}`,
      `LOCATION:${clean(T(FVN.packages.find(p => p.id === o.pack).kind === 'pm' ? FVN.sites.pm : company.address))}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    download(new Blob([ics], {type: 'text/calendar'}), o.code + '.ics');
  }

  let timer;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(timer); timer = setTimeout(() => t.classList.remove('show'), 2800);
  }
  async function copy(text, ok) {
    try { await navigator.clipboard.writeText(text); toast(ok); } catch { toast('Trình duyệt không cho sao chép tự động.'); }
  }

  const row = (t, v, c) => `<div><dt>${t}</dt><dd>${esc(v)}${c ? `<button type="button" class="copy" data-copy="${esc(c)}" aria-label="Sao chép ${t.toLowerCase()}">Sao chép</button>` : ''}</dd></div>`;
  const zalo = () => window.open(`https://zalo.me/${company.phoneRaw}`, '_blank', 'noopener');

  /* Khung trả tiền trên phiếu. Web không tự biết tiền đã về: khách báo, Fly Vietnam đối soát. */
  function payBox(o) {
    if (o.method !== 'bank') return `<section class="pay-box"><div class="pay-head"><h2>Trả tại điểm bay</h2><p class="amount">${money(o.total)}</p></div>
      <p class="pay-note">Bạn chưa cần chuyển trước khoản nào.</p></section>`;
    const b = pay.bank, ready = Boolean(b.bin && b.account);
    const url = ready && `https://img.vietqr.io/image/${encodeURIComponent(b.bin)}-${encodeURIComponent(b.account)}-qr_only.png?amount=${o.total}&addInfo=${encodeURIComponent(o.code)}&accountName=${encodeURIComponent(b.holder)}`;
    const missing = 'Chưa khai báo';
    return `<section class="pay-box"><div class="pay-head"><h2>Chuyển khoản</h2><p class="amount">${money(o.total)}</p></div>
      <p class="pay-note">Chỉ chuyển sau khi Fly Vietnam xác nhận đơn và báo giờ bay.</p>
      <div class="pay">
        <div class="qr">${ready ? `<img alt="Mã QR chuyển khoản ${money(o.total)}, nội dung ${o.code}" src="${esc(url)}">` : '<span>Mã QR mẫu<br>Chưa khai báo tài khoản nhận tiền, nên chưa chuyển khoản được.</span>'}</div>
        <dl class="review">
          ${row('Ngân hàng', ready ? b.name : missing)}${row('Số tài khoản', ready ? b.account : missing, ready && b.account)}${row('Chủ tài khoản', ready ? b.holder : missing)}
          ${row('Số tiền', money(o.total), String(o.total))}${row('Nội dung chuyển khoản', o.code, o.code)}
        </dl>
      </div>
      <div class="send">
        <button type="button" class="btn" data-act="paid" ${ready ? '' : 'disabled'}>Tôi đã chuyển khoản</button>
        ${ready ? `<button type="button" class="btn line" data-act="qr" data-url="${esc(url)}">Lưu ảnh QR</button>` : ''}
      </div></section>`;
  }

  const BEFORE = ['Đợi Fly Vietnam xác nhận và báo giờ bay rồi mới đến.', 'Mang giày thể thao, không đi dép.',
    'Không nhận người có bệnh tim mạch, huyết áp hoặc hen suyễn, phụ nữ mang thai, người đã uống rượu bia hoặc dùng chất kích thích.',
    'Giờ bay có thể đổi theo thời tiết và gió.'].map(t => `<li>${t}</li>`).join('');

  /* Sau khi khách báo chuyển khoản. Web không biết tiền đã về hay chưa nên chỉ ghi là đang chờ đối soát. */
  const sendButtons = `<div class="send"><button type="button" class="btn line" data-act="zalo">Gửi đơn qua Zalo</button><button type="button" class="btn line" data-act="mail">Gửi qua email</button></div>`;
  const reportedBox = o => `<div class="notice when"><span>Ngày bay</span><b>${vnDate(o.date)}</b>
      ${o.session ? `<p><span>Buổi bay</span>: <span>${o.session}</span></p>` : ''}<p>Giờ bay sẽ được Fly Vietnam báo cho bạn.</p>
      <p><span>Đón khách</span>: <span>${esc(pickupText(o))}</span></p></div>
    <section class="pay-box"><div class="pay-head"><h2>Đang chờ Fly Vietnam đối soát</h2><p class="amount">${money(o.total)}</p></div>
      <p class="pay-note">Bạn đã báo chuyển khoản. Fly Vietnam sẽ đối soát và nhắn lại cho bạn.</p>
      <div class="send"><button type="button" class="btn" data-act="paid">Gửi lại biên lai</button></div></section>
    <section class="pay-box"><h2>Chưa gửi đơn đặt bay?</h2><p class="pay-note">Gửi đơn để Fly Vietnam có đủ thông tin chuyến bay.</p>${sendButtons}</section>
    <section class="pay-box"><h2>Trước khi bay</h2><ul class="ticks">${BEFORE}</ul></section>`;

  /* Phiếu in: bố cục riêng cho một tờ A4, chỉ hiện khi in. Phần cắt cuối tờ dành cho nhân viên nên luôn là tiếng Việt. */
  function voucher(o) {
    const item = (t, v) => `<div><dt>${t}</dt><dd>${v}</dd></div>`;
    const own = v => `<span translate="no">${esc(v)}</span>`;
    const b = pay.bank, owing = o.method === 'bank' && !o.reported, ready = owing && Boolean(b.bin && b.account);
    const paid = o.method !== 'bank' ? 'Trả khi đến điểm bay' : o.reported ? 'Đã báo chuyển khoản, chờ đối soát' : 'Chưa thanh toán';
    return `<article class="voucher">
      <header><img src="media/brand/flyvietnam-mau.png" alt="Fly Vietnam" width="1416" height="432">
        <div><h2>Phiếu đặt bay</h2><p class="v-state">${o.reported ? 'Đã báo chuyển khoản' : 'Chờ xác nhận'}</p></div></header>
      <div class="v-rule" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="v-top"><h3>${o.packName}</h3><dl>${item('Mã đặt chỗ', own(o.code))}</dl></div>
      <dl class="v-row v-four">${item('Ngày bay', vnDate(o.date))}${item('Buổi bay', o.session || 'Được báo sau')}${item('Giờ bay', 'Được báo sau')}${item('Số khách', o.guests)}</dl>
      <dl class="v-row v-two">${item('Người đặt', `${own(o.name)}<br>${own(phoneText(o))}${o.channel ? ' · ' + own(o.channel) : ''}`)}${item('Đón khách', esc(pickupText(o)))}</dl>
      <dl class="v-weights"><div><dt>Cân nặng từng khách</dt></div>${o.weights.map((w, i) => item(`Khách ${i + 1}`, `${esc(w)} kg`)).join('')}</dl>
      ${o.note ? `<dl class="v-note">${item('Ghi chú', own(o.note))}</dl>` : ''}
      <table class="v-price">${o.lines.map(([t, v]) => `<tr><td>${t}</td><td>${money(v)}</td></tr>`).join('')}<tr class="v-sum"><td>Tổng cộng</td><td>${money(o.total)}</td></tr></table>
      <dl class="v-row v-two">${item('Thanh toán', o.methodName)}${item('Trạng thái', paid)}</dl>
      ${ready ? `<div class="v-bank"><img src="https://img.vietqr.io/image/${encodeURIComponent(b.bin)}-${encodeURIComponent(b.account)}-qr_only.png?amount=${o.total}&addInfo=${encodeURIComponent(o.code)}&accountName=${encodeURIComponent(b.holder)}" alt="" onerror="this.remove()">
        <div><dl>${item('Ngân hàng', own(b.name))}${item('Số tài khoản', own(b.account))}${item('Chủ tài khoản', own(b.holder))}${item('Nội dung chuyển khoản', own(o.code))}</dl>
        <p>Chỉ chuyển sau khi Fly Vietnam xác nhận đơn và báo giờ bay.</p></div></div>` : ''}
      <section class="v-before"><h4>Trước khi bay</h4><ul>${BEFORE}</ul></section>
      <footer><p><b>${company.legal}</b><br>${company.address}</p><p>Hotline ${company.phone}<br>${company.email}</p></footer>
      <section class="v-stub" translate="no"><h4>Phần dành cho nhân viên</h4>
        <dl>${item('Mã', esc(o.code))}${item('Khách', esc(`${o.name} · ${phoneText(o)}`))}${item('Gói', esc(`${o.packName} × ${o.guests}`))}${item('Ngày, buổi', esc([vnDate(o.date), o.session].filter(Boolean).join(' · ')))}${item('Cân nặng', esc(o.weights.join(', ') + ' kg'))}${item('Đón', esc(pickupText(o)))}${item('Tiền', esc(`${money(o.total)} · ${paid.toLowerCase()}`))}</dl></section>
    </article>`;
  }

  function ticket(o) {
    const stages = methods.find(m => m.id === o.method)?.stages || [];
    const reported = o.method === 'bank' && Boolean(o.reported), now = reported ? 2 : 0;
    $('#done').innerHTML = `<div class="ticket">
      <span class="status">${reported ? 'Đã báo chuyển khoản' : 'Chờ xác nhận'}</span>
      <h1 tabindex="-1">${reported ? 'Hẹn gặp bạn trên bầu trời' : 'Đã tạo đơn đặt bay'}</h1>
      <p class="code">${o.code}</p>
      <ol class="stages">${stages.map((t, i) => `<li${i === now ? ' class="on" aria-current="step"' : i < now ? ' class="done"' : ''}>${t}</li>`).join('')}</ol>
      ${reported ? reportedBox(o) : `<p class="notice"><b>Còn một bước:</b> đơn mới được lưu trên máy bạn. Hãy gửi đơn qua Zalo hoặc email để Fly Vietnam nhận đơn, xác nhận và báo giờ bay${o.channel ? ' qua ' + o.channel : ''}.</p>
      <div class="send">
        <button type="button" class="btn" data-act="zalo">Gửi đơn qua Zalo</button>
        <button type="button" class="btn line" data-act="mail">Gửi qua email</button>
      </div>
      ${payBox(o)}`}
      <dl class="review">
        ${row('Gói', `${o.packName} × ${o.guests} khách`)}${row('Ngày bay', vnDate(o.date))}${o.session ? row('Buổi bay', o.session) : ''}${row('Giờ bay', 'Được báo sau')}
        ${o.lines.map(([t, v]) => row(t, money(v))).join('')}${row('Tổng cộng', money(o.total))}${row('Thanh toán', o.methodName)}
        ${row('Người đặt', `${o.name}, ${phoneText(o)}`)}${row('Đón khách', pickupText(o))}${row('Hotline', company.phone)}
      </dl>
      <div class="send">
        <button type="button" class="btn line" data-act="ics">Thêm vào lịch</button>
        <button type="button" class="btn line" data-act="print">In phiếu</button>
        <button type="button" class="btn line" data-act="again">Đặt chuyến khác</button>
      </div></div>${voucher(o)}`;
    $('#booking').hidden = true; $('#done').hidden = false;
    const img = $('#done .qr img');
    if (img) img.onerror = () => {
      $('[data-act="qr"]', $('#done'))?.remove();
      img.replaceWith(Object.assign(document.createElement('span'), {textContent: 'Không tải được mã QR. Bạn chuyển theo thông tin tài khoản.'}));
    };
    $('#done').onclick = async e => {
      const c = e.target.closest('[data-copy]');
      if (c) return copy(c.dataset.copy, 'Đã sao chép');
      const button = e.target.closest('[data-act]'), act = button?.dataset.act;
      if (act === 'zalo') { copy(orderText(o), 'Đã sao chép đơn. Dán vào khung chat Zalo rồi gửi.'); zalo(); }
      if (act === 'mail') location.href = `mailto:${company.email}?subject=${encodeURIComponent((LANG !== 'vi' ? 'Flight booking ' : 'Đặt bay ') + o.code)}&body=${encodeURIComponent(orderText(o))}`;
      if (act === 'paid') {
        o.reported = Date.now();
        store.set('fvn-orders', (store.get('fvn-orders') || []).map(x => x.code === o.code ? o : x));
        /* sao chép trước khi mở tab Zalo, lúc trang còn đang được chọn */
        copy(LANG !== 'vi' ? `I have transferred ${T.en(money(o.total))} for booking ${o.code} (${o.name}, ${phoneText(o)}). Receipt attached.`
          : `Tôi đã chuyển khoản ${money(o.total)} cho đơn ${o.code} (${o.name}, ${phoneText(o)}). Tôi gửi kèm ảnh biên lai.`, 'Đã sao chép tin nhắn. Dán vào Zalo và gửi kèm ảnh biên lai.');
        zalo();
        ticket(o);
      }
      if (act === 'qr') {
        try {
          const res = await fetch(button.dataset.url);
          if (!res.ok) throw new Error(res.status);
          download(await res.blob(), o.code + '-qr.png');
        } catch { toast('Chưa lưu được. Bạn nhấn giữ vào mã QR để lưu ảnh.'); }
      }
      if (act === 'ics') calendar(o);
      if (act === 'print') print();
      if (act === 'again') location.href = 'dat-bay.html';
    };
    scrollTo({top: 0, behavior: 'instant'});
    $('#done h1').focus({preventScroll: true});
  }

  function submit() {
    const o = {...state, session: session(), code: newCode(), packName: pack().name, lines: lines(), total: total(), methodName: methods.find(m => m.id === state.method).title, created: Date.now()};
    store.set('fvn-orders', [o, ...(store.get('fvn-orders') || [])].slice(0, 5));
    /* xoá sạch form để bấm "quay lại" không tạo ra đơn thứ hai */
    Object.assign(state, fresh());
    fill();
    try { sessionStorage.removeItem('fvn-draft'); } catch { /* không sao */ }
    history.pushState(null, '', '#don=' + o.code);
    ticket(o);
  }

  /* ---------- sự kiện ---------- */
  form.addEventListener('input', e => {
    const {name, value, type, checked} = e.target;
    if (!name) return;
    if (/^w\d$/.test(name)) state.weights[+name.slice(1)] = value;
    else state[name] = type === 'checkbox' ? checked : value;
    const err = $(`[data-err="${name}"]`, form);
    if (err) { err.textContent = ''; err.closest('.field')?.classList.remove('bad'); e.target.removeAttribute('aria-invalid'); }
    summary();
  });
  form.addEventListener('click', e => {
    const b = e.target.closest('[data-qty]');
    if (!b) return;
    const id = b.dataset.qty, d = +b.dataset.d;
    if (id === 'guests') {
      state.guests = Math.min(10, Math.max(1, state.guests + d));
      /* bớt khách thì bớt luôn lượt quay cho khớp */
      [...FVN.addons].reverse().forEach(a => { while (filmed() > state.guests && state.addons[a.id]) state.addons[a.id]--; });
    } else state.addons[id] = Math.max(0, (state.addons[id] || 0) + d);
    summary();
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = check(step);
    if (Object.keys(bad).length) return showErrors(bad);
    if (step < 2) {
      go(step + 1);
      $('#progress').scrollIntoView({block: 'start', behavior: 'instant'});
      scrollBy(0, -90);
    } else {
      for (let i = 1; i <= 2; i++) if (Object.keys(check(i)).length) { go(i); return showErrors(check(i)); }
      submit();
    }
  });
  $('#booking').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(+b.dataset.go); });

  function route() {
    const code = location.hash.match(/^#don=(FVN-[\dA-Z-]+)$/)?.[1];
    const order = code && (store.get('fvn-orders') || []).find(o => o.code === code);
    if (order) return ticket(order);
    $('#done').hidden = true; $('#booking').hidden = false;
    go(Math.min(2, +(location.hash.match(/^#buoc-([123])$/)?.[1] || 1)), false);
  }
  addEventListener('popstate', route);

  /* đổ trạng thái đang có vào form */
  function fill() {
    const date = form.elements.date;
    date.min = iso(new Date());
    if (state.date < date.min) state.date = '';
    date.value = state.date;
    ['name', 'dial', 'phone', 'pickup', 'note'].forEach(k => form.elements[k].value = state[k]);
    form.elements.agree.checked = state.agree;
    form.elements.channel.value = state.channel; form.elements.transport.value = state.transport;
    $(`[name=pack][value="${state.pack}"]`).checked = true;
    $$('[name=method]', form).forEach(r => r.checked = !r.disabled && r.value === state.method);
    if (!$('[name=method]:checked', form)) state.method = '';
  }

  /* ---------- khởi động ---------- */
  fill();
  const last = (store.get('fvn-orders') || [])[0];
  if (last) { $('#recent').hidden = false; $('#recent').innerHTML = `Đơn gần nhất trên máy này: <a href="#don=${esc(last.code)}">${esc(last.code)}</a>`; }
  if (location.hash === '#tiep') {
    history.replaceState(null, '', '#buoc-1');
    go(1, false);
    if (!Object.keys(check(1)).length) go(2);
  } else route();
})();
