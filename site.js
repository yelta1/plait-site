/* ============================================================
   НАСТРОЙКИ — меняются только здесь
   ============================================================ */
const CONFIG = {
  whatsapp: '77000000000',          // номер WhatsApp: только цифры, с 7 в начале
  phone: '+77000000000',            // телефон для звонка
  phoneLabel: '+7 7XX XXX XX XX',   // как номер показывается на сайте
  instagram: 'plait.kz',            // аккаунт Instagram без @
  metaPixelId: ''                   // ID пикселя Meta; пусто — пиксель не грузится
};

/* ============================================================
   Казахский текст. Русский берётся из самой страницы.
   ============================================================ */
const KK = {
  skip: 'Мазмұнға өту',
  n_services: 'Қызметтер', n_tariffs: 'Тарифтер', n_steps: 'Кезеңдер', n_faq: 'Сұрақтар',
  cta: 'Өтінім қалдыру',
  h1: 'Бизнеске арналған полиграфия, брендинг және дизайн. <span class="muted">Кафе мен мейрамханаларға арналған QR‑мәзір.</span>',
  lead: 'Идеядан дайын өнімге дейін: дизайн, мәзір мен брендтелген өнімді басып шығару, QR арқылы электрондық мәзір. Алматы және бүкіл Қазақстан.',
  see_tariffs: 'Тарифтерді көру',
  hand: 'Идеядан нәтижеге дейін',
  float_k: 'QR-мәзір',
  float_t: 'Бағалар мен тағамдар қайта басып шығарусыз жаңартылады',
  s_h: 'Біз не істейміз',
  s_p: 'Кафе мен мейрамханаларға арналған мәзір — біздің негізгі бағытымыз. Оның айналасында полиграфия, брендинг және сыйлықтар.',
  s1_t: 'Кафе мен мейрамханаларға арналған QR-мәзір',
  s1_p: 'Қонақ үстелдегі кодты сканерлеп, мәзірді телефонынан ашады. Бағалар мен тағамдарды өзіңіз өзгертесіз.',
  s2_t: 'Қағаз мәзірдің дизайны мен басылымы',
  s2_p: 'Мәзірдің, бар картасының және үстел тенттерінің макетін жасап, басып шығарамыз.',
  s3_t: 'Полиграфия',
  s3_p: 'Визиткалар, парақшалар, буклеттер, жапсырмалар және үстелге арналған QR-кодты тақтайшалар.',
  s4_t: 'Брендтелген өнім',
  s4_p: 'Логотипіңіз бар стақандар, пакеттер, саптыаяқтар, футболкалар және қораптар.',
  s5_t: 'Кәдесыйлар мен сыйлықтар',
  s5_p: 'Қонақтар мен серіктестерге арналған күнтізбелер, күнделіктер, сыйлық жиынтықтары және сертификаттар.',
  t_h: 'QR-мәзір тарифтері. <span class="muted">Құнын мекемеңізге қарай есептейміз.</span>',
  t1: 'Базалық', t2: 'Стандарт', t3: 'Премиум',
  t1_for: 'Қонақтың телефонындағы мәзір.',
  t2_for: 'Қонақ тапсырысты өзі жинайды.',
  t3_for: 'Даяшылары бар зал үшін.',
  f_menu: 'QR-код арқылы электрондық мәзір',
  f_update: 'Бағалар мен тағамдарды жаңарту',
  f_all1: 'Базалықтағының бәрі',
  f_cart: 'Қонаққа арналған себет',
  f_report: 'Әр үстел бойынша есеп',
  f_all2: 'Стандарттағының бәрі',
  f_call: 'Даяшыны шақыру',
  f_accounts: 'Даяшылардың аккаунттары',
  f_analytics: 'Кеңейтілген аналитика',
  price_btn: 'Құнын білу',
  iiko: '<b>+ iiko-мен интеграция</b> — кез келген тарифке',
  st_h: 'Қалай жұмыс істейміз: 4 қадам',
  st1_t: 'Өтінім', st1_p: 'WhatsApp-қа жазасыз немесе сайтта өтінім қалдырасыз.',
  st2_t: 'Есептеу және демо', st2_p: 'Құнын есептеп, мәзірдің қалай көрінетінін көрсетеміз.',
  st3_t: 'Дизайнды келісу', st3_p: 'Түзетулер енгізіп, макетті сізбен бірге бекітеміз.',
  st4_t: 'Іске қосу немесе басып шығару және жеткізу', st4_p: 'QR-мәзірді қосамыз немесе тиражды басып шығарып, жеткіземіз.',
  q_h: 'Жиі қойылатын сұрақтар',
  q_p: 'Жауап таппасаңыз — бізге жазыңыз.',
  q_link: 'WhatsApp-та сұрақ қою',
  q1: 'QR-мәзірді қосуға қанша уақыт кетеді?',
  a1: 'Әдетте позициялар мен бағаларды жібергеннен кейін бір-үш күн. Нақты мерзімді есептеу кезінде айтамыз.',
  q2: 'Басқа қалаларда жұмыс істейсіздер ме?',
  a2: 'Иә, бүкіл Қазақстан бойынша. QR-мәзірді қашықтан қосамыз, баспа өнімін жеткізу арқылы жібереміз.',
  q3: 'Шағын тираж тапсыруға бола ма?',
  a3: 'Иә, шағын тираждарды да басып шығарамыз. Ең аз көлем өнімге байланысты, оны есептеу кезінде айтамыз.',
  q4: 'Өз дизайнерлеріңіз бар ма?',
  a4: 'Иә, дизайнды өзіміз жасаймыз: мәзір мен визиткадан бастап векторлық логотипке дейін.',
  c_h: 'Есептеуге өтінім',
  c_p: 'Форманы толтырыңыз — дайын хабарламамен WhatsApp ашылады. Бүкіл Қазақстан бойынша жұмыс істейміз.',
  phone: 'Телефон',
  l_name: 'Атыңыз', l_phone: 'Телефон', l_need: 'Не қажет',
  e_name: 'Сізге қалай жүгінуге болатынын жазыңыз.',
  e_phone: 'Телефон нөмірін жазыңыз.',
  e_need: 'Тапсырманы қысқаша сипаттаңыз: мысалы, 12 үстелге QR-мәзір.',
  c_note: 'Хабарламаңызбен WhatsApp ашылады — тек «Жіберу» түймесін басу қалады.',
  cl_h: 'Мекемеңіздің мәзірін талқылайық',
  cl_p: 'Құнын есептеп, WhatsApp-та демо көрсетеміз.',
  ft_lede: 'Кафе мен мейрамханаларға арналған полиграфия, брендинг, дизайн және QR-мәзір. Алматы және бүкіл Қазақстан.',
  ft_qr: 'QR-мәзір', ft_paper: 'Қағаз мәзір', ft_brand: 'Брендинг', ft_gifts: 'Кәдесыйлар',
  ft_company: 'Компания', ft_contacts: 'Байланыс',
  credits: 'Фото: Unsplash'
};

/* Тексты сообщений в WhatsApp */
const MSG = {
  ru: {
    general: 'Здравствуйте! Хочу оставить заявку.',
    question: 'Здравствуйте! У меня вопрос.',
    tariff: t => `Здравствуйте! Хочу узнать стоимость тарифа «${t}» QR-меню.`,
    form: (n, p, w) => `Здравствуйте! Меня зовут ${n}.\nТелефон: ${p}\nНужно: ${w}`,
    tariffs: { t1: 'Базовый', t2: 'Стандарт', t3: 'Премиум' },
    fix: 'Заполните поля: {n}.',
    title: 'QR-меню и полиграфия для кафе — Plait, Алматы',
    menu: 'Меню', langs: 'Язык сайта', nav: 'Основное меню'
  },
  kk: {
    general: 'Сәлеметсіз бе! Өтінім қалдырғым келеді.',
    question: 'Сәлеметсіз бе! Менің сұрағым бар.',
    tariff: t => `Сәлеметсіз бе! QR-мәзірдің «${t}» тарифінің құнын білгім келеді.`,
    form: (n, p, w) => `Сәлеметсіз бе! Менің атым ${n}.\nТелефон: ${p}\nҚажет: ${w}`,
    tariffs: { t1: 'Базалық', t2: 'Стандарт', t3: 'Премиум' },
    fix: 'Толтыру керек өрістер: {n}.',
    title: 'Кафеге арналған QR-мәзір және полиграфия — Plait, Алматы',
    menu: 'Мәзір', langs: 'Сайт тілі', nav: 'Негізгі мәзір'
  }
};

(() => {
  let lang = 'ru';
  const RU = {};
  const waUrl = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

  /* ---------- Meta Pixel ---------- */
  const track = (ev, params) => { try { window.fbq && window.fbq('track', ev, params || {}); } catch (e) {} };
  if (CONFIG.metaPixelId) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', CONFIG.metaPixelId);
    window.fbq('track', 'PageView');
  }

  /* ---------- Contact links ---------- */
  const linkFor = el => {
    const kind = el.dataset.wa;
    if (kind === 'tariff') return waUrl(MSG[lang].tariff(MSG[lang].tariffs[el.dataset.tariff]));
    return waUrl(MSG[lang][kind] || MSG[lang].general);
  };
  const setLinks = () => {
    document.querySelectorAll('[data-wa]').forEach(el => {
      if (el.tagName !== 'A') return;
      el.href = linkFor(el);
      el.target = '_blank'; el.rel = 'noopener';
    });
    document.querySelectorAll('[data-contact="ig"]').forEach(el => { el.href = `https://instagram.com/${CONFIG.instagram}`; el.target = '_blank'; el.rel = 'noopener'; if (el.textContent.startsWith('@')) el.textContent = '@' + CONFIG.instagram; });
    document.querySelectorAll('[data-contact="tel"]').forEach(el => { el.href = `tel:${CONFIG.phone}`; if (el.textContent.startsWith('+')) el.textContent = CONFIG.phoneLabel; });
    document.querySelectorAll('[data-contact="wa"]').forEach(el => { if (el.textContent.startsWith('+')) el.textContent = CONFIG.phoneLabel; });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-wa], a[data-contact]');
    if (!a) return;
    track('Contact', { method: a.dataset.contact || 'whatsapp' });
  });

  /* ---------- Language ---------- */
  const apply = next => {
    lang = next;
    document.documentElement.lang = lang === 'kk' ? 'kk' : 'ru';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (!(k in RU)) RU[k] = el.innerHTML;
      const html = lang === 'kk' && KK[k] ? KK[k] : RU[k];
      if (el.innerHTML !== html) el.innerHTML = html;
      if (el.dataset.text !== undefined) el.dataset.text = el.textContent;
    });
    const m = MSG[lang];
    document.title = m.title;
    const t = document.querySelector('.nav__toggle'); if (t) t.setAttribute('aria-label', m.menu);
    const g = document.querySelector('.lang'); if (g) g.setAttribute('aria-label', m.langs);
    const n = document.querySelector('.nav__links'); if (n) n.setAttribute('aria-label', m.nav);
    const f = document.getElementById('lead-form'); if (f) f.dataset.fix = m.fix;
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    setLinks();
    try { localStorage.setItem('plait-lang', lang); } catch (e) {}
  };
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => apply(b.dataset.lang)));
  let saved = 'ru';
  try { saved = localStorage.getItem('plait-lang') || (location.hash === '#kz' ? 'kk' : 'ru'); } catch (e) {}
  apply(saved === 'kk' ? 'kk' : 'ru');

  /* ---------- Form → WhatsApp ----------
     system.js checks the fields first and cancels the submit when one is empty;
     this handler runs after it and opens WhatsApp with the message. */
  const form = document.getElementById('lead-form');
  if (form) form.addEventListener('submit', e => {
    const v = name => (form.elements[name].value || '').trim();
    if (e.defaultPrevented || !v('name') || !v('phone') || !v('need')) return;
    e.preventDefault();
    const url = waUrl(MSG[lang].form(v('name'), v('phone'), v('need')));
    track('Lead', { content_name: 'form' });
    const w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
  });
})();
