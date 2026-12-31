/* Nhiều thứ tiếng. Web viết bằng tiếng Việt; khi chọn tiếng khác, chữ trên trang được thay theo js/lang/<mã>.js.
   Dữ liệu trong data.js giữ nguyên (buổi bay còn là khoá xử lý), chỉ đổi lúc hiển thị.
   Mở thẳng một thứ tiếng: thêm ?lang=en (ru, ko, zh) vào địa chỉ. Tệp này nạp trong <head> để trang không chớp tiếng Việt. */
const LANGS = ['vi', 'en', 'ru', 'ko', 'zh'];
const LANG = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  const asked = LANGS.includes(q) ? q : null;
  try {
    if (asked) localStorage.setItem('fvn-lang', asked);
    const saved = localStorage.getItem('fvn-lang');
    return asked || (LANGS.includes(saved) ? saved : 'vi');
  } catch { return asked || 'vi'; }
})();

/* T(câu tiếng Việt) → câu theo tiếng đang chọn. Chữ trên trang được đổi tự động, chỉ cần gọi T() cho chữ
   không hiện trên trang (lịch). T.en() luôn trả tiếng Anh: dùng cho tin nhắn, email gửi Fly Vietnam. */
const I18N = (() => {
  const dicts = {};
  const two = n => String(n).padStart(2, '0');
  const group = (n, sep) => n.replace(/\./g, sep);
  const plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c;

  /* cách viết số, ngày và câu ghép của từng tiếng */
  const FORMS = {
    en: {
      money: n => `${group(n, ',')} VND`, minutes: n => `${n} minutes`, kg: n => `${n} kg`,
      guests: n => `${n} ${+n === 1 ? 'guest' : 'guests'}`,
      date: (d, m, y) => `${+d} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]} ${y}`,
      days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      person: n => `Guest ${n}`, book: p => `Book now · ${p}`, guest: n => `Guest ${n} (kg)`, film: t => `Watch film ${t}`,
      range: (p, a, b) => `${p}: each guest ${a} to ${b} kg.`, max: (p, n) => `${p} takes up to ${n} kg.`,
      enlarge: x => `Enlarge: ${x}`, photoOf: x => `Photo of ${x}`, add: x => `Add ${x}`, remove: x => `Remove ${x}`,
      copy: x => `Copy ${x}`, copied: x => `Copied ${x}`, code: x => `Colour code: ${x}`, step: (n, x) => `Step ${n}: ${x}`,
      progress: (a, b) => `Tap to follow: ${a}/${b} items checked.`,
      qr: (p, c) => `QR code to transfer ${p}, reference ${c}`,
      notice: app => `your booking is only saved on this device. Send it by Zalo or email so Fly Vietnam can receive it, confirm and give you the flight time${app ? ' on ' + app : ''}.`,
    },
    ru: {
      money: n => `${group(n, ' ')} VND`, minutes: n => `${n} мин`, kg: n => `${n} кг`,
      guests: n => `${n} ${plural(+n, 'гость', 'гостя', 'гостей')}`,
      date: (d, m, y) => `${two(d)}.${two(m)}.${y}`,
      days: ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
      person: n => `Гость ${n}`, book: p => `Забронировать · ${p}`, guest: n => `Гость ${n} (кг)`, film: t => `Фильм ${t}`,
      range: (p, a, b) => `${p}: вес гостя от ${a} до ${b} кг.`, max: (p, n) => `${p}: не более ${n} кг.`,
      enlarge: x => `Увеличить: ${x}`, photoOf: x => `Фото: ${x}`, add: x => `Добавить: ${x}`, remove: x => `Убрать: ${x}`,
      copy: x => `Скопировать ${x}`, copied: x => `Скопировано ${x}`, code: x => `Код цвета: ${x}`, step: (n, x) => `Шаг ${n}: ${x}`,
      progress: (a, b) => `Нажимайте для отметки: проверено ${a}/${b}.`,
      qr: (p, c) => `QR-код для перевода ${p}, назначение ${c}`,
      notice: app => `заказ пока сохранён только на вашем устройстве. Отправьте его в Zalo или по почте, чтобы Fly Vietnam получил заказ, подтвердил и сообщил время вылета${app ? ' в ' + app : ''}.`,
    },
    ko: {
      money: n => `${group(n, ',')} VND`, minutes: n => `${n}분`, kg: n => `${n} kg`,
      guests: n => `${n}명`,
      date: (d, m, y) => `${y}.${two(m)}.${two(d)}`,
      days: ['(일)', '(월)', '(화)', '(수)', '(목)', '(금)', '(토)'],
      person: n => `손님 ${n}`, book: p => `예약하기 · ${p}`, guest: n => `손님 ${n} (kg)`, film: t => `영상 보기 ${t}`,
      range: (p, a, b) => `${p}: 1인 체중 ${a}–${b} kg.`, max: (p, n) => `${p}은(는) 최대 ${n} kg까지 가능합니다.`,
      enlarge: x => `크게 보기: ${x}`, photoOf: x => `${x} 사진`, add: x => `${x} 추가`, remove: x => `${x} 빼기`,
      copy: x => `${x} 복사`, copied: x => `${x} 복사했습니다`, code: x => `색상 코드: ${x}`, step: (n, x) => `${n}단계: ${x}`,
      progress: (a, b) => `눌러서 확인: ${a}/${b}개 점검 완료.`,
      qr: (p, c) => `${p} 이체용 QR 코드, 이체 메모 ${c}`,
      notice: app => `예약은 아직 이 기기에만 저장되어 있습니다. Zalo나 이메일로 보내 주시면 Fly Vietnam이 확인하고 ${app ? app + '(으)로 ' : ''}비행 시간을 알려 드립니다.`,
    },
    zh: {
      money: n => `${group(n, ',')} 越南盾`, minutes: n => `${n}分钟`, kg: n => `${n}公斤`,
      guests: n => `${n}人`,
      date: (d, m, y) => `${y}年${+m}月${+d}日`,
      days: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
      person: n => `客人${n}`, book: p => `立即预订 · ${p}`, guest: n => `客人${n}（公斤）`, film: t => `观看影片 ${t}`,
      range: (p, a, b) => `${p}：每位客人体重 ${a}–${b} 公斤。`, max: (p, n) => `${p} 最多承载 ${n} 公斤。`,
      enlarge: x => `放大：${x}`, photoOf: x => `${x} 图片`, add: x => `增加${x}`, remove: x => `减少${x}`,
      copy: x => `复制${x}`, copied: x => `已复制 ${x}`, code: x => `色值：${x}`, step: (n, x) => `第${n}步：${x}`,
      progress: (a, b) => `点击记录：已检查 ${a}/${b} 项。`,
      qr: (p, c) => `转账 ${p} 的二维码，备注 ${c}`,
      notice: app => `订单目前只保存在您的设备上。请通过 Zalo 或邮件发送，以便 Fly Vietnam 接收、确认并${app ? '通过 ' + app + ' ' : ''}通知飞行时间。`,
    },
  };

  function translator(lang) {
    if (lang === 'vi') return s => s;
    const F = FORMS[lang], same = (x, out) => out === x ? null : out;

    /* câu ghép từ số, ngày, tên gói */
    const RULES = [
      [/^([\d.]+) đ$/, (m, n) => F.money(n)],
      [/^(\d+(?:–\d+)?) phút$/, (m, n) => F.minutes(n)],
      [/^(\d+(?:–\d+)?) kg$/, (m, n) => F.kg(n)],
      [/^(\d+) khách$/, (m, n) => F.guests(n)],
      [/^(\d\d)\/(\d\d)\/(\d{4})$/, (m, d, mo, y) => F.date(d, mo, y)],
      [/^(?:CN|Chủ Nhật) (\d\d\/.+)$/, (m, d) => `${F.days[0]} ${one(d)}`],
      [/^Th(?:ứ)? ?([2-7]) (\d\d\/.+)$/, (m, n, d) => `${F.days[n - 1]} ${one(d)}`],
      [/^(.+) × (\d+) khách$/, (m, p, n) => `${one(p)} × ${F.guests(n)}`],
      [/^Đặt bay ([\d.]+ đ)$/, (m, p) => F.book(one(p))],
      [/^(.+) × (\d+)$/, (m, x, n) => same(x, one(x)) && `${one(x)} × ${n}`],
      [/^Khách (\d+) \(kg\)$/, (m, n) => F.guest(n)],
      [/^Khách (\d+)$/, (m, n) => F.person(n)],
      [/^(.+): mỗi khách từ (\d+) đến (\d+) kg\.$/, (m, p, a, b) => F.range(p, a, b)],
      [/^(.+) nhận tối đa (\d+) kg\.$/, (m, p, n) => F.max(p, n)],
      [/^Xem phim (.+)$/, (m, t) => F.film(t)],
      [/^Phóng to: (.+)$/, (m, x) => F.enlarge(one(x))],
      [/^Ảnh gói (.+)$/, (m, x) => F.photoOf(x)],
      [/^Thêm (.+)$/, (m, x) => F.add(one(x))],
      [/^Bớt (.+)$/, (m, x) => F.remove(one(x))],
      [/^Sao chép (.+)$/, (m, x) => F.copy(one(x))],
      [/^Đã sao chép (#\w+)$/, (m, x) => F.copied(x)],
      [/^Mã màu: (.+)$/, (m, x) => F.code(x)],
      [/^Bước (\d+): (.+)$/, (m, n, x) => F.step(n, one(x))],
      [/^(\d+)\. (.+)$/, (m, n, x) => same(x, one(x)) && `${n}. ${one(x)}`],
      [/^Bấm thử để theo dõi: (\d+)\/(\d+) mục đã kiểm tra\.$/, (m, a, b) => F.progress(a, b)],
      [/^Mã QR chuyển khoản ([\d.]+ đ), nội dung (.+)$/, (m, p, c) => F.qr(one(p), c)],
      [/^đơn mới được lưu trên máy bạn\..*báo giờ bay(?: qua (.+))?\.$/, (m, app) => F.notice(app)],
      [/^(.+) (20\d\d)$/, (m, x, y) => same(x, one(x)) && `${one(x)} ${y}`],
    ];

    function one(c) {
      const D = dicts[lang] || {};
      if (Object.hasOwn(D, c)) return D[c];
      for (const [re, fn] of RULES) { const m = c.match(re); const out = m && fn(...m); if (out) return out; }
      const parts = c.split(/(\s*·\s*)/);
      return parts.length > 1 ? parts.map((p, i) => i % 2 || !p ? p : one(p)).join('') : c;
    }

    return s => {
      const [, before, core, after] = String(s).match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!core) return s;
      const key = core.replace(/\s+/g, ' ').normalize('NFC');
      const out = one(key);
      return out === key ? s : before + out + after;
    };
  }

  /* đổi chữ trên trang: phần có sẵn, và mọi phần mã thêm vào sau đó */
  function start() {
    document.documentElement.lang = LANG === 'zh' ? 'zh-CN' : LANG;
    const ATTRS = ['alt', 'aria-label', 'placeholder', 'title', 'data-soon', 'content'];
    const skip = el => !el || el.closest('script, style, textarea, [translate="no"]');
    const text = n => {
      const p = n.parentElement;
      if (skip(p)) return;
      const out = T(n.data);
      if (out === n.data) return;
      /* ô chọn không khai value: giữ giá trị tiếng Việt cho phần xử lý */
      if (p.tagName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', n.data);
      n.data = out;
    };
    const attr = (el, a) => {
      if (!el.hasAttribute(a) || el.closest('[translate="no"]') || (a === 'content' && el.name !== 'description')) return;
      const v = el.getAttribute(a), out = T(v);
      if (out !== v) el.setAttribute(a, out);
    };
    const walk = n => {
      if (n.nodeType === 3) return text(n);
      if (n.nodeType !== 1) return;
      ATTRS.forEach(a => attr(n, a));
      n.childNodes.forEach(walk);
    };
    new MutationObserver(list => list.forEach(m => {
      if (m.type === 'childList') m.addedNodes.forEach(walk);
      else if (m.type === 'characterData') text(m.target);
      else attr(m.target, m.attributeName);
    })).observe(document.documentElement, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS});
    walk(document.documentElement);
  }

  return {
    translator,
    /* tệp tiếng gọi vào đây; nạp xong tiếng đang chọn thì bắt đầu đổi chữ */
    add(lang, dict) { dicts[lang] = dict; if (lang === LANG) start(); },
  };
})();

const T = I18N.translator(LANG);
T.en = I18N.translator(LANG === 'vi' ? 'vi' : 'en');

/* tiếng Anh luôn nạp kèm (cho tin nhắn gửi đi), rồi tới tiếng đang chọn */
if (LANG !== 'vi') [...new Set(['en', LANG])].forEach(l => document.write(`<script src="js/lang/${l}.js"><\/script>`));
