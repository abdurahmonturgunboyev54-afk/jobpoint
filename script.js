/* =========================================================
   JOBPOINT — PROFESSIONAL JOB & EDUCATION PLATFORM
   LocalStorage boshqaruvi, Vakansiyalar, 8 fan x 100 test, Kasbiy testlar
   ========================================================= */

const JP_STORAGE_KEY = 'jobpoint_platform_state_v1';

const AVATAR_GALLERY = [
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Aziz&backgroundColor=b6e3f4',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Laylo&backgroundColor=c0aede',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Timur&backgroundColor=d1d4f9',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Zarina&backgroundColor=ffd5dc',
  'https://api.dicebear.com/9.x/bottts/svg?seed=JobBot&backgroundColor=b6e3f4',
  'https://api.dicebear.com/9.x/notionists/svg?seed=Pro&backgroundColor=c0aede'
];

const JOB_CATEGORIES = [
  'Barchasi',
  'Dasturlash',
  'Dizayn',
  'Menejment',
  'Moliya va Tahlil',
  'Ta’lim va Til'
];

const DEMO_JOBS = [
  {
    id: 'job-1',
    title: 'Frontend Developer (HTML / CSS / JS)',
    company: 'Uzum Tech Lab',
    category: 'Dasturlash',
    salary: '$1 400 – $2 200',
    type: 'Gibrid',
    location: 'Toshkent',
    experience: '1–3 yil',
    recommended: true,
    desc: 'Zamonaviy foydalanuvchi interfeyslarini yaratish, unumdorlikni oshirish va dizayn tizimi bilan ishlash.'
  },
  {
    id: 'job-2',
    title: 'UI / UX Product Designer',
    company: 'Payme Studio',
    category: 'Dizayn',
    salary: '$1 300 – $2 000',
    type: 'Masofaviy (Remote)',
    location: 'Masofaviy',
    experience: '2+ yil',
    recommended: true,
    desc: 'Mobil va veb-ilovalar uchun qulay foydalanuvchi oqimlari, prototiplar va interaktiv komponentlar loyihalash.'
  },
  {
    id: 'job-3',
    title: 'Junior Product Manager',
    company: 'Click Digital',
    category: 'Menejment',
    salary: '$1 100 – $1 700',
    type: 'To‘liq stavka',
    location: 'Toshkent',
    experience: '1+ yil',
    recommended: true,
    desc: 'Mahsulot yo‘l xaritasini yuritish, jamoa bilan vazifalarni muvofiqlashtirish va metrikalarni tahlil qilish.'
  },
  {
    id: 'job-4',
    title: 'Python Backend Engineer',
    company: 'Fintech Core',
    category: 'Dasturlash',
    salary: '$1 600 – $2 600',
    type: 'To‘liq stavka',
    location: 'Toshkent',
    experience: '2–4 yil',
    recommended: false,
    desc: 'Yuqori yuklamali API servislar, ma’lumotlar bazasi arxitekturasi va xavfsizlik modullarini ishlab chiqish.'
  },
  {
    id: 'job-5',
    title: 'Financial & Data Analyst',
    company: 'Apex Capital Group',
    category: 'Moliya va Tahlil',
    salary: '$1 000 – $1 600',
    type: 'Gibrid',
    location: 'Toshkent',
    experience: '1–2 yil',
    recommended: false,
    desc: 'Moliyaviy hisobotlar, biznes prognozlar va analitik dashboardlar tayyorlash.'
  },
  {
    id: 'job-6',
    title: 'English & Korean Curriculum Mentor',
    company: 'Global Edu Hub',
    category: 'Ta’lim va Til',
    salary: '$900 – $1 400',
    type: 'Masofaviy (Remote)',
    location: 'Masofaviy',
    experience: '1+ yil',
    recommended: false,
    desc: 'Interaktiv o‘quv dasturlari, test bazalari va amaliy darslar o‘tkazish.'
  }
];

const EDU_SUBJECTS = [
  { id: 'math', name: 'Matematika', icon: '📐', desc: 'Algebra, arifmetika, tenglamalar va mantiqiy hisob-kitob' },
  { id: 'english', name: 'Ingliz tili', icon: '🇬🇧', desc: 'Grammar, Vocabulary, zamonlar va o‘qish tushunchalari' },
  { id: 'korean', name: 'Koreys tili', icon: '🇰🇷', desc: 'Hangul, asosiy so‘z boyligi va TOPIK boshlang‘ich testlari' },
  { id: 'informatics', name: 'Informatika', icon: '💻', desc: 'Algoritmlar, dasturlash asoslari, tarmoq va ma’lumotlar' },
  { id: 'logic', name: 'Mantiq', icon: '🧩', desc: 'Ketma-ketliklar, xulosa chiqarish va tahliliy fikrlash' },
  { id: 'economics', name: 'Iqtisodiyot', icon: '📈', desc: 'Talab va taklif, bozor, investitsiya va makroiqtisodiyot' },
  { id: 'history', name: 'Tarix', icon: '🏛️', desc: 'O‘zbekiston va jahon tarixining muhim voqealari' },
  { id: 'physics', name: 'Fizika', icon: '⚛️', desc: 'Mexanika, elektr, energiya va fizik qonuniyatlar' }
];

const CAREER_TRACKS = [
  {
    id: 'dev',
    badge: 'Dasturlash',
    title: 'Web & Software Engineering Testi',
    desc: 'HTML, CSS, JavaScript, algoritmlar va arxitektura bo‘yicha amaliy savollar.',
    questions: [
      {
        q: 'JavaScript’da o‘zgaruvchi qiymatini o‘zgarmas qilish uchun qaysi kalit so‘z ishlatiladi?',
        options: ['var', 'const', 'let', 'static'],
        ans: 1,
        exp: 'const orqali e’lon qilingan o‘zgaruvchiga qayta qiymat biriktirib bo‘lmaydi.'
      },
      {
        q: 'CSS Flexbox’da asosiy o‘q bo‘yicha elementlarni markazlash xossasi qaysi?',
        options: ['align-items: center', 'justify-content: center', 'flex-wrap: wrap', 'text-align: center'],
        ans: 1,
        exp: 'justify-content asosiy o‘q (main axis) bo‘ylab tekislaydi.'
      },
      {
        q: 'HTTP 200 status kodi nimani anglatadi?',
        options: ['Topilmadi', 'Muvaffaqiyatli so‘rov', 'Server xatosi', 'Ruxsat etilmagan'],
        ans: 1,
        exp: '200 OK — so‘rov muvaffaqiyatli bajarilganini bildiradi.'
      }
    ]
  },
  {
    id: 'design',
    badge: 'Dizayn',
    title: 'UI / UX va Mahsulot Dizayni Testi',
    desc: 'Vizual iyerarxiya, foydalanuvchi tajribasi va prototiplash tamoyillari.',
    questions: [
      {
        q: 'Foydalanuvchi interfeysida kontrast nega muhim?',
        options: ['Fayl hajmini kamaytiradi', 'Matn o‘qiluvchanligi va qulayligini oshiradi', 'Brauzer keshini tozalaydi', 'Animatsiyani tezlashtiradi'],
        ans: 1,
        exp: 'Yaxshi kontrast matn va tugmalarning barcha foydalanuvchilar uchun aniq ko‘rinishini ta’minlaydi.'
      },
      {
        q: 'Wireframe nima uchun ishlatiladi?',
        options: ['Yakuniysalomat ranglarni tanlash uchun', 'Sahifa skeleti va bloklar joylashuvini rejalashtirish uchun', 'Server kodini yozish uchun', 'Ma’lumotlar bazasini ulash uchun'],
        ans: 1,
        exp: 'Wireframe — interfeysning dastlabki sxematik tuzilmasidir.'
      },
      {
        q: 'Usability testing nimani aniqlaydi?',
        options: ['Mahsulotdan foydalanishdagi qiyinchiliklarni', 'Server tezligini', 'Domenni muddatini', 'Soliq stavkasini'],
        ans: 0,
        exp: 'Usability test real foydalanuvchilarning vazifani qanchalik oson bajarishini ko‘rsatadi.'
      }
    ]
  },
  {
    id: 'management',
    badge: 'Menejment',
    title: 'Product & Project Menejment Testi',
    desc: 'Agile/Scrum, ustuvorlik belgilash va jamoani boshqarish asoslari.',
    questions: [
      {
        q: 'Agile metodologiyasida qisqa ish sikli nima deb ataladi?',
        options: ['Sprint', 'Release', 'Patch', 'Backup'],
        ans: 0,
        exp: 'Scrum/Agile’da belgilangan qisqa iteratsiya davri Sprint deyiladi.'
      },
      {
        q: 'KPI nimani bildiradi?',
        options: ['Asosiy samaradorlik ko‘rsatkichi', 'Dasturlash kutubxonasi', 'Dizayn shabloni', 'Tarmoq protokoli'],
        ans: 0,
        exp: 'KPI (Key Performance Indicator) — maqsadga erishish darajasini o‘lchaydigan ko‘rsatkich.'
      },
      {
        q: 'Vazifalarni muhimlik va ta’sir bo‘yicha tartiblash nima deyiladi?',
        options: ['Prioritizatsiya', 'Kompilyatsiya', 'Arxivlash', 'Formatlash'],
        ans: 0,
        exp: 'Prioritizatsiya eng muhim vazifalarni birinchi o‘ringa qo‘yish jarayonidir.'
      }
    ]
  },
  {
    id: 'other-prof',
    badge: 'Boshqa kasblar',
    title: 'Biznes, Tahlil va Kommunikatsiya Testi',
    desc: 'Muzokara, tahliliy qaror qabul qilish va zamonaviy kasbiy ko‘nikmalar.',
    questions: [
      {
        q: 'SWOT tahlil qaysi elementlarni o‘z ichiga oladi?',
        options: ['Strengths, Weaknesses, Opportunities, Threats', 'Sales, Wages, Orders, Taxes', 'Speed, Width, Output, Time', 'System, Web, Office, Tool'],
        ans: 0,
        exp: 'SWOT — kuchli tomonlar, zaif tomonlar, imkoniyatlar va tahdidlar tahlili.'
      },
      {
        q: 'Samimiy va aniq kommunikatsiyaning asosiy belgisi qaysi?',
        options: ['Faol tinglash va tushunarli javob berish', 'Gapni bo‘lish', 'Noaniq javob qaytarish', 'Ma’lumotni yashirish'],
        ans: 0,
        exp: 'Faol tinglash samarali muloqot va hamkorlikning poydevoridir.'
      },
      {
        q: 'Ma’lumotlarga asoslangan qaror qabul qilish nimani anglatadi?',
        options: ['Taxmin bilan ishlashni', 'Fakt va metrikalarga tayangan holda qaror chiqarishni', 'Hujjatlarni o‘qimaslikni', 'Rejasiz harakatni'],
        ans: 1,
        exp: 'Data-driven yondashuv aniq raqamlar va tahlillarga asoslanadi.'
      }
    ]
  }
];

// =========================================================
// 8 FAN UCHUN 100 TADAN = 800 TA TEST GENERATORI
// =========================================================
const EDU_BANKS = {};

function build100Questions(subId) {
  const list = [];
  for (let i = 1; i <= 100; i++) {
    if (subId === 'math') {
      const a = i * 2 + 6;
      const b = i + 9;
      const sum = a + b;
      list.push({
        id: i,
        q: `${i}-misol: ${a} + ${b} nechaga teng?`,
        options: [`${sum}`, `${sum + 4}`, `${sum - 3}`, `${sum + 8}`],
        ans: 0,
        exp: `${a} + ${b} = ${sum}.`
      });
    } else if (subId === 'english') {
      const bank = [
        { q: `Choose the right verb: They ___ a new project this week. (#${i})`, options: ['are building', 'is building', 'builded', 'builds'], ans: 0, exp: 'Plural subject "They" with present continuous takes "are building".' },
        { q: `Opposite of "Increase" (#${i}):`, options: ['Expand', 'Decrease', 'Improve', 'Create'], ans: 1, exp: '"Decrease" means to become smaller or less.' },
        { q: `Correct preposition: I am good ___ problem solving. (#${i})`, options: ['in', 'on', 'to', 'for'], ans: 0, exp: 'We say "good at/in" a skill or subject.' }
      ];
      const item = bank[(i - 1) % bank.length];
      list.push({ id: i, ...item });
    } else if (subId === 'korean') {
      const bank = [
        { q: `"학교" (hakgyo) so‘zining ma’nosi nima? (#${i})`, options: ['Maktab', 'Shifoxona', 'Bozor', 'Kutubxona'], ans: 0, exp: '"학교" — maktab.' },
        { q: `Koreys tilida "Kechirasiz / Uzr" qaysi? (#${i})`, options: ['죄송합니다', '고맙습니다', '네', '아니요'], ans: 0, exp: '"죄송합니다" (Joesonghamnida) — uzr/kechirasiz.' },
        { q: `"책" (chaek) nimani bildiradi? (#${i})`, options: ['Kitob', 'Stol', 'Eshik', 'Deraza'], ans: 0, exp: '"책" — kitob.' }
      ];
      const item = bank[(i - 1) % bank.length];
      list.push({ id: i, ...item });
    } else if (subId === 'informatics') {
      const bank = [
        { q: `Algoritmning barcha qadamlari aniq va tushunarli bo‘lishi qanday xossa? (#${i})`, options: ['Diskretlik', 'Aniqlik', 'Ommaviylik', 'Natijaviylik'], ans: 1, exp: 'Aniqlik xossasi har bir buyruqning bir qiymatli bo‘lishini anglatadi.' },
        { q: `1 Kilobayt (KB) odatda necha baytga teng? (#${i})`, options: ['1024 bayt', '100 bayt', '64 bayt', '512 bayt'], ans: 0, exp: '1 KB = 1024 bayt.' },
        { q: `LocalStorage ma’lumotlarni qayerda saqlaydi? (#${i})`, options: ['Foydalanuvchi brauzerida', 'Faqat operativ xotirada', 'Printerda', 'BIOSda'], ans: 0, exp: 'LocalStorage brauzer xotirasida ma’lumotlarni saqlaydi.' }
      ];
      const item = bank[(i - 1) % bank.length];
      list.push({ id: i, ...item });
    } else if (subId === 'logic') {
      const n = (i % 12) + 2;
      list.push({
        id: i,
        q: `${i}-mantiq: Agar barcha dasturchilar muammo yechuvchi bo‘lsa va ${n}-guruh a’zolari dasturchi bo‘lsa, ular haqida nima deyish mumkin?`,
        options: [
          'Ular muammo yechuvchidir',
          'Ular dasturchi emas',
          'Xulosa chiqarib bo‘lmaydi',
          'Ular faqat dizayner'
        ],
        ans: 0,
        exp: 'Mantiqiy sillogizmga ko‘ra, barcha dasturchilar muammo yechuvchi bo‘lsa, guruh a’zolari ham muammo yechuvchidir.'
      });
    } else if (subId === 'economics') {
      const bank = [
        { q: `Narx oshganda, boshqa shartlar o‘zgarmasa, talab hajmi odatda qanday o‘zgaradi? (#${i})`, options: ['Kamayadi', 'Cheksiz ortadi', 'O‘zgarmaydi', 'Nolga tushadi'], ans: 0, exp: 'Talab qonuniga ko‘ra, narx ko‘tarilsa talab kamayadi.' },
        { q: `YaIM (Yalpi ichki mahsulot) nimani o‘lchaydi? (#${i})`, options: ['Mamlakat ichida yaratilgan yakuniy mahsulot va xizmatlar qiymatini', 'Faqat eksport hajmini', 'Aholi sonini', 'Valyuta kursini'], ans: 0, exp: 'YaIM belgilangan davrda mamlakat ichida ishlab chiqarilgan yakuniy mahsulot va xizmatlar qiymatidir.' },
        { q: `Diversifikatsiya investitsiyada nimaga yordam beradi? (#${i})`, options: ['Xavfni kamaytirishga', 'Foydani bekor qilishga', 'Hisobni yopishga', 'Soliqni oshirishga'], ans: 0, exp: 'Aktivlarni turli yo‘nalishlarga taqsimlash xavfni kamaytiradi.' }
      ];
      const item = bank[(i - 1) % bank.length];
      list.push({ id: i, ...item });
    } else if (subId === 'history') {
      const bank = [
        { q: `Buyuk Ipak yo‘li qit’alarni bog‘lagan muhim savdo va madaniyat yo‘li bo‘lgan. (#${i})`, options: ['Osiyo va Yevropani', 'Faqat Antarktidani', 'Faqat Avstraliyani', 'Hech qaysini'], ans: 0, exp: 'Buyuk Ipak yo‘li Sharq va G‘arb o‘rtasidagi savdo va madaniy aloqalarni rivojlantirgan.' },
        { q: `Samarqanddagi Registon maydoni nechta madrasa bilan o‘ralgan? (#${i})`, options: ['3 ta', '1 ta', '7 ta', '10 ta'], ans: 0, exp: 'Registon ansambli Ulug‘bek, Sherdor va Tillakori madrasalaridan iborat.' },
        { q: `Tarixiy manbalarni o‘rganuvchi fan qaysi? (#${i})`, options: ['Tarix', 'Geometriya', 'Akustika', 'Botanika'], ans: 0, exp: 'Tarix fani o‘tmish voqealari va jarayonlarini o‘rganadi.' }
      ];
      const item = bank[(i - 1) % bank.length];
      list.push({ id: i, ...item });
    } else {
      const v = (i % 10) + 2;
      const t = (i % 6) + 2;
      const dist = v * t;
      list.push({
        id: i,
        q: `${i}-fizika: Jism ${v} m/s tezlik bilan ${t} soniya harakatlansa, qancha masofa bosadi?`,
        options: [`${dist} m`, `${v + t} m`, `${dist + v} m`, `${dist + 2} m`],
        ans: 0,
        exp: `Masofa s = v · t = ${v} · ${t} = ${dist} m.`
      });
    }
  }
  return list;
}

EDU_SUBJECTS.forEach(s => {
  EDU_BANKS[s.id] = build100Questions(s.id);
});

// =========================================================
// STATE & LOCALSTORAGE
// =========================================================
function todayKey() {
  return new Date().toISOString().split('T')[0];
}

function defaultState() {
  return {
    registered: false,
    theme: 'light',
    profile: {
      firstName: '',
      lastName: '',
      age: '',
      phone: '',
      specialty: 'Frontend & Product Development',
      avatar: AVATAR_GALLERY[0]
    },
    xp: 0,
    savedJobIds: ['job-1'],
    applications: [
      {
        id: 'APP-101',
        jobId: 'job-2',
        jobTitle: 'UI / UX Product Designer',
        company: 'Payme Studio',
        status: 'interview',
        statusText: 'Suhbatga chaqirildi'
      }
    ],
    eduAnswers: {},    // { math: { 1: { chosen: 0, ok: true } } }
    careerAnswers: {}, // { dev: { 0: { chosen: 1, ok: true } } }
    dailyTasks: {
      [todayKey()]: 0
    }
  };
}

let jpState = loadJPState();

function loadJPState() {
  try {
    const raw = localStorage.getItem(JP_STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

function saveJPState() {
  localStorage.setItem(JP_STORAGE_KEY, JSON.stringify(jpState));
}

function addTaskActivity(n = 1) {
  const k = todayKey();
  jpState.dailyTasks[k] = (jpState.dailyTasks[k] || 0) + n;
}

function calcLevel(xp) {
  const level = Math.floor(xp / 200) + 1;
  const inLevel = xp % 200;
  const pct = Math.min(100, Math.round((inLevel / 200) * 100));
  let rank = 'Boshlang‘ich';
  let emoji = '🌱';
  if (level >= 8) {
    rank = 'Master Mutaxassis';
    emoji = '🏆';
  } else if (level >= 4) {
    rank = 'Tajribali Nomzod';
    emoji = '🚀';
  } else if (level >= 2) {
    rank = 'Faol Izlanuvchi';
    emoji = '🎓';
  }
  return { level, inLevel, pct, rank, emoji };
}

function showToast(msg) {
  const wrap = document.getElementById('toast-wrap');
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

// =========================================================
// THEME & ONBOARDING
// =========================================================
let chosenTheme = 'light';

function applyJPTheme(theme) {
  jpState.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('theme-btn-icon');
  const text = document.getElementById('theme-btn-text');
  if (icon && text) {
    if (theme === 'dark') {
      icon.textContent = '☀️';
      text.textContent = 'Kunduzgi rejim';
    } else {
      icon.textContent = '🌙';
      text.textContent = 'Tungi rejim';
    }
  }
  saveJPState();
}

function setupOnboarding() {
  const overlay = document.getElementById('onboarding-overlay');
  const shell = document.getElementById('app-shell');

  if (jpState.registered) {
    overlay.classList.add('hidden');
    shell.classList.remove('hidden');
    applyJPTheme(jpState.theme);
    renderAllJP();
    return;
  }

  overlay.classList.remove('hidden');
  shell.classList.add('hidden');

  document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    jpState.profile.firstName = document.getElementById('reg-first-name').value.trim();
    jpState.profile.lastName = document.getElementById('reg-last-name').value.trim();
    jpState.profile.age = document.getElementById('reg-age').value.trim();
    jpState.profile.phone = document.getElementById('reg-phone').value.trim();

    document.getElementById('step-register').classList.add('hidden');
    document.getElementById('step-theme').classList.remove('hidden');
  });

  document.querySelectorAll('.theme-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      chosenTheme = card.getAttribute('data-theme-choice');
      applyJPTheme(chosenTheme);
    });
  });

  document.getElementById('finish-onboarding-btn').addEventListener('click', () => {
    jpState.registered = true;
    applyJPTheme(chosenTheme);
    saveJPState();
    overlay.classList.add('hidden');
    shell.classList.remove('hidden');
    renderAllJP();
    showToast(`Xush kelibsiz, ${jpState.profile.firstName}!`);
  });
}

// =========================================================
// NAVIGATION & GLOBAL RENDER
// =========================================================
function openView(name) {
  document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(`view-${name}`);
  if (el) el.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-view') === name);
  });

  document.getElementById('sidebar').classList.remove('open');

  if (name === 'dashboard') renderDashboard();
  if (name === 'education') renderEduSubjects();
  if (name === 'career-tests') renderCareerTracks();
  if (name === 'stats') renderStatsPage();
  if (name === 'profile') renderProfilePage();
}

function renderAllJP() {
  renderChrome();
  renderDashboard();
  renderEduSubjects();
  renderCareerTracks();
  renderStatsPage();
  renderProfilePage();
}

function renderChrome() {
  const lvl = calcLevel(jpState.xp);
  const name = jpState.profile.firstName || 'Foydalanuvchi';
  document.getElementById('topbar-greeting').textContent = `Salom, ${name}! 👋`;
  document.getElementById('topbar-xp').textContent = `${jpState.xp} XP`;
  document.getElementById('topbar-level-text').textContent = `${lvl.emoji} Level ${lvl.level}`;
  document.getElementById('topbar-avatar').src = jpState.profile.avatar;

  document.getElementById('sidebar-level-badge').textContent = `Level ${lvl.level}`;
  document.getElementById('sidebar-xp-label').textContent = `${jpState.xp} XP`;
  document.getElementById('sidebar-xp-fill').style.width = `${lvl.pct}%`;
}

// =========================================================
// BOSH PANEL: QIDIRUV, KATEGORIYA, VAKANSIYALAR, ARIZALAR
// =========================================================
let activeCategory = 'Barchasi';
let activeJobForModal = null;

function renderDashboard() {
  renderCategoryChips();
  renderRecommendedJobs();
  renderFilteredJobs();
  renderSavedJobs();
  renderApplications();
}

function renderCategoryChips() {
  const bar = document.getElementById('job-categories-bar');
  bar.innerHTML = '';
  JOB_CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `cat-chip ${activeCategory === cat ? 'active' : ''}`;
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      activeCategory = cat;
      renderDashboard();
    });
    bar.appendChild(btn);
  });
}

function makeJobCard(job) {
  const isSaved = jpState.savedJobIds.includes(job.id);
  const isApplied = jpState.applications.some(a => a.jobId === job.id);

  const card = document.createElement('div');
  card.className = 'job-card';
  card.innerHTML = `
    <div>
      <div class="job-card-top">
        <span class="badge-tag">${job.category}</span>
        <button class="bookmark-btn ${isSaved ? 'saved' : ''}" data-save-job="${job.id}" title="Saqlash">
          ${isSaved ? '🔖' : '📑'}
        </button>
      </div>
      <h4 style="margin-top: 10px;">${job.title}</h4>
      <p class="muted">${job.company}</p>
      <p class="job-salary" style="margin-top: 8px;">${job.salary}</p>
      <div class="job-meta-tags" style="margin-top: 10px;">
        <span>📍 ${job.location}</span>
        <span>🕒 ${job.type}</span>
        <span>💼 ${job.experience}</span>
      </div>
    </div>
    <div style="display: flex; gap: 8px;">
      <button class="btn btn-outline" style="flex: 1;" data-inspect-job="${job.id}">Batafsil</button>
      <button class="btn btn-primary" style="flex: 1;" data-inspect-job="${job.id}">
        ${isApplied ? 'Ariza yuborilgan' : 'Topshirish'}
      </button>
    </div>
  `;
  return card;
}

function renderRecommendedJobs() {
  const rec = DEMO_JOBS.filter(j => j.recommended);
  document.getElementById('recommended-count-badge').textContent = `${rec.length} ta vakansiya`;
  const grid = document.getElementById('recommended-jobs-grid');
  grid.innerHTML = '';
  rec.forEach(j => grid.appendChild(makeJobCard(j)));
}

function renderFilteredJobs() {
  const query = (document.getElementById('job-search-input').value || '').trim().toLowerCase();
  const typeFilter = document.getElementById('job-type-filter').value;

  const filtered = DEMO_JOBS.filter(job => {
    const catOk = activeCategory === 'Barchasi' || job.category === activeCategory;
    const typeOk = typeFilter === 'all' || job.type === typeFilter;
    const textOk =
      !query ||
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.category.toLowerCase().includes(query) ||
      job.location.toLowerCase().includes(query);
    return catOk && typeOk && textOk;
  });

  document.getElementById('jobs-result-count').textContent = `${filtered.length} ta ish e'loni topildi`;
  const grid = document.getElementById('all-jobs-grid');
  grid.innerHTML = '';

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p class="muted">Mos vakansiya topilmadi. Qidiruv so‘zini yoki filtrni o‘zgartiring.</p></div>`;
    return;
  }

  filtered.forEach(j => grid.appendChild(makeJobCard(j)));
}

function renderSavedJobs() {
  const list = document.getElementById('saved-jobs-list');
  const savedItems = DEMO_JOBS.filter(j => jpState.savedJobIds.includes(j.id));
  document.getElementById('saved-jobs-count').textContent = savedItems.length;
  list.innerHTML = '';

  if (savedItems.length === 0) {
    list.innerHTML = `<p class="muted">Hozircha saqlangan vakansiyalar yo‘q.</p>`;
    return;
  }

  savedItems.forEach(j => {
    const row = document.createElement('div');
    row.className = 'stack-item';
    row.innerHTML = `
      <div>
        <strong>${j.title}</strong>
        <div class="muted">${j.company} • ${j.salary}</div>
      </div>
      <button class="btn btn-primary" data-inspect-job="${j.id}">Ko‘rish</button>
    `;
    list.appendChild(row);
  });
}

function renderApplications() {
  const list = document.getElementById('applications-list');
  document.getElementById('applications-count').textContent = jpState.applications.length;
  list.innerHTML = '';

  if (jpState.applications.length === 0) {
    list.innerHTML = `<p class="muted">Hali ariza yuborilmagan.</p>`;
    return;
  }

  jpState.applications.forEach(app => {
    const row = document.createElement('div');
    row.className = 'stack-item';
    row.innerHTML = `
      <div>
        <strong>${app.jobTitle}</strong>
        <div class="muted">${app.company} • ${app.id}</div>
      </div>
      <span class="status-pill ${app.status}">${app.statusText}</span>
    `;
    list.appendChild(row);
  });
}

function openJobModal(jobId) {
  const job = DEMO_JOBS.find(j => j.id === jobId);
  if (!job) return;
  activeJobForModal = job;

  document.getElementById('jm-category').textContent = job.category;
  document.getElementById('jm-title').textContent = job.title;
  document.getElementById('jm-company').textContent = job.company;
  document.getElementById('jm-salary').textContent = job.salary;
  document.getElementById('jm-type').textContent = job.type;
  document.getElementById('jm-location').textContent = job.location;
  document.getElementById('jm-exp').textContent = job.experience;
  document.getElementById('jm-desc').textContent = job.desc;
  document.getElementById('apply-cover-note').value = '';

  document.getElementById('job-modal').classList.remove('hidden');
}

// =========================================================
// TA'LIM BO'LIMI (8 FAN x 100 TEST)
// =========================================================
let eduSubId = 'math';
let eduQIdx = 0;
let eduSelectedOpt = null;
let eduFilter = 'all';

function renderEduSubjects() {
  const grid = document.getElementById('edu-subjects-grid');
  grid.innerHTML = '';

  EDU_SUBJECTS.forEach(sub => {
    const ansMap = jpState.eduAnswers[sub.id] || {};
    const done = Object.keys(ansMap).length;
    const okCount = Object.values(ansMap).filter(x => x.ok).length;

    const card = document.createElement('div');
    card.className = 'subject-card';
    card.innerHTML = `
      <div>
        <div class="job-card-top">
          <span class="big-emoji">${sub.icon}</span>
          <span class="badge-tag">100 ta test</span>
        </div>
        <h4 style="margin-top: 10px;">${sub.name}</h4>
        <p class="muted">${sub.desc}</p>
      </div>
      <div>
        <div class="level-box-row">
          <span class="muted">Ishlandi: <strong>${done}/100</strong></span>
          <span class="muted">To‘g‘ri: <strong>${okCount}</strong></span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${done}%"></div>
        </div>
      </div>
    `;
    card.addEventListener('click', () => startEduQuiz(sub.id));
    grid.appendChild(card);
  });
}

function startEduQuiz(subId) {
  eduSubId = subId;
  eduQIdx = 0;
  eduSelectedOpt = null;
  eduFilter = 'all';

  document.querySelectorAll('[data-edu-filter]').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-edu-filter') === 'all');
  });

  document.getElementById('edu-subjects-view').classList.add('hidden');
  document.getElementById('edu-quiz-view').classList.remove('hidden');
  renderEduQuiz();
}

function renderEduQuiz() {
  const sub = EDU_SUBJECTS.find(s => s.id === eduSubId);
  const questions = EDU_BANKS[eduSubId];
  const ansMap = jpState.eduAnswers[eduSubId] || {};
  const doneCount = Object.keys(ansMap).length;

  document.getElementById('edu-active-icon').textContent = sub.icon;
  document.getElementById('edu-active-title').textContent = sub.name;
  document.getElementById('edu-active-progress').textContent = `${doneCount} / 100 ta test bajarildi`;

  const navGrid = document.getElementById('edu-number-grid');
  navGrid.innerHTML = '';

  questions.forEach((q, idx) => {
    const rec = ansMap[q.id];
    if (eduFilter === 'solved' && !rec) return;
    if (eduFilter === 'unsolved' && rec) return;

    const btn = document.createElement('button');
    btn.className = 'q-num-tile';
    btn.textContent = q.id;
    if (idx === eduQIdx) btn.classList.add('active-q');
    if (rec) btn.classList.add(rec.ok ? 'ok-q' : 'bad-q');

    btn.addEventListener('click', () => {
      eduQIdx = idx;
      eduSelectedOpt = null;
      renderEduQuiz();
    });
    navGrid.appendChild(btn);
  });

  const q = questions[eduQIdx];
  const existing = ansMap[q.id];
  const keys = ['A', 'B', 'C', 'D'];

  document.getElementById('edu-q-num').textContent = `Savol #${q.id} / 100`;
  document.getElementById('edu-q-text').textContent = q.q;

  const stBadge = document.getElementById('edu-q-state');
  if (existing) {
    stBadge.textContent = existing.ok ? 'To‘g‘ri (+25 XP)' : 'Xato javob';
  } else {
    stBadge.textContent = 'Javob kutilmoqda';
  }

  const optBox = document.getElementById('edu-q-options');
  optBox.innerHTML = '';

  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'opt-row';
    if (existing) {
      if (i === q.ans) div.classList.add('right-ans');
      else if (i === existing.chosen && !existing.ok) div.classList.add('wrong-ans');
    } else if (eduSelectedOpt === i) {
      div.classList.add('chosen');
    }

    div.innerHTML = `<span class="opt-key">${keys[i]}</span><span>${opt}</span>`;
    div.addEventListener('click', () => {
      if (existing) return;
      eduSelectedOpt = i;
      renderEduQuiz();
    });
    optBox.appendChild(div);
  });

  const fb = document.getElementById('edu-q-feedback');
  if (existing) {
    fb.classList.remove('hidden', 'ok', 'err');
    if (existing.ok) {
      fb.classList.add('ok');
      fb.textContent = `✅ To‘g‘ri javob (+25 XP)! Izoh: ${q.exp}`;
    } else {
      fb.classList.add('err');
      fb.textContent = `❌ Noto‘g‘ri. To‘g‘ri variant: ${keys[q.ans]}. Izoh: ${q.exp}`;
    }
  } else {
    fb.classList.add('hidden');
  }

  const checkBtn = document.getElementById('edu-check-btn');
  checkBtn.disabled = Boolean(existing);
  checkBtn.style.opacity = existing ? '0.55' : '1';
}

function submitEduAnswer() {
  const q = EDU_BANKS[eduSubId][eduQIdx];
  if (!jpState.eduAnswers[eduSubId]) jpState.eduAnswers[eduSubId] = {};
  if (jpState.eduAnswers[eduSubId][q.id]) return;

  if (eduSelectedOpt === null) {
    showToast('Avval variantni tanlang!');
    return;
  }

  const ok = eduSelectedOpt === q.ans;
  jpState.eduAnswers[eduSubId][q.id] = { chosen: eduSelectedOpt, ok };
  addTaskActivity(1);

  if (ok) {
    jpState.xp += 25;
    showToast('🎉 To‘g‘ri! +25 XP qo‘shildi');
  } else {
    showToast('Javob saqlandi');
  }

  saveJPState();
  renderChrome();
  renderEduSubjects();
  renderEduQuiz();
}

// =========================================================
// KASBIY TESTLAR
// =========================================================
let careerTrackId = 'dev';
let careerQIdx = 0;
let careerChosen = null;

function renderCareerTracks() {
  const grid = document.getElementById('career-tracks-grid');
  grid.innerHTML = '';

  CAREER_TRACKS.forEach(tr => {
    const doneMap = jpState.careerAnswers[tr.id] || {};
    const doneCount = Object.keys(doneMap).length;

    const card = document.createElement('div');
    card.className = 'career-card';
    card.innerHTML = `
      <div>
        <span class="badge-tag">${tr.badge}</span>
        <h4 style="margin-top: 10px;">${tr.title}</h4>
        <p class="muted">${tr.desc}</p>
      </div>
      <div>
        <p class="muted" style="margin-bottom: 10px;">Bajarildi: <strong>${doneCount}/${tr.questions.length}</strong> • +40 XP</p>
        <button class="btn btn-primary btn-full" data-open-career="${tr.id}">Testni boshlash</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function openCareerQuiz(trackId) {
  careerTrackId = trackId;
  careerQIdx = 0;
  careerChosen = null;
  document.getElementById('career-quiz-box').classList.remove('hidden');
  renderCareerQuestion();
}

function renderCareerQuestion() {
  const track = CAREER_TRACKS.find(t => t.id === careerTrackId);
  const q = track.questions[careerQIdx];
  const existing = (jpState.careerAnswers[careerTrackId] || {})[careerQIdx];
  const keys = ['A', 'B', 'C', 'D'];

  document.getElementById('career-active-badge').textContent = track.badge;
  document.getElementById('career-active-title').textContent = track.title;
  document.getElementById('career-score-badge').textContent = `Savol ${careerQIdx + 1} / ${track.questions.length}`;
  document.getElementById('career-q-text').textContent = q.q;

  const opts = document.getElementById('career-q-options');
  opts.innerHTML = '';

  q.options.forEach((o, i) => {
    const row = document.createElement('div');
    row.className = 'opt-row';
    if (existing) {
      if (i === q.ans) row.classList.add('right-ans');
      else if (i === existing.chosen && !existing.ok) row.classList.add('wrong-ans');
    } else if (careerChosen === i) {
      row.classList.add('chosen');
    }

    row.innerHTML = `<span class="opt-key">${keys[i]}</span><span>${o}</span>`;
    row.addEventListener('click', () => {
      if (existing) return;
      careerChosen = i;
      renderCareerQuestion();
    });
    opts.appendChild(row);
  });

  const fb = document.getElementById('career-q-feedback');
  if (existing) {
    fb.classList.remove('hidden', 'ok', 'err');
    fb.classList.add(existing.ok ? 'ok' : 'err');
    fb.textContent = existing.ok
      ? `✅ To‘g‘ri (+40 XP)! ${q.exp}`
      : `❌ Noto‘g‘ri. To‘g‘ri javob: ${keys[q.ans]}. ${q.exp}`;
  } else {
    fb.classList.add('hidden');
  }
}

function submitCareerAnswer() {
  const track = CAREER_TRACKS.find(t => t.id === careerTrackId);
  const q = track.questions[careerQIdx];
  if (!jpState.careerAnswers[careerTrackId]) jpState.careerAnswers[careerTrackId] = {};
  if (jpState.careerAnswers[careerTrackId][careerQIdx]) return;

  if (careerChosen === null) {
    showToast('Variantni tanlang!');
    return;
  }

  const ok = careerChosen === q.ans;
  jpState.careerAnswers[careerTrackId][careerQIdx] = { chosen: careerChosen, ok };
  addTaskActivity(1);

  if (ok) {
    jpState.xp += 40;
    showToast('🚀 Kasbiy testda to‘g‘ri javob! +40 XP');
  } else {
    showToast('Javob tekshirildi');
  }

  saveJPState();
  renderChrome();
  renderCareerTracks();
  renderCareerQuestion();
}

// =========================================================
// STATISTIKA & PROFIL
// =========================================================
function getAccuracyStats() {
  let total = 0;
  let right = 0;

  Object.values(jpState.eduAnswers).forEach(sub => {
    Object.values(sub).forEach(item => {
      total++;
      if (item.ok) right++;
    });
  });

  Object.values(jpState.careerAnswers).forEach(tr => {
    Object.values(tr).forEach(item => {
      total++;
      if (item.ok) right++;
    });
  });

  const acc = total > 0 ? Math.round((right / total) * 100) : 0;
  return { total, right, acc };
}

function renderStatsPage() {
  const todayTasks = jpState.dailyTasks[todayKey()] || 0;
  const { total, acc } = getAccuracyStats();
  const weeklyLessons = Math.max(1, Math.floor(total / 5)) + jpState.applications.length;

  document.getElementById('st-daily-tasks').textContent = todayTasks;
  document.getElementById('st-weekly-lessons').textContent = weeklyLessons;
  document.getElementById('st-test-accuracy').textContent = `${acc}%`;
  document.getElementById('st-total-xp').textContent = `${jpState.xp} XP`;

  const chart = document.getElementById('weekly-chart');
  chart.innerHTML = '';
  const labels = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];
  const points = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const k = d.toISOString().split('T')[0];
    const val = jpState.dailyTasks[k] || (i === 0 ? 0 : ((i * 2) % 6) + 1);
    points.push({ label: labels[d.getDay()], val });
  }

  const max = Math.max(...points.map(p => p.val), 8);
  points.forEach(p => {
    const h = Math.max(10, Math.round((p.val / max) * 150));
    const col = document.createElement('div');
    col.className = 'chart-col';
    col.innerHTML = `
      <span class="muted" style="font-size:0.78rem;font-weight:700;">${p.val}</span>
      <div class="chart-bar" style="height:${h}px"></div>
      <span class="muted" style="font-size:0.78rem;">${p.label}</span>
    `;
    chart.appendChild(col);
  });

  const lvl = calcLevel(jpState.xp);
  document.getElementById('st-rank-emoji').textContent = lvl.emoji;
  document.getElementById('st-rank-heading').textContent = `Level ${lvl.level} — ${lvl.rank}`;
  document.getElementById('st-rank-sub').textContent = `Keyingi level uchun yana ${200 - lvl.inLevel} XP kerak`;
  document.getElementById('st-level-fill').style.width = `${lvl.pct}%`;

  const subSum = document.getElementById('st-subjects-summary');
  subSum.innerHTML = '';
  EDU_SUBJECTS.forEach(s => {
    const cnt = Object.keys(jpState.eduAnswers[s.id] || {}).length;
    const row = document.createElement('div');
    row.innerHTML = `
      <div class="level-box-row" style="margin-bottom:4px;">
        <span>${s.icon} ${s.name}</span>
        <strong>${cnt}/100</strong>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${cnt}%"></div></div>
    `;
    subSum.appendChild(row);
  });
}

function renderProfilePage() {
  const fullName = `${jpState.profile.firstName} ${jpState.profile.lastName}`.trim() || 'Foydalanuvchi';
  document.getElementById('profile-avatar-img').src = jpState.profile.avatar;
  document.getElementById('profile-name-heading').textContent = fullName;
  document.getElementById('profile-meta-line').textContent = `${jpState.profile.phone} • ${jpState.profile.age} yosh`;

  const lvl = calcLevel(jpState.xp);
  document.getElementById('profile-lvl-label').textContent = `Level ${lvl.level} — ${lvl.rank}`;
  document.getElementById('profile-xp-progress-text').textContent = `${lvl.inLevel} / 200 XP`;
  document.getElementById('profile-lvl-fill').style.width = `${lvl.pct}%`;

  document.getElementById('prof-first-name').value = jpState.profile.firstName;
  document.getElementById('prof-last-name').value = jpState.profile.lastName;
  document.getElementById('prof-age').value = jpState.profile.age;
  document.getElementById('prof-phone').value = jpState.profile.phone;
  document.getElementById('prof-specialty').value = jpState.profile.specialty || '';

  const avGrid = document.getElementById('preset-avatar-list');
  avGrid.innerHTML = '';
  AVATAR_GALLERY.forEach(url => {
    const el = document.createElement('div');
    el.className = `preset-av ${jpState.profile.avatar === url ? 'selected' : ''}`;
    el.innerHTML = `<img src="${url}" alt="Avatar" />`;
    el.addEventListener('click', () => {
      jpState.profile.avatar = url;
      saveJPState();
      renderChrome();
      renderProfilePage();
      showToast('Avatar yangilandi!');
    });
    avGrid.appendChild(el);
  });
}

// =========================================================
// EVENT BINDINGS
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  setupOnboarding();

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => openView(btn.getAttribute('data-view')));
  });

  document.querySelectorAll('[data-jump]').forEach(el => {
    el.addEventListener('click', () => openView(el.getAttribute('data-jump')));
  });

  document.getElementById('open-sidebar-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
  });
  document.getElementById('close-sidebar-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });

  document.getElementById('theme-toggle-btn').addEventListener('click', () => {
    applyJPTheme(jpState.theme === 'light' ? 'dark' : 'light');
    showToast('Dizayn rejimi o‘zgartirildi');
  });

  // Search & Filter
  document.getElementById('job-search-input').addEventListener('input', renderFilteredJobs);
  document.getElementById('job-type-filter').addEventListener('change', renderFilteredJobs);
  document.getElementById('clear-job-filters-btn').addEventListener('click', () => {
    activeCategory = 'Barchasi';
    document.getElementById('job-search-input').value = '';
    document.getElementById('job-type-filter').value = 'all';
    renderDashboard();
  });

  // Delegated Job Actions & Career Track Buttons
  document.body.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-save-job]');
    if (saveBtn) {
      const id = saveBtn.getAttribute('data-save-job');
      if (jpState.savedJobIds.includes(id)) {
        jpState.savedJobIds = jpState.savedJobIds.filter(x => x !== id);
        showToast('Vakansiya saqlanganlardan olib tashlandi');
      } else {
        jpState.savedJobIds.push(id);
        showToast('🔖 Vakansiya saqlandi');
      }
      saveJPState();
      renderDashboard();
    }

    const inspectBtn = e.target.closest('[data-inspect-job]');
    if (inspectBtn) {
      openJobModal(inspectBtn.getAttribute('data-inspect-job'));
    }

    const careerBtn = e.target.closest('[data-open-career]');
    if (careerBtn) {
      openCareerQuiz(careerBtn.getAttribute('data-open-career'));
    }
  });

  // Job Modal
  document.getElementById('close-job-modal').addEventListener('click', () => {
    document.getElementById('job-modal').classList.add('hidden');
  });
  document.getElementById('cancel-job-modal').addEventListener('click', () => {
    document.getElementById('job-modal').classList.add('hidden');
  });

  document.getElementById('apply-job-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!activeJobForModal) return;

    const already = jpState.applications.some(a => a.jobId === activeJobForModal.id);
    if (already) {
      showToast('Siz bu vakansiyaga allaqachon ariza yuborgansiz!');
      return;
    }

    jpState.applications.unshift({
      id: `APP-${Math.floor(200 + Math.random() * 799)}`,
      jobId: activeJobForModal.id,
      jobTitle: activeJobForModal.title,
      company: activeJobForModal.company,
      status: 'pending',
      statusText: 'Ko‘rib chiqilmoqda'
    });

    jpState.xp += 35;
    addTaskActivity(1);
    saveJPState();
    document.getElementById('job-modal').classList.add('hidden');
    renderChrome();
    renderDashboard();
    showToast('✅ Ariza yuborildi! +35 XP qo‘shildi');
  });

  // Education Quiz Controls
  document.getElementById('back-to-edu-subjects').addEventListener('click', () => {
    document.getElementById('edu-quiz-view').classList.add('hidden');
    document.getElementById('edu-subjects-view').classList.remove('hidden');
    renderEduSubjects();
  });

  document.getElementById('edu-check-btn').addEventListener('click', submitEduAnswer);
  document.getElementById('edu-prev-btn').addEventListener('click', () => {
    if (eduQIdx > 0) {
      eduQIdx--;
      eduSelectedOpt = null;
      renderEduQuiz();
    }
  });
  document.getElementById('edu-next-btn').addEventListener('click', () => {
    if (eduQIdx < 99) {
      eduQIdx++;
      eduSelectedOpt = null;
      renderEduQuiz();
    }
  });

  document.querySelectorAll('[data-edu-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-edu-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      eduFilter = btn.getAttribute('data-edu-filter');
      renderEduQuiz();
    });
  });

  // Career Quiz Controls
  document.getElementById('career-check-btn').addEventListener('click', submitCareerAnswer);
  document.getElementById('career-prev-btn').addEventListener('click', () => {
    const tr = CAREER_TRACKS.find(t => t.id === careerTrackId);
    if (careerQIdx > 0) {
      careerQIdx--;
      careerChosen = null;
      renderCareerQuestion();
    }
  });
  document.getElementById('career-next-btn').addEventListener('click', () => {
    const tr = CAREER_TRACKS.find(t => t.id === careerTrackId);
    if (careerQIdx < tr.questions.length - 1) {
      careerQIdx++;
      careerChosen = null;
      renderCareerQuestion();
    }
  });

  // Profile Edit & Gallery Upload
  document.getElementById('profile-edit-form').addEventListener('submit', (e) => {
    e.preventDefault();
    jpState.profile.firstName = document.getElementById('prof-first-name').value.trim();
    jpState.profile.lastName = document.getElementById('prof-last-name').value.trim();
    jpState.profile.age = document.getElementById('prof-age').value.trim();
    jpState.profile.phone = document.getElementById('prof-phone').value.trim();
    jpState.profile.specialty = document.getElementById('prof-specialty').value.trim();

    saveJPState();
    renderAllJP();
    showToast('✅ Profil ma’lumotlari saqlandi');
  });

  document.getElementById('gallery-upload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      jpState.profile.avatar = reader.result;
      saveJPState();
      renderChrome();
      renderProfilePage();
      showToast('🖼️ Galereyadan rasm yuklandi');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('reset-all-btn').addEventListener('click', () => {
    localStorage.removeItem(JP_STORAGE_KEY);
    location.reload();
  });
});
