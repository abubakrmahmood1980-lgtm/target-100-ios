/**
 * TARGET 100 — دیاری مامۆستا دڵشاد محمد علی
 * Apple iPhone (iOS) & iPad (iPadOS) Native-Feel Offline Web App (3,458 Questions, 94 Topics)
 */

const SONIC_ROSTER = [
  { id: 'auto', name: 'Sonic (ئۆتۆماتیک)', role: 'گۆڕینی زیرەک بەپێی یونت و ستریک', file: 'sonic_movie.png' },
  { id: 'sonic_movie', name: 'Sonic (Movie)', role: 'پاڵەوانی سەرەکی TARGET 100', file: 'sonic_movie.png' },
  { id: 'sonic_classic', name: 'Sonic Classic', role: 'خێرایی سۆنیك — Unit 1', file: 'sonic_classic.png' },
  { id: 'super_sonic', name: 'Super Sonic', role: 'ئاستی زێڕین (Streak 3+) — Unit 5', file: 'super_sonic.png' },
  { id: 'hyper_sonic', name: 'Hyper Sonic', role: 'هێزی بێسنوور (Streak 7+)', file: 'hyper_sonic.png' },
  { id: 'tails', name: 'Tails', role: 'پارێزەری Unit 2 و Reading', file: 'tails.png' },
  { id: 'knuckles', name: 'Knuckles', role: 'پارێزەری Unit 3 و Listening', file: 'knuckles.png' },
  { id: 'amy_rose', name: 'Amy Rose', role: 'پارێزەری Unit 4 و Activity Book', file: 'amy_rose.png' },
  { id: 'silver', name: 'Silver', role: 'پارێزەری Unit 6', file: 'silver.png' },
  { id: 'shadow', name: 'Shadow', role: 'پارێزەری Unit 7 و Literary Reader', file: 'shadow.png' },
  { id: 'blaze', name: 'Blaze the Cat', role: 'پارێزەری Unit 8', file: 'blaze.png' },
  { id: 'shadow_heart', name: 'Shadow (Heart)', role: 'کارەکتەری دڵخوازەکان', file: 'shadow_heart.png' },
  { id: 'amy_hammer', name: 'Amy (Hammer)', role: 'پارێزەری چالاکییەکان', file: 'amy_hammer.png' },
  { id: 'amy_classic', name: 'Amy Classic', role: 'هاوڕێی هاندەر', file: 'amy_classic.png' },
  { id: 'cream', name: 'Cream the Rabbit', role: 'پارێزەری Episode 1', file: 'cream.png' },
  { id: 'espio', name: 'Espio', role: 'پارێزەری Episode 2', file: 'espio.png' },
  { id: 'vector', name: 'Vector', role: 'پارێزەری Episode 3', file: 'vector.png' },
  { id: 'vector_up', name: 'Vector (Win)', role: 'هاوڕێی دەنگەکان (Sound)', file: 'vector_up.png' },
  { id: 'rouge', name: 'Rouge the Bat', role: 'پارێزەری Episode 4', file: 'rouge.png' },
  { id: 'rouge_classic', name: 'Rouge Classic', role: 'پارێزەری Episode 5', file: 'rouge_classic.png' },
  { id: 'big_cat', name: 'Big the Cat', role: 'پارێزەری Episode 6', file: 'big_cat.png' },
  { id: 'storm', name: 'Storm', role: 'پارێزەری Episode 7', file: 'storm.png' },
  { id: 'zavok', name: 'Zavok', role: 'پارێزەری Episode 8', file: 'zavok.png' },
  { id: 'zazz', name: 'Zazz', role: 'تەحەدای خێرا', file: 'zazz.png' },
  { id: 'gerald', name: 'Prof. Gerald', role: 'زانای پرسیارەکان', file: 'gerald.png' },
  { id: 'eggman', name: 'Dr. Eggman', role: 'بۆسی تاقیکردنەوەی وزاری', file: 'eggman.png' },
];

const UNIT_GUARDIANS = {
  u1: { file: 'sonic_classic.png', en: 'UNIT 1', ku: 'یونتی ١', accent: '#0070ff' },
  u2: { file: 'tails.png', en: 'UNIT 2', ku: 'یونتی ٢', accent: '#f59e0b' },
  u3: { file: 'knuckles.png', en: 'UNIT 3', ku: 'یونتی ٣', accent: '#ef4444' },
  u4: { file: 'amy_rose.png', en: 'UNIT 4', ku: 'یونتی ٤ (پێداچوونەوە)', accent: '#ec4899' },
  u5: { file: 'super_sonic.png', en: 'UNIT 5', ku: 'یونتی ٥', accent: '#eab308' },
  u6: { file: 'silver.png', en: 'UNIT 6', ku: 'یونتی ٦', accent: '#06b6d4' },
  u7: { file: 'shadow.png', en: 'UNIT 7', ku: 'یونتی ٧', accent: '#dc2626' },
  u8: { file: 'blaze.png', en: 'UNIT 8', ku: 'یونتی ٨ (پێداچوونەوە)', accent: '#a855f7' },
  ep1: { file: 'cream.png', en: 'EPISODE 1', ku: 'ئەڵقەی ١: The Old Sailor', accent: '#f59e0b' },
  ep2: { file: 'espio.png', en: 'EPISODE 2', ku: 'ئەڵقەی ٢: Changes at the Inn', accent: '#a855f7' },
  ep3: { file: 'vector.png', en: 'EPISODE 3', ku: 'ئەڵقەی ٣: The Sea-cook', accent: '#10b981' },
  ep4: { file: 'rouge.png', en: 'EPISODE 4', ku: 'ئەڵقەی ٤: The Voyage', accent: '#ec4899' },
  ep5: { file: 'rouge_classic.png', en: 'EPISODE 5', ku: 'ئەڵقەی ٥: The Island', accent: '#06b6d4' },
  ep6: { file: 'big_cat.png', en: 'EPISODE 6', ku: 'ئەڵقەی ٦: The Stockade', accent: '#6366f1' },
  ep7: { file: 'storm.png', en: 'EPISODE 7', ku: 'ئەڵقەی ٧: Sea Adventure', accent: '#0ea5e9' },
  ep8: { file: 'zavok.png', en: 'EPISODE 8', ku: 'ئەڵقەی ٨: Captain Silver', accent: '#ef4444' },
  consonants: { file: 'sonic_movie.png', en: 'CONSONANTS', ku: 'دەنگە نەبزوێنەکان', accent: '#ef4444' },
  suffixes: { file: 'vector_up.png', en: 'SUFFIXES', ku: 'پاشگرەکان (-ed / -es)', accent: '#10b981' },
  vowels: { file: 'super_sonic.png', en: 'VOWELS', ku: 'بزوێن و دووبزوێنەکان', accent: '#f59e0b' },
  stress: { file: 'hyper_sonic.png', en: 'WORD STRESS', ku: 'هێز لەسەر بڕگەکان', accent: '#00d4ff' },
};

const SECTION_GUARDIANS = {
  grammar: 'sonic_movie.png',
  reading: 'tails.png',
  listening: 'knuckles.png',
  reader: 'shadow.png',
  activity: 'amy_rose.png',
  sound: 'super_sonic.png',
};

const HAPPY_PHRASES = [
  ['نایابە! دەستت خۆش بێت! 🌟', 'خێرایی سۆنیك بەرەو نمرەی ١٠٠!'],
  ['بژی! وەڵامەکەت ١٠٠٪ ڕاستە! ⚡', '+١٠ ئەڵقەی زێڕین زیادبوو!'],
  ['ئافەرین پاڵەوان! 🏆', 'تۆ لە ڕێگای ڕاستی بۆ TARGET 100!'],
  ['سەرکەوتووبوویت! 💙', 'سۆنیك زۆر دڵخۆشە بەم ئاستە بەرزەت!'],
  ['زۆر جوانە! بەردەوام بە! 🚀', 'هەر وەڵامێکی ڕاست هەنگاوێکە بەرەو سەرکەوتن!'],
];

const SUPER_PHRASES = [
  ['سوپەر سۆنیك چالاک بوو! ⚡✨', 'زنجیرەیەکی سەرسوڕهێنەری وەڵامی ڕاست!'],
  ['هێزی بێسنوور — TARGET 100! 👑', 'ئەم ئاستە بێ وێنەیە، مەوەستە!'],
  ['خێرایی ڕووناکی! 💫🔥', 'نمرەی ١٠٠ چاوەڕێی تۆیە!'],
];

const SAD_PHRASES = [
  ['خەم مەخۆ... ئەم جارە هەڵە بوو 😔', 'سەیری وەڵامی ڕاست بکە بە ڕەنگی سەوز و لەبیری مەکە.'],
  ['هەوڵ بدەوە، نەزانین سەرەتای فێربوونە... 🌧️', 'ئەم پرسیارە خرایە بانکی هەڵەکان تا دووبارەی بکەیتەوە.'],
  ['سۆنیك کەمێک دڵتەنگ بوو... 💭', 'بەڵام دڵنیایە جارێکی تر بە دروستی وەڵامی دەدەیتەوە!'],
  ['ئارام بە و بە وردی بیخوێنەرەوە... ❓', 'فێربوون لە هەڵەکانەوە دەبێتە هۆی نمرەی ١٠٠!'],
];

const appState = {
  dataset: null,
  qById: new Map(),
  topicsById: new Map(),
  view: 'home',
  activeSection: 'grammar',
  activeUnit: 'u1',
  hubUnit: 'u1',
  quoteIdx: 0,
  quiz: null,
  examTimerId: null,
  installDismissed: false,
  progress: {
    answered: {},
    bookmarks: [],
    rings: 0,
    streak: 0,
    bestStreak: 0,
    lastTopicId: null,
    sound: true,
    theme: 'dark',
    companion: 'auto',
    autoAdvance: false,
  },
};

function sonicSrc(filename) {
  return `./assets/sonic/${filename}`;
}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeSafeHtml(str) {
  if (!str) return '';
  const placeholderOpen = '__UNDERLINE_OPEN__';
  const placeholderClose = '__UNDERLINE_CLOSE__';
  let s = String(str)
    .replace(/<u>/gi, placeholderOpen)
    .replace(/<\/u>/gi, placeholderClose)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  s = s
    .replace(new RegExp(placeholderOpen, 'g'), '<u>')
    .replace(new RegExp(placeholderClose, 'g'), '</u>');
  s = s.replace(/_{3,}|…{2,}|\.{4,}/g, '<span class="q-blank"></span>');
  return s;
}

function showToast(msg) {
  const box = document.getElementById('toast-container');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2400);
}

function openDrawer() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('drawer-backdrop')?.classList.add('open');
}
function closeDrawer() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('drawer-backdrop')?.classList.remove('open');
}

let saveTimer = null;
function scheduleSaveProgress() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem('target100_ios_progress_v1', JSON.stringify(appState.progress));
    } catch {}
  }, 250);
}

function loadInitialProgress() {
  try {
    const raw = localStorage.getItem('target100_ios_progress_v1');
    if (raw) {
      appState.progress = { ...appState.progress, ...JSON.parse(raw) };
    }
    appState.installDismissed = localStorage.getItem('target100_ios_install_dismissed') === '1';
  } catch {}
  window.SonicAudio.setEnabled(appState.progress.sound !== false);
  document.getElementById('btn-sound').textContent = appState.progress.sound !== false ? '🔊' : '🔇';
  if (appState.progress.theme === 'light') {
    document.body.classList.add('theme-light');
    document.getElementById('btn-theme').textContent = '☀️';
  }
}

function isStandalonePWA() {
  return window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
}

function getMistakeIds() {
  const ids = [];
  for (const [idStr, rec] of Object.entries(appState.progress.answered)) {
    if (rec && !rec.correct) ids.push(Number(idStr));
  }
  return ids;
}

function getStats() {
  const total = appState.dataset.questions.length;
  const entries = Object.values(appState.progress.answered);
  const solved = entries.length;
  const correct = entries.filter((e) => e.correct).length;
  const wrong = solved - correct;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const accuracy = solved ? Math.round((correct / solved) * 100) : 0;
  return { total, solved, correct, wrong, pct, accuracy };
}

function updateHUD() {
  const st = getStats();
  document.getElementById('hud-rings').textContent = appState.progress.rings.toLocaleString();
  document.getElementById('hud-streak').textContent = appState.progress.streak;
  document.getElementById('hud-target-pct').textContent = `${st.pct}%`;
  document.getElementById('nav-mistakes-count').textContent = st.wrong;
  document.getElementById('nav-bookmarks-count').textContent = appState.progress.bookmarks.length;

  const comp = SONIC_ROSTER.find((c) => c.id === appState.progress.companion) || SONIC_ROSTER[0];
  document.getElementById('sidebar-companion-img').src = sonicSrc(comp.file);
  document.getElementById('sidebar-companion-name').textContent = comp.name;
}

function renderSidebarSections() {
  const wrap = document.getElementById('sidebar-sections');
  wrap.innerHTML = '';
  for (const sec of appState.dataset.sections) {
    const count = appState.dataset.questions.filter((q) => q.section === sec.id).length;
    const shortKu = sec.id === 'reader' ? 'ئەدەب (دوورگەی گەنجینە)' : sec.ku;
    const btn = document.createElement('button');
    btn.className = 'nav-item';
    btn.dataset.view = 'section';
    btn.dataset.section = sec.id;
    btn.innerHTML = `
      <span class="nav-sec-dot" style="background:${sec.color}; color:${sec.color};"></span>
      <span class="nav-text">${shortKu}</span>
      <span class="nav-badge">${count}</span>
    `;
    btn.addEventListener('click', () => {
      window.SonicAudio.playClick();
      closeDrawer();
      openSection(sec.id);
    });
    wrap.appendChild(btn);
  }
}

function setActiveNav(view, sectionId = null) {
  document.querySelectorAll('.sidebar .nav-item').forEach((el) => {
    const match = el.dataset.view === view && (!sectionId || el.dataset.section === sectionId);
    el.classList.toggle('active', match);
  });
  const tabTarget = view === 'section' || view === 'quiz' ? 'sections-menu' : view === 'examRun' ? 'exam' : view;
  document.querySelectorAll('.ios-tabbar .tab-btn').forEach((el) => {
    el.classList.toggle('active', el.dataset.tab === tabTarget);
  });
}

function stopExamTimer() {
  if (appState.examTimerId) {
    clearInterval(appState.examTimerId);
    appState.examTimerId = null;
  }
}

function scrollToTop() {
  const main = document.getElementById('main-content');
  if (main) main.scrollTop = 0;
}

function switchUnitWithSonicFX(unitId, sectionKu, onSwitched) {
  const g = UNIT_GUARDIANS[unitId] || { file: 'sonic_classic.png', en: unitId.toUpperCase(), ku: unitId, accent: '#0070ff' };
  window.SonicFX.triggerUnitTransition(
    {
      unitEn: g.en,
      unitKu: g.ku,
      sectionKu: sectionKu || 'TARGET 100 — SONIC ZONE',
      guardianSrc: sonicSrc(g.file),
      accent: g.accent,
    },
    onSwitched
  );
}

/* ==========================================================================
   HOME VIEW (TEACHER DILSHAD + PHONE 07501178154 + SONIC + iOS INSTALL GUIDE)
   ========================================================================== */
function renderHome() {
  stopExamTimer();
  appState.view = 'home';
  setActiveNav('home');
  scrollToTop();

  const st = getStats();
  const quotes = appState.dataset.quotes || [];
  const quote = quotes[appState.quoteIdx % Math.max(1, quotes.length)] || {
    en: 'Success starts with small consistent steps.',
    ku: 'سەرکەوتن بە هەنگاوی بچووک و بەردەوام دەست پێ دەکات.',
  };

  const showInstallBanner = !isStandalonePWA() && !appState.installDismissed;

  const unitsList = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8'];
  const unitCardsHtml = unitsList
    .map((u) => {
      const g = UNIT_GUARDIANS[u];
      const cnt = appState.dataset.questions.filter((q) => q.unit === u).length;
      return `
        <div class="unit-chip-card" data-jump-unit="${u}">
          <img src="${sonicSrc(g.file)}" alt="${g.en}" />
          <div class="unit-chip-en">${g.en}</div>
          <div class="unit-chip-ku">${g.ku.split(' ')[0]} ${g.ku.split(' ')[1] || ''}</div>
          <div class="unit-chip-cnt">${cnt} پرسیار</div>
        </div>
      `;
    })
    .join('');

  const secCardsHtml = appState.dataset.sections
    .map((sec) => {
      const qs = appState.dataset.questions.filter((q) => q.section === sec.id);
      const tCount = appState.dataset.topics.filter((t) => t.section === sec.id).length;
      const done = qs.filter((q) => appState.progress.answered[q.id]?.correct).length;
      const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;
      const guardFile = SECTION_GUARDIANS[sec.id] || 'sonic_movie.png';
      return `
        <div class="sec-card" data-open-sec="${sec.id}" style="--sec-accent:${sec.color}">
          <div class="sec-card-top">
            <div>
              <div class="sec-card-en">${sec.en}</div>
              <div class="sec-card-ku">${sec.ku}</div>
              <div class="sec-card-meta">${qs.length} پرسیار  •  ${tCount} بابەت</div>
            </div>
            <img class="sec-card-char" src="${sonicSrc(guardFile)}" alt="${sec.en}" />
          </div>
          <div class="progress-bar-wrap">
            <div class="progress-bar-meta">
              <span>وەڵامی ڕاست: ${done} / ${qs.length}</span>
              <span>${pct}%</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        </div>
      `;
    })
    .join('');

  const main = document.getElementById('main-content');
  main.innerHTML = `
    <div class="view-animate">
      ${
        showInstallBanner
          ? `
        <div class="ios-install-banner" id="ios-install-banner">
          <div>
            <div class="ios-install-title">📲 دامەزراندن وەک ئەپڵیکەیشن لەسەر ئایفۆن و ئایپاد (بێ ئینتەرنێت)</div>
            <div class="ios-install-steps">لە Safari کلیک لە <strong>Share ⬆️</strong> بکە ← پاشان <strong>Add to Home Screen</strong> هەڵبژێرە ← دوگمەی <strong>Add</strong> داگرە!</div>
          </div>
          <button class="tb-icon-btn" id="dismiss-install-btn" title="داخستن">✕</button>
        </div>`
          : ''
      }

      <section class="hero-banner">
        <div class="hero-text">
          <div class="hero-kicker">⚡ Sunrise 12 — iPhone & iPad Edition • هەموو پرسیارەکان بە ئەنسەر کی</div>
          <div class="hero-logo-title">
            <span class="logo-target">TARGET</span>
            <span class="logo-100">100</span>
          </div>
          <h1 class="hero-dedication">دیاری مامۆستا دڵشاد محمد علی</h1>
          <div class="hero-contact-row">
            <a href="tel:07501178154" class="teacher-phone-pill" title="پەیوەندی ڕاستەوخۆ بە مامۆستا دڵشاد">
              <span>📞 پەیوەندی:</span>
              <span class="teacher-phone-num">07501178154</span>
            </a>
            <button class="phone-copy-mini" id="hero-copy-phone">📋 کۆپی</button>
            <span class="teacher-degree-pill">🎓 پسپۆڕی زمانی ئینگلیزی</span>
          </div>
          <p class="hero-sub">
            سەرجەم <strong>${st.total.toLocaleString()}</strong> پرسیاری پۆلی ١٢ بە ڕێکوپێکی بەگوێرەی هەموو بەش و یونت و بابەتەکان،
            تایبەت بە ئایفۆن و ئایپاد — کار دەکات بێ ئینتەرنێتیش!
          </p>
          <div class="hero-actions">
            <button class="btn-gold" id="hero-resume-btn">
              🚀 ${appState.progress.lastTopicId ? 'بەردەوام بوون' : 'دەستپێکردن (Unit 1)'}
            </button>
            <button class="btn-primary" id="hero-exam-btn">🏆 تاقیکردنەوەی وزاری</button>
            <button class="btn-glass" id="hero-intro-btn">📜 پەیامی مامۆستا دڵشاد</button>
          </div>
        </div>
        <div class="hero-sonic-stage">
          <div class="hero-ring-orbit"></div>
          <img class="hero-teacher-img" src="./assets/teacher_dilshad.png" alt="مامۆستا دڵشاد محمد علی" />
          <img class="hero-sonic-side" id="hero-super-sonic" src="${sonicSrc('super_sonic.png')}" alt="Super Sonic" />
          <img class="hero-sonic-main" id="hero-sonic-mascot" src="${sonicSrc('sonic_movie.png')}" alt="Sonic" />
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon-box" style="background:rgba(0,112,255,0.2);color:#38bdf8;">📚</div>
          <div>
            <div class="stat-val">${st.total.toLocaleString()}</div>
            <div class="stat-lbl">کۆی گشتی پرسیارەکان</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon-box" style="background:rgba(16,185,129,0.2);color:#34d399;">✅</div>
          <div>
            <div class="stat-val">${st.correct.toLocaleString()} <span style="font-size:13px;color:var(--text-muted)">(${st.accuracy}%)</span></div>
            <div class="stat-lbl">وەڵامە ڕاستەکان</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon-box" style="background:rgba(255,208,40,0.2);color:#fde047;">💍</div>
          <div>
            <div class="stat-val">${appState.progress.rings.toLocaleString()}</div>
            <div class="stat-lbl">ئەڵقە زێڕینەکان</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon-box" style="background:rgba(168,85,247,0.2);color:#d8b4fe;">🔥</div>
          <div>
            <div class="stat-val">${appState.progress.bestStreak}</div>
            <div class="stat-lbl">باشترین زنجیرەی ڕاست</div>
          </div>
        </div>
      </section>

      <div class="section-heading-row">
        <h2 class="section-heading">🌀 گەشتی خێرای یونتەکان (Unit 1 – Unit 8)</h2>
        <button class="mini-btn" id="home-open-unithub">هەموو یونتەکان ←</button>
      </div>
      <section class="unit-strip">${unitCardsHtml}</section>

      <div class="section-heading-row">
        <h2 class="section-heading">📘 سەرجەم بەشەکانی پڕۆگرام (٦ بەش)</h2>
      </div>
      <section class="sections-grid">${secCardsHtml}</section>

      <section class="motivation-card">
        <img class="motivation-img" src="${sonicSrc('sonic_motivation.jpg')}" alt="You Got This!" />
        <div class="motivation-body">
          <div class="motivation-tag">✨ وتەی هاندان (${(appState.quoteIdx % Math.max(1, quotes.length)) + 1} / ${quotes.length})</div>
          <div class="motivation-ku" id="home-quote-ku">${escapeSafeHtml(quote.ku)}</div>
          <div class="motivation-en" id="home-quote-en">"${escapeSafeHtml(quote.en)}"</div>
        </div>
        <button class="mini-btn" id="btn-next-quote">🔄 وتەی دواتر</button>
      </section>
    </div>
  `;

  document.getElementById('dismiss-install-btn')?.addEventListener('click', () => {
    appState.installDismissed = true;
    try { localStorage.setItem('target100_ios_install_dismissed', '1'); } catch {}
    document.getElementById('ios-install-banner')?.remove();
  });

  document.getElementById('hero-copy-phone')?.addEventListener('click', () => {
    window.SonicAudio.playClick();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('07501178154').catch(() => {});
    }
    showToast('ژمارە تەلەفۆن کۆپی کرا: 07501178154 📞');
  });

  [document.getElementById('hero-sonic-mascot'), document.getElementById('hero-super-sonic')].forEach((el) => {
    if (!el) return;
    el.addEventListener('click', () => {
      const rect = el.getBoundingClientRect();
      window.SonicAudio.playCorrect(3);
      window.SonicFX.burstCorrect(rect.left + rect.width / 2, rect.top + rect.height / 2, 3);
      el.classList.remove('spin-pop');
      void el.offsetWidth;
      el.classList.add('spin-pop');
    });
  });

  document.getElementById('hero-resume-btn').addEventListener('click', () => {
    window.SonicAudio.playClick();
    startTopicQuiz(appState.progress.lastTopicId || 't01');
  });
  document.getElementById('hero-exam-btn').addEventListener('click', () => {
    window.SonicAudio.playClick();
    renderExamSetup();
  });
  document.getElementById('hero-intro-btn').addEventListener('click', () => {
    window.SonicAudio.playClick();
    openIntroModal();
  });
  document.getElementById('home-open-unithub').addEventListener('click', () => {
    window.SonicAudio.playClick();
    renderUnitHub(appState.hubUnit, false);
  });

  document.querySelectorAll('[data-jump-unit]').forEach((card) => {
    card.addEventListener('click', () => {
      const u = card.dataset.jumpUnit;
      switchUnitWithSonicFX(u, 'گەشتی خێرای یونتەکان', () => renderUnitHub(u, false));
    });
  });

  document.querySelectorAll('[data-open-sec]').forEach((card) => {
    card.addEventListener('click', () => {
      window.SonicAudio.playClick();
      openSection(card.dataset.openSec);
    });
  });

  document.getElementById('btn-next-quote').addEventListener('click', () => {
    window.SonicAudio.playClick();
    appState.quoteIdx = (appState.quoteIdx + 1) % Math.max(1, quotes.length);
    const nextQ = quotes[appState.quoteIdx];
    if (nextQ) {
      document.getElementById('home-quote-ku').textContent = nextQ.ku;
      document.getElementById('home-quote-en').textContent = `"${nextQ.en}"`;
      document.querySelector('.motivation-tag').textContent = `✨ وتەی هاندان (${appState.quoteIdx + 1} / ${quotes.length})`;
    }
  });
}

/* ==========================================================================
   UNIT HUB & SECTION EXPLORER
   ========================================================================== */
function renderUnitHub(unitId = 'u1', withTransition = false) {
  stopExamTimer();
  const doRender = () => {
    appState.view = 'unithub';
    appState.hubUnit = unitId;
    setActiveNav('unithub');
    scrollToTop();

    const units = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8'];
    const g = UNIT_GUARDIANS[unitId] || UNIT_GUARDIANS.u1;
    const unitTopics = appState.dataset.topics.filter((t) => t.unit === unitId);
    const totalUnitQs = unitTopics.reduce((acc, t) => acc + t.count, 0);
    const unitDone = appState.dataset.questions.filter(
      (q) => q.unit === unitId && appState.progress.answered[q.id]?.correct
    ).length;

    const tabsHtml = units
      .map((u) => {
        const ug = UNIT_GUARDIANS[u];
        const cnt = appState.dataset.questions.filter((q) => q.unit === u).length;
        return `<button class="unit-tab-btn ${u === unitId ? 'active' : ''}" data-hub-unit="${u}"><span>${ug.en}</span><span class="unit-tab-cnt">${cnt}</span></button>`;
      })
      .join('');

    const groupedHtml = appState.dataset.sections
      .map((sec) => {
        const secTopics = unitTopics.filter((t) => t.section === sec.id);
        if (!secTopics.length) return '';
        return `
          <div class="lesson-group">
            <div class="lesson-group-title" style="color:${sec.color};">● ${sec.ku} — ${sec.en} (${secTopics.reduce((a, b) => a + b.count, 0)} پرسیار)</div>
            <div class="topics-grid">${secTopics.map((t) => buildTopicCardHtml(t)).join('')}</div>
          </div>
        `;
      })
      .join('');

    const curIdx = units.indexOf(unitId);
    const prevU = curIdx > 0 ? units[curIdx - 1] : null;
    const nextU = curIdx < units.length - 1 ? units[curIdx + 1] : null;

    document.getElementById('main-content').innerHTML = `
      <div class="view-animate">
        <div class="explorer-header">
          <div class="explorer-title-area">
            <img class="explorer-guardian" src="${sonicSrc(g.file)}" alt="${g.en}" />
            <div>
              <div class="explorer-title-en">${g.en} — COMPLETE UNIT HUB</div>
              <div class="explorer-title-ku">${g.ku}</div>
              <div class="sec-card-meta">${totalUnitQs} پرسیار لە ${unitTopics.length} بابەتدا • تەواوکراو: ${unitDone}</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${prevU ? `<button class="mini-btn" id="hub-prev-u">→ ${UNIT_GUARDIANS[prevU].en}</button>` : ''}
            <button class="btn-gold" id="hub-practice-all">⚡ هەموو ${g.en} (${totalUnitQs})</button>
            ${nextU ? `<button class="btn-primary" id="hub-next-u">${UNIT_GUARDIANS[nextU].en} ←</button>` : ''}
          </div>
        </div>
        <div class="unit-tabs-bar">${tabsHtml}</div>
        ${groupedHtml}
      </div>
    `;

    bindTopicCardEvents();
    document.querySelectorAll('[data-hub-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetU = btn.dataset.hubUnit;
        if (targetU === unitId) return;
        switchUnitWithSonicFX(targetU, 'گۆڕینی یونت — Unit Hub', () => renderUnitHub(targetU, false));
      });
    });
    document.getElementById('hub-prev-u')?.addEventListener('click', () => switchUnitWithSonicFX(prevU, 'یونتی پێشوو', () => renderUnitHub(prevU, false)));
    document.getElementById('hub-next-u')?.addEventListener('click', () => switchUnitWithSonicFX(nextU, 'یونتی دواتر', () => renderUnitHub(nextU, false)));
    document.getElementById('hub-practice-all').addEventListener('click', () => {
      window.SonicAudio.playClick();
      const qs = appState.dataset.questions.filter((q) => q.unit === unitId);
      startCustomQuiz({ titleEn: `${g.en} — Complete Unit`, titleKu: g.ku, sectionId: 'grammar', unitId, questions: qs, returnTo: () => renderUnitHub(unitId, false) });
    });
  };
  if (withTransition) switchUnitWithSonicFX(unitId, 'گۆڕینی یونت', doRender);
  else doRender();
}

function openSection(sectionId, unitId = null) {
  stopExamTimer();
  appState.view = 'section';
  appState.activeSection = sectionId;
  setActiveNav('section', sectionId);
  scrollToTop();

  const sec = appState.dataset.sections.find((s) => s.id === sectionId);
  const secTopics = appState.dataset.topics.filter((t) => t.section === sectionId);
  const units = [];
  for (const t of secTopics) {
    if (!units.some((u) => u.id === t.unit)) units.push({ id: t.unit, label: t.unitLabel, ku: t.unitKu });
  }
  const activeUnit = unitId && units.some((u) => u.id === unitId) ? unitId : units[0]?.id;
  appState.activeUnit = activeUnit;

  const g = UNIT_GUARDIANS[activeUnit] || { file: SECTION_GUARDIANS[sectionId] || 'sonic_movie.png', en: activeUnit, ku: '' };
  const activeTopics = secTopics.filter((t) => t.unit === activeUnit);
  const activeQsCount = activeTopics.reduce((a, t) => a + t.count, 0);

  const lessonsOrder = [];
  for (const t of activeTopics) {
    if (!lessonsOrder.includes(t.lesson)) lessonsOrder.push(t.lesson);
  }

  const tabsHtml = units
    .map((u) => {
      const cnt = secTopics.filter((t) => t.unit === u.id).reduce((a, b) => a + b.count, 0);
      return `<button class="unit-tab-btn ${u.id === activeUnit ? 'active' : ''}" data-sec-unit="${u.id}"><span>${u.label}</span><span class="unit-tab-cnt">${cnt}</span></button>`;
    })
    .join('');

  const groupsHtml = lessonsOrder
    .map((les) => {
      const list = activeTopics.filter((t) => t.lesson === les);
      return `<div class="lesson-group"><div class="lesson-group-title">⚡ ${les}</div><div class="topics-grid">${list.map((t) => buildTopicCardHtml(t)).join('')}</div></div>`;
    })
    .join('');

  const curIdx = units.findIndex((u) => u.id === activeUnit);
  const prevUnit = curIdx > 0 ? units[curIdx - 1] : null;
  const nextUnit = curIdx < units.length - 1 ? units[curIdx + 1] : null;

  document.getElementById('main-content').innerHTML = `
    <div class="view-animate">
      <div class="explorer-header">
        <div class="explorer-title-area">
          <img class="explorer-guardian" src="${sonicSrc(g.file)}" alt="${sec.en}" />
          <div>
            <div class="explorer-title-en" style="color:${sec.color};">${sec.en} • ${g.en}</div>
            <div class="explorer-title-ku">${sec.ku} — ${units[curIdx]?.ku || g.ku}</div>
            <div class="sec-card-meta">${activeQsCount} پرسیار لە ${activeTopics.length} بابەتدا</div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${prevUnit ? `<button class="mini-btn" id="sec-prev-unit">→ ${prevUnit.label}</button>` : ''}
          <button class="btn-gold" id="sec-practice-unit">⚡ هەموو ${units[curIdx]?.label} (${activeQsCount})</button>
          ${nextUnit ? `<button class="btn-primary" id="sec-next-unit">${nextUnit.label} ←</button>` : ''}
        </div>
      </div>
      <div class="unit-tabs-bar">${tabsHtml}</div>
      ${groupsHtml}
    </div>
  `;

  bindTopicCardEvents();
  document.querySelectorAll('[data-sec-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetU = btn.dataset.secUnit;
      if (targetU === activeUnit) return;
      switchUnitWithSonicFX(targetU, sec.ku, () => openSection(sectionId, targetU));
    });
  });
  document.getElementById('sec-prev-unit')?.addEventListener('click', () => switchUnitWithSonicFX(prevUnit.id, sec.ku, () => openSection(sectionId, prevUnit.id)));
  document.getElementById('sec-next-unit')?.addEventListener('click', () => switchUnitWithSonicFX(nextUnit.id, sec.ku, () => openSection(sectionId, nextUnit.id)));
  document.getElementById('sec-practice-unit').addEventListener('click', () => {
    window.SonicAudio.playClick();
    const qs = appState.dataset.questions.filter((q) => q.section === sectionId && q.unit === activeUnit);
    startCustomQuiz({ titleEn: `${sec.en} — ${units[curIdx]?.label}`, titleKu: `${sec.ku} — ${units[curIdx]?.ku}`, sectionId, unitId: activeUnit, questions: qs, returnTo: () => openSection(sectionId, activeUnit) });
  });
}

function buildTopicCardHtml(t) {
  const qs = appState.dataset.questions.filter((q) => q.topicId === t.id);
  const correctCnt = qs.filter((q) => appState.progress.answered[q.id]?.correct).length;
  const pct = t.count ? Math.round((correctCnt / t.count) * 100) : 0;

  let subHtml = '';
  if (t.subtopics && t.subtopics.length > 0) {
    const chips = t.subtopics
      .map((st) => {
        const stCnt = qs.filter((q) => q.subtopic === st).length;
        if (!stCnt) return '';
        return `<button class="subtopic-chip" data-start-subtopic="${t.id}" data-sub-name="${escapeAttr(st)}">${escapeAttr(st.slice(0, 36))} (${stCnt})</button>`;
      })
      .join('');
    if (chips) subHtml = `<div class="subtopic-chips">${chips}</div>`;
  }

  return `
    <div class="topic-card">
      <div>
        <div class="topic-card-header">
          <div class="topic-title-en">${escapeSafeHtml(t.title)}</div>
          <span class="topic-count-pill">${t.count} Qs</span>
        </div>
        <div class="progress-bar-wrap" style="margin-top:9px;">
          <div class="progress-bar-meta"><span>ڕاست: ${correctCnt} / ${t.count}</span><span>${pct}%</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      </div>
      ${subHtml}
      <div class="topic-actions">
        <button class="btn-primary" data-start-topic="${t.id}">▶ دەستپێکردن</button>
        <button class="btn-glass" data-open-ak="${t.id}">🔑 ئەنسەر کی</button>
      </div>
    </div>
  `;
}

function bindTopicCardEvents() {
  document.querySelectorAll('[data-start-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.SonicAudio.playClick();
      startTopicQuiz(btn.dataset.startTopic);
    });
  });
  document.querySelectorAll('[data-start-subtopic]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.SonicAudio.playClick();
      const tid = btn.dataset.startSubtopic;
      const subName = btn.dataset.subName;
      const t = appState.topicsById.get(tid);
      const qs = appState.dataset.questions.filter((q) => q.topicId === tid && q.subtopic === subName);
      if (qs.length) {
        startCustomQuiz({ titleEn: subName, titleKu: `${t.unitKu} — بابەتی تایبەت`, sectionId: t.section, unitId: t.unit, topicId: tid, questions: qs, returnTo: () => openSection(t.section, t.unit) });
      }
    });
  });
  document.querySelectorAll('[data-open-ak]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.SonicAudio.playClick();
      openAnswerKeyModal(btn.dataset.openAk);
    });
  });
}

/* ==========================================================================
   INTERACTIVE QUIZ ARENA (WITH TOUCH SWIPE + ALL 3 SONIC ANIMATIONS!)
   ========================================================================== */
function startTopicQuiz(topicId, startAtIndex = 0) {
  const t = appState.topicsById.get(topicId);
  if (!t) return;
  const qs = appState.dataset.questions.filter((q) => q.topicId === topicId);
  appState.progress.lastTopicId = topicId;
  scheduleSaveProgress();
  startCustomQuiz({
    titleEn: t.title,
    titleKu: `${t.unitKu} • ${t.lesson}`,
    sectionId: t.section,
    unitId: t.unit,
    topicId,
    questions: qs,
    startIndex: startAtIndex,
    returnTo: () => openSection(t.section, t.unit),
  });
}

function startCustomQuiz({
  titleEn,
  titleKu,
  sectionId = 'grammar',
  unitId = 'u1',
  topicId = null,
  questions = [],
  startIndex = 0,
  isExam = false,
  examMinutes = 0,
  returnTo = null,
}) {
  stopExamTimer();
  if (!questions.length) {
    showToast('هیچ پرسیارێک نەدۆزرایەوە!');
    return;
  }

  appState.view = isExam ? 'examRun' : 'quiz';
  if (!isExam && sectionId) setActiveNav('section', sectionId);
  else if (isExam) setActiveNav('examRun');
  scrollToTop();

  appState.quiz = {
    titleEn,
    titleKu,
    sectionId,
    unitId,
    topicId,
    questions: [...questions],
    index: Math.max(0, Math.min(startIndex, questions.length - 1)),
    sessionAnswers: {},
    showKurdishHint: false,
    isExam,
    examSecondsLeft: examMinutes * 60,
    examSubmitted: false,
    returnTo: returnTo || renderHome,
    sonicState: 'idle',
    sonicJustReacted: false,
    sonicHeadline: 'ئامادەیت بۆ وەڵامدانەوە؟ ⚡',
    sonicSub: 'یەکێک لە هەڵبژاردنەکان (A, B, C, D) دیاری بکە!',
  };

  if (isExam && examMinutes > 0) {
    appState.examTimerId = setInterval(() => {
      if (!appState.quiz || !appState.quiz.isExam || appState.quiz.examSubmitted) {
        stopExamTimer();
        return;
      }
      appState.quiz.examSecondsLeft--;
      const timerEl = document.getElementById('exam-timer-val');
      if (timerEl) timerEl.textContent = formatClock(appState.quiz.examSecondsLeft);
      if (appState.quiz.examSecondsLeft <= 0) {
        stopExamTimer();
        submitExam();
      }
    }, 1000);
  }

  renderQuizView();
}

function formatClock(sec) {
  const s = Math.max(0, sec);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function getActiveSonicImageForQuiz(state) {
  const qz = appState.quiz;
  if (qz.isExam && state === 'idle') return sonicSrc('eggman.png');
  if (state === 'super') return appState.progress.streak >= 7 ? sonicSrc('hyper_sonic.png') : sonicSrc('super_sonic.png');
  if (state === 'happy') {
    const happySet = ['sonic_classic.png', 'sonic_movie.png', 'super_sonic.png'];
    return sonicSrc(happySet[appState.progress.streak % happySet.length]);
  }
  if (state === 'sad') return sonicSrc('sonic_movie.png');
  if (appState.progress.companion && appState.progress.companion !== 'auto') {
    const comp = SONIC_ROSTER.find((c) => c.id === appState.progress.companion);
    if (comp) return sonicSrc(comp.file);
  }
  const g = UNIT_GUARDIANS[qz.unitId];
  return sonicSrc(g ? g.file : 'sonic_movie.png');
}

function renderQuizView() {
  const qz = appState.quiz;
  if (!qz) return;
  const q = qz.questions[qz.index];
  const sessionRec = qz.sessionAnswers[qz.index];
  const isBookmarked = appState.progress.bookmarks.includes(q.id);
  const maxOptLen = Math.max(...['A', 'B', 'C', 'D'].map((k) => (q.opts[k] || '').length));
  const singleCol = maxOptLen > 38;

  const optsHtml = ['A', 'B', 'C', 'D']
    .map((letter) => {
      let cls = 'option-btn';
      let disabled = '';
      if (qz.isExam) {
        if (sessionRec?.chosen === letter) cls += ' opt-selected-exam';
      } else if (sessionRec) {
        disabled = 'disabled';
        if (letter === q.ans) cls += ' opt-correct';
        else if (letter === sessionRec.chosen && !sessionRec.correct) cls += ' opt-wrong';
        else cls += ' opt-dim';
      }
      return `<button class="${cls}" data-opt="${letter}" ${disabled}><span class="opt-letter">${letter}</span><span class="opt-text">${escapeSafeHtml(q.opts[letter])}</span></button>`;
    })
    .join('');

  const secTopics = appState.dataset.topics.filter((t) => t.section === qz.sectionId);
  const secUnits = [];
  for (const t of secTopics) {
    if (!secUnits.some((u) => u.id === t.unit)) secUnits.push({ id: t.unit, label: t.unitLabel });
  }
  const unitJumpHtml = !qz.isExam && secUnits.length > 1
    ? `<select id="quiz-unit-jump" class="mini-btn" style="padding:6px 9px;">${secUnits.map((u) => `<option value="${u.id}" ${u.id === qz.unitId ? 'selected' : ''}>🌀 ${u.label}</option>`).join('')}</select>`
    : '';

  const dotsHtml = qz.questions
    .map((_, idx) => {
      const r = qz.sessionAnswers[idx];
      let cls = 'q-dot';
      if (idx === qz.index) cls += ' current';
      else if (r) cls += qz.isExam ? ' answered-exam' : r.correct ? ' correct' : ' wrong';
      return `<button class="${cls}" data-jump-q="${idx}">${idx + 1}</button>`;
    })
    .join('');

  const cardGlow = !qz.isExam && sessionRec ? (sessionRec.correct ? 'glow-correct' : 'glow-wrong') : '';
  const stageClass =
    (qz.sonicState === 'super'
      ? 'sonic-stage state-happy state-super'
      : qz.sonicState === 'happy'
      ? 'sonic-stage state-happy'
      : qz.sonicState === 'sad'
      ? 'sonic-stage state-sad'
      : 'sonic-stage') + (qz.sonicJustReacted ? ' just-reacted' : ' settled-reaction');

  const modeBadgeText =
    qz.sonicState === 'super' ? '⚡ SUPER SONIC!'
    : qz.sonicState === 'happy' ? '🎉 وەڵامی ڕاست!'
    : qz.sonicState === 'sad' ? '🌧️ هەڵە بوو...'
    : qz.isExam ? '🏆 تاقیکردنەوە' : '💙 هاوڕێی سۆنیك';

  const answeredInSession = Object.keys(qz.sessionAnswers).length;
  const correctInSession = Object.values(qz.sessionAnswers).filter((x) => x.correct).length;

  document.getElementById('main-content').innerHTML = `
    <div>
      <div class="quiz-topbar">
        <div class="quiz-crumb">
          <button class="mini-btn" id="quiz-back-btn">→ گەڕانەوە</button>
          <span class="quiz-crumb-topic">${escapeSafeHtml(qz.titleEn)}</span>
        </div>
        <div class="quiz-controls-row">
          ${unitJumpHtml}
          ${qz.isExam && qz.examSecondsLeft > 0 ? `<div class="exam-timer-pill">⏱ <span id="exam-timer-val">${formatClock(qz.examSecondsLeft)}</span></div>` : ''}
          ${qz.isExam ? `<button class="btn-danger" id="btn-submit-exam" style="padding:7px 13px;font-size:12.5px;">✅ ئەنجام</button>` : ''}
          ${!qz.isExam ? `<button class="mini-btn" id="btn-shuffle-qs">🔀 تێکەڵ</button>` : ''}
          ${!qz.isExam && qz.topicId ? `<button class="mini-btn" id="btn-quiz-ak">🔑 ئەنسەر کی</button>` : ''}
          ${!qz.isExam ? `<button class="mini-btn ${appState.progress.autoAdvance ? 'active-toggle' : ''}" id="btn-auto-adv">⏩ خۆکار</button>` : ''}
        </div>
      </div>

      <div class="quiz-arena-grid">
        <div>
          <div class="question-card ${cardGlow}" id="question-card">
            <div class="q-meta-row">
              <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
                <span class="q-num-badge">Q ${qz.index + 1} / ${qz.questions.length}</span>
                ${q.subtopic ? `<span class="q-subtopic-pill">${escapeSafeHtml(q.subtopic)}</span>` : ''}
                ${!qz.isExam ? `<span style="font-size:12px;color:var(--text-muted);font-weight:700;">ڕاست: ${correctInSession}/${answeredInSession}</span>` : ''}
              </div>
              <div style="display:flex;gap:6px;">
                ${q.ku && !qz.isExam ? `<button class="mini-btn ${qz.showKurdishHint ? 'active-toggle' : ''}" id="btn-ku-hint">💡 کوردی</button>` : ''}
                <button class="mini-btn ${isBookmarked ? 'active-toggle' : ''}" id="btn-bookmark">${isBookmarked ? '⭐' : '☆'}</button>
              </div>
            </div>

            <div class="q-stem">${escapeSafeHtml(q.q)}</div>
            ${q.ku && qz.showKurdishHint && !qz.isExam ? `<div class="q-kurdish-hint">💡 ${escapeSafeHtml(q.ku)}</div>` : ''}

            <div class="options-grid ${singleCol ? 'single-col' : ''}">${optsHtml}</div>

            <div class="quiz-footer">
              <button class="mini-btn" id="btn-prev-q" ${qz.index === 0 ? 'disabled style="opacity:0.4"' : ''}>→ پێشوو</button>
              <span class="swipe-hint">پەنجە ڕابکێشە (Swipe) بۆ پرسیاری دواتر/پێشوو</span>
              <button class="btn-primary" id="btn-next-q" style="padding:10px 20px;">
                ${qz.index === qz.questions.length - 1 ? (qz.isExam ? 'تەواوکردن 🏁' : 'ئەنجام 🏆') : 'پرسیاری دواتر ←'}
              </button>
            </div>
          </div>

          <div class="q-map-strip">
            <div class="q-map-title">
              <span>نەخشەی پرسیارەکان</span>
              <span>${answeredInSession} / ${qz.questions.length}</span>
            </div>
            <div class="q-dots">${dotsHtml}</div>
          </div>
        </div>

        <aside class="${stageClass}" id="sonic-stage">
          <div class="sonic-stage-header">
            <span class="sonic-mode-pill">${modeBadgeText}</span>
            <span>⚡ Streak: ${appState.progress.streak}</span>
          </div>
          <div class="sonic-visual-wrap">
            <div class="sonic-aura"></div>
            <div class="happy-orbit-rings"><span></span><span></span><span></span><span></span></div>
            <div class="sad-confusion-icons"><span>?</span><span>❓</span><span>💧</span></div>
            <img class="sonic-char-img" id="sonic-char-img" src="${getActiveSonicImageForQuiz(qz.sonicState)}" alt="Sonic" />
          </div>
          <div class="sonic-speech">
            <div>${escapeSafeHtml(qz.sonicHeadline)}</div>
            <div class="sonic-speech-sub">${escapeSafeHtml(qz.sonicSub)}</div>
          </div>
        </aside>
      </div>
    </div>
  `;

  // Touch Swipe Gesture Support for iPhone & iPad!
  const qCard = document.getElementById('question-card');
  let touchStartX = 0;
  let touchStartY = 0;
  qCard.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });
  qCard.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && qz.index < qz.questions.length - 1) {
        window.SonicAudio.playClick();
        goToQuizIndex(qz.index + 1);
      } else if (dx > 0 && qz.index > 0) {
        window.SonicAudio.playClick();
        goToQuizIndex(qz.index - 1);
      }
    }
  }, { passive: true });

  document.getElementById('quiz-back-btn').addEventListener('click', () => {
    window.SonicAudio.playClick();
    stopExamTimer();
    qz.returnTo();
  });

  document.getElementById('quiz-unit-jump')?.addEventListener('change', (e) => {
    const targetU = e.target.value;
    const sec = appState.dataset.sections.find((s) => s.id === qz.sectionId);
    switchUnitWithSonicFX(targetU, sec ? sec.ku : 'گۆڕینی یونت', () => {
      const firstTopic = appState.dataset.topics.find((t) => t.section === qz.sectionId && t.unit === targetU);
      if (firstTopic) startTopicQuiz(firstTopic.id);
      else openSection(qz.sectionId, targetU);
    });
  });

  document.querySelectorAll('.option-btn').forEach((btn) => {
    btn.addEventListener('click', () => handleAnswerChoice(btn.dataset.opt, btn));
  });

  document.getElementById('btn-ku-hint')?.addEventListener('click', () => {
    window.SonicAudio.playClick();
    qz.sonicJustReacted = false;
    qz.showKurdishHint = !qz.showKurdishHint;
    renderQuizView();
  });

  document.getElementById('btn-bookmark').addEventListener('click', () => {
    window.SonicAudio.playClick();
    qz.sonicJustReacted = false;
    toggleBookmark(q.id);
    renderQuizView();
  });

  document.getElementById('btn-prev-q').addEventListener('click', () => {
    if (qz.index > 0) { window.SonicAudio.playClick(); goToQuizIndex(qz.index - 1); }
  });

  document.getElementById('btn-next-q').addEventListener('click', () => {
    window.SonicAudio.playClick();
    if (qz.index < qz.questions.length - 1) goToQuizIndex(qz.index + 1);
    else if (qz.isExam) submitExam();
    else renderTopicComplete();
  });

  document.querySelectorAll('[data-jump-q]').forEach((dot) => {
    dot.addEventListener('click', () => { window.SonicAudio.playClick(); goToQuizIndex(Number(dot.dataset.jumpQ)); });
  });

  document.getElementById('btn-shuffle-qs')?.addEventListener('click', () => {
    window.SonicAudio.playClick();
    for (let i = qz.questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [qz.questions[i], qz.questions[j]] = [qz.questions[j], qz.questions[i]];
    }
    qz.index = 0;
    qz.sessionAnswers = {};
    qz.sonicState = 'idle';
    qz.sonicJustReacted = false;
    showToast('پرسیارەکان تێکەڵکران 🔀');
    renderQuizView();
  });

  document.getElementById('btn-quiz-ak')?.addEventListener('click', () => {
    window.SonicAudio.playClick();
    openAnswerKeyModal(qz.topicId);
  });

  document.getElementById('btn-auto-adv')?.addEventListener('click', () => {
    window.SonicAudio.playClick();
    appState.progress.autoAdvance = !appState.progress.autoAdvance;
    scheduleSaveProgress();
    showToast(appState.progress.autoAdvance ? 'دۆخی خۆکار چالاک کرا ⏩' : 'دۆخی خۆکار کوژێنرایەوە');
    renderQuizView();
  });

  document.getElementById('btn-submit-exam')?.addEventListener('click', () => submitExam());
}

function goToQuizIndex(nextIdx) {
  const qz = appState.quiz;
  if (!qz) return;
  qz.index = nextIdx;
  qz.showKurdishHint = false;
  qz.sonicJustReacted = false;
  const existing = qz.sessionAnswers[nextIdx];
  if (!qz.isExam && existing) {
    qz.sonicState = existing.correct ? (appState.progress.streak >= 3 ? 'super' : 'happy') : 'sad';
    qz.sonicHeadline = existing.correct ? 'پێشتر وەڵامی ڕاستت داوەتەوە! ✅' : `وەڵامی ڕاست (${qz.questions[nextIdx].ans}) بوو`;
    qz.sonicSub = existing.correct ? 'بەردەوام بە بەرەو پرسیاری دواتر!' : 'تێبینی بکە و لەبیری مەکە.';
  } else {
    qz.sonicState = 'idle';
    qz.sonicHeadline = qz.isExam ? 'تاقیکردنەوەی وزاری لە کاردایە...' : 'ئامادەیت بۆ وەڵامدانەوە؟ ⚡';
    qz.sonicSub = qz.isExam ? 'وەڵامەکەت هەڵبژێرە، ئەنجام لە کۆتاییدا دەردەکەوێت.' : 'یەکێک لە هەڵبژاردنەکان (A, B, C, D) دیاری بکە!';
  }
  renderQuizView();
}

function handleAnswerChoice(letter, btnEl) {
  const qz = appState.quiz;
  if (!qz) return;
  const q = qz.questions[qz.index];

  if (qz.isExam) {
    window.SonicAudio.playClick();
    qz.sessionAnswers[qz.index] = { chosen: letter, correct: letter === q.ans };
    renderQuizView();
    return;
  }

  if (qz.sessionAnswers[qz.index]) return;

  const isCorrect = letter === q.ans;
  qz.sessionAnswers[qz.index] = { chosen: letter, correct: isCorrect };
  appState.progress.answered[q.id] = { chosen: letter, correct: isCorrect };
  qz.sonicJustReacted = true;

  const rect = btnEl ? btnEl.getBoundingClientRect() : null;
  const ox = rect ? rect.left + rect.width / 2 : window.innerWidth * 0.5;
  const oy = rect ? rect.top + rect.height / 2 : window.innerHeight * 0.5;

  if (isCorrect) {
    appState.progress.streak += 1;
    if (appState.progress.streak > appState.progress.bestStreak) appState.progress.bestStreak = appState.progress.streak;
    const isSuper = appState.progress.streak >= 3;
    const reward = isSuper ? 15 : 10;
    appState.progress.rings += reward;

    const phrases = isSuper ? SUPER_PHRASES : HAPPY_PHRASES;
    const pick = phrases[Math.floor(Math.random() * phrases.length)];
    qz.sonicState = isSuper ? 'super' : 'happy';
    qz.sonicHeadline = pick[0];
    qz.sonicSub = `${pick[1]} (+${reward} 💍)`;

    window.SonicAudio.playCorrect(appState.progress.streak);
    window.SonicFX.burstCorrect(ox, oy, appState.progress.streak);
  } else {
    appState.progress.streak = 0;
    const pick = SAD_PHRASES[Math.floor(Math.random() * SAD_PHRASES.length)];
    qz.sonicState = 'sad';
    qz.sonicHeadline = pick[0];
    qz.sonicSub = `وەڵامی ڕاست: (${q.ans}) ${q.opts[q.ans]}`;

    window.SonicAudio.playWrong();
    window.SonicFX.burstWrong(ox, oy);
  }

  updateHUD();
  scheduleSaveProgress();
  renderQuizView();

  if (isCorrect && appState.progress.autoAdvance && qz.index < qz.questions.length - 1) {
    const capturedIdx = qz.index;
    setTimeout(() => {
      if (appState.quiz === qz && qz.index === capturedIdx) goToQuizIndex(capturedIdx + 1);
    }, 1350);
  }
}

function toggleBookmark(qId) {
  const idx = appState.progress.bookmarks.indexOf(qId);
  if (idx >= 0) {
    appState.progress.bookmarks.splice(idx, 1);
    showToast('لە دڵخوازەکان لابرا');
  } else {
    appState.progress.bookmarks.push(qId);
    showToast('زیادکرا بۆ دڵخوازەکان ⭐');
  }
  updateHUD();
  scheduleSaveProgress();
}

function renderTopicComplete() {
  const qz = appState.quiz;
  if (!qz) return;
  scrollToTop();
  const total = qz.questions.length;
  const correct = Object.values(qz.sessionAnswers).filter((x) => x.correct).length;
  const score100 = total ? Math.round((correct / total) * 100) : 0;
  const wrongQs = qz.questions.filter((_, i) => qz.sessionAnswers[i] && !qz.sessionAnswers[i].correct);

  window.SonicAudio.playVictory();
  window.SonicFX.burstCorrect(window.innerWidth * 0.5, window.innerHeight * 0.35, 5);

  let nextTopic = null;
  if (qz.topicId) {
    const allTopics = appState.dataset.topics;
    const curPos = allTopics.findIndex((t) => t.id === qz.topicId);
    if (curPos >= 0 && curPos + 1 < allTopics.length) nextTopic = allTopics[curPos + 1];
  }

  const celebChar = score100 >= 80 ? 'super_sonic.png' : score100 >= 50 ? 'sonic_classic.png' : 'tails.png';
  const msg = score100 === 100 ? 'ئەفسانەیی! ١٠٠ لە ١٠٠! 👑⚡' : score100 >= 80 ? 'زۆر نایابە! بەرەو TARGET 100! 🌟' : 'ئاستێکی باشە، بەردەوام بە! 💙';

  document.getElementById('main-content').innerHTML = `
    <div class="view-animate">
      <div class="complete-card" style="text-align:center;">
        <img src="${sonicSrc(celebChar)}" alt="Win" style="height:155px;object-fit:contain;margin-bottom:8px;animation:sonicFloat 2.8s ease-in-out infinite;" />
        <div class="score-hero-circle"><div class="score-hero-num">${score100}</div><div class="score-hero-of">لە ١٠٠</div></div>
        <h2 style="font-size:22px;font-weight:900;margin-bottom:8px;">${msg}</h2>
        <p style="color:var(--text-secondary);margin-bottom:20px;">${escapeSafeHtml(qz.titleEn)} — ڕاست: <strong>${correct}</strong> لە <strong>${total}</strong></p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button class="btn-glass" id="comp-back">← گەڕانەوە</button>
          ${wrongQs.length ? `<button class="btn-danger" id="comp-retry-wrong">🎯 دووبارەکردنەوەی ${wrongQs.length} هەڵە</button>` : ''}
          ${nextTopic ? `<button class="btn-gold" id="comp-next-topic">🚀 بابەتی دواتر</button>` : ''}
        </div>
      </div>
    </div>
  `;

  document.getElementById('comp-back').addEventListener('click', () => { window.SonicAudio.playClick(); qz.returnTo(); });
  document.getElementById('comp-retry-wrong')?.addEventListener('click', () => {
    window.SonicAudio.playClick();
    startCustomQuiz({ titleEn: `Mistakes — ${qz.titleEn}`, titleKu: 'پێداچوونەوەی هەڵەکان', sectionId: qz.sectionId, unitId: qz.unitId, questions: wrongQs, returnTo: qz.returnTo });
  });
  document.getElementById('comp-next-topic')?.addEventListener('click', () => {
    if (nextTopic.unit !== qz.unitId) {
      const sec = appState.dataset.sections.find((s) => s.id === nextTopic.section);
      switchUnitWithSonicFX(nextTopic.unit, sec ? sec.ku : '', () => startTopicQuiz(nextTopic.id));
    } else {
      window.SonicAudio.playClick();
      startTopicQuiz(nextTopic.id);
    }
  });
}

/* ==========================================================================
   EXAM SIMULATOR, MISTAKES, BOOKMARKS, SEARCH, GALLERY
   ========================================================================== */
function renderExamSetup() {
  stopExamTimer();
  appState.view = 'exam';
  setActiveNav('exam');
  scrollToTop();

  const secOptions = appState.dataset.sections.map((s) => `<option value="sec:${s.id}">${s.ku} (${s.en})</option>`).join('');
  const unitOptions = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8'].map((u) => `<option value="unit:${u}">${UNIT_GUARDIANS[u].ku}</option>`).join('');

  document.getElementById('main-content').innerHTML = `
    <div class="view-animate">
      <div class="exam-setup-card">
        <div class="exam-boss-banner">
          <img src="${sonicSrc('eggman.png')}" alt="Boss" />
          <div>
            <div style="font-family:var(--font-en);font-size:11.5px;font-weight:900;color:#fca5a5;">MINISTERIAL EXAM SIMULATOR</div>
            <h2 style="font-size:21px;font-weight:900;margin:4px 0;">تاقیکردنەوەی وزاری — TARGET 100 🏆</h2>
            <p style="font-size:13px;color:var(--text-secondary);">خۆت تاقی بکەرەوە بە پرسیاری هەڕەمەکی و نمرەکەت لە ١٠٠ ببینە!</p>
          </div>
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label>بواری پرسیارەکان</label>
            <select id="exam-scope" class="form-select">
              <option value="all">🌟 هەموو کتێبەکە — سەرجەم ٣,٤٥٨ پرسیار</option>
              <optgroup label="بەپێی بەشەکان">${secOptions}</optgroup>
              <optgroup label="بەپێی یونتەکان">${unitOptions}</optgroup>
            </select>
          </div>
          <div class="form-field">
            <label>ژمارەی پرسیارەکان</label>
            <select id="exam-count" class="form-select">
              <option value="20">٢٠ پرسیار</option>
              <option value="50" selected>٥٠ پرسیار (شێوازی وزاری)</option>
              <option value="100">١٠٠ پرسیار (چاڵنجی گەورە)</option>
            </select>
          </div>
          <div class="form-field">
            <label>ماوەی تاقیکردنەوە</label>
            <select id="exam-time" class="form-select">
              <option value="15">١٥ خولەک</option>
              <option value="45" selected>٤٥ خولەک</option>
              <option value="60">٦٠ خولەک</option>
              <option value="0">بێ کات</option>
            </select>
          </div>
          <div class="form-field" style="display:flex;align-items:flex-end;">
            <button class="btn-gold" id="btn-launch-exam" style="width:100%;padding:13px;">⚡ دەستپێکردنی تاقیکردنەوە</button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-launch-exam').addEventListener('click', () => {
    const scope = document.getElementById('exam-scope').value;
    const count = Number(document.getElementById('exam-count').value);
    const mins = Number(document.getElementById('exam-time').value);
    let pool = [...appState.dataset.questions];
    let label = 'تاقیکردنەوەی گشتی وزاری';
    if (scope.startsWith('sec:')) {
      const sid = scope.slice(4);
      pool = pool.filter((q) => q.section === sid);
      label = appState.dataset.sections.find((s) => s.id === sid).ku;
    } else if (scope.startsWith('unit:')) {
      const uid = scope.slice(5);
      pool = pool.filter((q) => q.unit === uid);
      label = UNIT_GUARDIANS[uid].ku;
    }
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = pool.slice(0, Math.min(count, pool.length));
    window.SonicFX.triggerUnitTransition(
      { unitEn: 'EXAM MODE', unitKu: label, sectionKu: `${chosen.length} پرسیار • TARGET 100`, guardianSrc: sonicSrc('eggman.png'), accent: '#ef4444' },
      () => startCustomQuiz({ titleEn: `Exam (${chosen.length} Qs)`, titleKu: label, sectionId: 'grammar', unitId: 'u1', questions: chosen, isExam: true, examMinutes: mins, returnTo: renderExamSetup })
    );
  });
}

function submitExam() {
  stopExamTimer();
  const qz = appState.quiz;
  if (!qz) return;
  qz.examSubmitted = true;
  scrollToTop();

  let correct = 0;
  qz.questions.forEach((q, idx) => {
    const rec = qz.sessionAnswers[idx];
    const ok = rec && rec.chosen === q.ans;
    if (ok) correct++;
    if (rec) appState.progress.answered[q.id] = { chosen: rec.chosen, correct: ok };
  });

  const score100 = Math.round((correct / qz.questions.length) * 100);
  appState.progress.rings += correct * 10;
  updateHUD();
  scheduleSaveProgress();

  if (score100 >= 70) {
    window.SonicAudio.playVictory();
    window.SonicFX.burstCorrect(window.innerWidth * 0.5, window.innerHeight * 0.35, 5);
  } else {
    window.SonicAudio.playWrong();
    window.SonicFX.burstWrong(window.innerWidth * 0.5, window.innerHeight * 0.4);
  }

  const reviewHtml = qz.questions
    .map((q, idx) => {
      const rec = qz.sessionAnswers[idx];
      const chosen = rec ? rec.chosen : null;
      const ok = chosen === q.ans;
      return `
        <div class="ak-item" style="border-color:${ok ? 'rgba(16,185,129,0.5)' : 'rgba(239,68,68,0.5)'};">
          <div class="ak-q">${idx + 1}. ${escapeSafeHtml(q.q)}</div>
          <div class="ak-opts">
            ${['A', 'B', 'C', 'D'].map((L) => `<span class="ak-opt ${L === q.ans ? 'is-right' : L === chosen && !ok ? 'is-wrong' : ''}">${L}) ${escapeSafeHtml(q.opts[L])}</span>`).join('')}
          </div>
        </div>
      `;
    })
    .join('');

  document.getElementById('main-content').innerHTML = `
    <div class="view-animate">
      <div class="complete-card" style="max-width:920px;">
        <div style="text-align:center;margin-bottom:20px;">
          <img src="${sonicSrc(score100 >= 80 ? 'super_sonic.png' : score100 >= 50 ? 'sonic_classic.png' : 'tails.png')}" style="height:140px;object-fit:contain;margin-bottom:8px;" />
          <div class="score-hero-circle"><div class="score-hero-num">${score100}</div><div class="score-hero-of">لە ١٠٠</div></div>
          <h2 style="font-size:21px;font-weight:900;margin-bottom:6px;">${score100 >= 85 ? 'نایابە! نمرەی وزاری چاوەڕێتە! 👑' : 'ئەنجامەکەت تۆمارکرا — سەیری شیکردنەوەکان بکە 💪'}</h2>
          <p style="color:var(--text-secondary);margin-bottom:14px;">ڕاست: <strong>${correct}</strong> • هەڵە: <strong>${qz.questions.length - correct}</strong> • +${correct * 10} 💍</p>
          <div style="display:flex;gap:10px;justify-content:center;">
            <button class="btn-gold" id="exam-new-btn">🔄 تاقیکردنەوەی نوێ</button>
            <button class="btn-glass" id="exam-home-btn">🏠 سەرەکی</button>
          </div>
        </div>
        <h3 style="margin-bottom:12px;">📋 شیکردنەوەی هەموو پرسیارەکان</h3>
        <div>${reviewHtml}</div>
      </div>
    </div>
  `;
  document.getElementById('exam-new-btn').addEventListener('click', () => renderExamSetup());
  document.getElementById('exam-home-btn').addEventListener('click', () => renderHome());
}

function renderCollectionView(mode) {
  stopExamTimer();
  appState.view = mode;
  setActiveNav(mode);
  scrollToTop();

  const isMistakes = mode === 'mistakes';
  const ids = isMistakes ? getMistakeIds() : [...appState.progress.bookmarks];
  const qs = ids.map((id) => appState.qById.get(id)).filter(Boolean);

  document.getElementById('main-content').innerHTML = `
    <div class="view-animate">
      <div class="explorer-header">
        <div class="explorer-title-area">
          <img class="explorer-guardian" src="${sonicSrc(isMistakes ? 'gerald.png' : 'shadow_heart.png')}" alt="" />
          <div>
            <div class="explorer-title-en">${isMistakes ? 'MISTAKES BANK' : 'BOOKMARKS'}</div>
            <div class="explorer-title-ku">${isMistakes ? 'بانکی هەڵەکانم' : 'پرسیارە دڵخوازەکان'}</div>
            <div class="sec-card-meta">${qs.length} پرسیار</div>
          </div>
        </div>
        ${qs.length ? `<button class="btn-gold" id="col-practice-btn">⚡ ڕاهێنان (${qs.length})</button>` : ''}
      </div>
      ${
        qs.length === 0
          ? `<div class="complete-card" style="text-align:center;padding:36px;">
               <img src="${sonicSrc(isMistakes ? 'super_sonic.png' : 'sonic_classic.png')}" style="height:135px;margin-bottom:10px;" />
               <h3>${isMistakes ? 'ئافەرین! هیچ هەڵەیەکت نییە 🎉' : 'هێشتا هیچ پرسیارێکی دڵخوازت نییە ⭐'}</h3>
             </div>`
          : `<div class="search-results-list">${qs.map((q, i) => `<div class="search-item" data-col-idx="${i}"><div class="search-item-meta"><span>${q.unitLabel}</span> • <span>${escapeSafeHtml(q.topic)}</span> • <span>#${q.num}</span></div><div class="search-item-q">${escapeSafeHtml(q.q)}</div><div class="search-item-ans">✔ ${q.ans}) ${escapeSafeHtml(q.opts[q.ans])}</div></div>`).join('')}</div>`
      }
    </div>
  `;

  if (qs.length) {
    document.getElementById('col-practice-btn').addEventListener('click', () => {
      window.SonicAudio.playClick();
      startCustomQuiz({ titleEn: isMistakes ? 'Mistakes Recovery' : 'Bookmarks', titleKu: isMistakes ? 'هەڵەکانم' : 'دڵخوازەکان', sectionId: qs[0].section, unitId: qs[0].unit, questions: qs, returnTo: () => renderCollectionView(mode) });
    });
    document.querySelectorAll('[data-col-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        window.SonicAudio.playClick();
        startCustomQuiz({ titleEn: isMistakes ? 'Mistakes Recovery' : 'Bookmarks', titleKu: isMistakes ? 'هەڵەکانم' : 'دڵخوازەکان', sectionId: qs[0].section, unitId: qs[0].unit, questions: qs, startIndex: Number(el.dataset.colIdx), returnTo: () => renderCollectionView(mode) });
      });
    });
  }
}

function renderSearchView() {
  stopExamTimer();
  appState.view = 'search';
  setActiveNav('search');
  scrollToTop();

  document.getElementById('main-content').innerHTML = `
    <div class="view-animate">
      <div class="explorer-header">
        <div class="explorer-title-area">
          <img class="explorer-guardian" src="${sonicSrc('espio.png')}" alt="Search" />
          <div>
            <div class="explorer-title-en">INSTANT SEARCH</div>
            <div class="explorer-title-ku">گەڕان لەناو ٣,٤٥٨ پرسیاردا</div>
            <div class="sec-card-meta">بە ئینگلیزی یان کوردی بنووسە...</div>
          </div>
        </div>
      </div>
      <div class="search-bar-box">
        <input id="global-search-input" class="search-input" type="search" placeholder="وشەیەک بنووسە (نموونە: passive, Silver, malaria)..." />
        <select id="global-search-sec" class="form-select" style="width:220px;">
          <option value="all">هەموو بەشەکان</option>
          ${appState.dataset.sections.map((s) => `<option value="${s.id}">${s.ku}</option>`).join('')}
        </select>
      </div>
      <div id="search-count-lbl" style="font-size:13px;color:var(--text-muted);margin-bottom:10px;font-weight:700;"></div>
      <div id="search-results" class="search-results-list"></div>
    </div>
  `;

  const inp = document.getElementById('global-search-input');
  const secSel = document.getElementById('global-search-sec');
  const resBox = document.getElementById('search-results');
  const cntLbl = document.getElementById('search-count-lbl');

  function runSearch() {
    const qStr = inp.value.trim().toLowerCase();
    const secFilter = secSel.value;
    if (!qStr) {
      cntLbl.textContent = 'وشەیەک بنووسە بۆ گەڕانی خێرا...';
      resBox.innerHTML = '';
      return;
    }
    const matches = [];
    for (const q of appState.dataset.questions) {
      if (secFilter !== 'all' && q.section !== secFilter) continue;
      const hay = `${q.q} ${q.ku} ${q.topic} ${q.subtopic} ${q.opts.A} ${q.opts.B} ${q.opts.C} ${q.opts.D}`.toLowerCase();
      if (hay.includes(qStr)) {
        matches.push(q);
        if (matches.length >= 100) break;
      }
    }
    cntLbl.textContent = matches.length >= 100 ? 'زیاتر لە ١٠٠ ئەنجام دۆزرایەوە' : `${matches.length} پرسیار دۆزرایەوە`;
    resBox.innerHTML = matches
      .map((q, i) => `<div class="search-item" data-sr-idx="${i}"><div class="search-item-meta"><span>${q.unitLabel}</span> • <span>${escapeSafeHtml(q.topic)}</span> • <span>Q#${q.num}</span></div><div class="search-item-q">${escapeSafeHtml(q.q)}</div>${q.ku ? `<div style="font-size:12px;color:#fde68a;margin-bottom:4px;">${escapeSafeHtml(q.ku)}</div>` : ''}<div class="search-item-ans">✔ ${q.ans}) ${escapeSafeHtml(q.opts[q.ans])}</div></div>`)
      .join('');
    resBox.querySelectorAll('[data-sr-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const picked = matches[Number(el.dataset.srIdx)];
        window.SonicAudio.playClick();
        startTopicQuiz(picked.topicId, picked.num - 1);
      });
    });
  }
  inp.addEventListener('input', runSearch);
  secSel.addEventListener('change', runSearch);
  runSearch();
}

function renderGalleryView() {
  stopExamTimer();
  appState.view = 'gallery';
  setActiveNav('gallery');
  scrollToTop();

  const cardsHtml = SONIC_ROSTER.map((c) => {
    const sel = appState.progress.companion === c.id;
    return `
      <div class="char-card ${sel ? 'selected' : ''}" data-pick-char="${c.id}">
        <img src="${sonicSrc(c.file)}" alt="${c.name}" loading="lazy" />
        <div class="char-card-name">${c.name}</div>
        <div class="char-card-role">${c.role}</div>
        ${sel ? '<div style="margin-top:5px;font-size:11px;color:var(--sonic-gold);font-weight:900;">✔ هەڵبژێردراوە</div>' : ''}
      </div>
    `;
  }).join('');

  document.getElementById('main-content').innerHTML = `
    <div class="view-animate">
      <div class="explorer-header">
        <div class="explorer-title-area">
          <img class="explorer-guardian" src="${sonicSrc('hyper_sonic.png')}" alt="Sonic Team" />
          <div>
            <div class="explorer-title-en">SONIC CHARACTERS (26)</div>
            <div class="explorer-title-ku">کارەکتەرەکانی سۆنیك — هاوڕێی خوێندنەکەت هەڵبژێرە</div>
          </div>
        </div>
      </div>
      <div class="gallery-grid">${cardsHtml}</div>
    </div>
  `;

  document.querySelectorAll('[data-pick-char]').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.pickChar;
      appState.progress.companion = id;
      scheduleSaveProgress();
      updateHUD();
      const rect = card.getBoundingClientRect();
      window.SonicAudio.playCorrect(2);
      window.SonicFX.burstCorrect(rect.left + rect.width / 2, rect.top + rect.height / 2, 2);
      showToast(`کارەکتەری ${SONIC_ROSTER.find((c) => c.id === id).name} هەڵبژێردرا! 💙`);
      renderGalleryView();
    });
  });
}

/* ==========================================================================
   MODALS & NAVIGATION BINDINGS
   ========================================================================== */
function openIntroModal() {
  document.getElementById('intro-letter-content').textContent = appState.dataset.meta.intro || '';
  document.getElementById('intro-modal').classList.remove('hidden');
}

function openAnswerKeyModal(topicId) {
  const t = appState.topicsById.get(topicId);
  if (!t) return;
  const qs = appState.dataset.questions.filter((q) => q.topicId === topicId);
  document.getElementById('ak-modal-title').textContent = `ئەنسەر کی: ${t.title} (${qs.length})`;
  const filterInp = document.getElementById('ak-filter-input');
  const bodyEl = document.getElementById('ak-modal-body');
  filterInp.value = '';

  function renderList(ft = '') {
    const f = ft.trim().toLowerCase();
    const list = f ? qs.filter((q) => `${q.num} ${q.q} ${q.ku} ${q.opts.A} ${q.opts.B} ${q.opts.C} ${q.opts.D}`.toLowerCase().includes(f)) : qs;
    bodyEl.innerHTML = list
      .map((q) => `<div class="ak-item"><div class="ak-q">${q.num}. ${escapeSafeHtml(q.q)}</div>${q.ku ? `<div style="font-size:12.5px;color:#fde68a;margin-bottom:5px;direction:rtl;text-align:right;">${escapeSafeHtml(q.ku)}</div>` : ''}<div class="ak-opts">${['A', 'B', 'C', 'D'].map((L) => `<span class="ak-opt ${L === q.ans ? 'is-right' : ''}">${L}) ${escapeSafeHtml(q.opts[L])}</span>`).join('')}</div></div>`)
      .join('');
  }
  filterInp.oninput = () => renderList(filterInp.value);
  renderList();
  document.getElementById('answerkey-modal').classList.remove('hidden');
}

function bindGlobalControls() {
  document.getElementById('btn-mobile-menu')?.addEventListener('click', () => { window.SonicAudio.playClick(); openDrawer(); });
  document.getElementById('btn-close-drawer')?.addEventListener('click', () => closeDrawer());
  document.getElementById('drawer-backdrop')?.addEventListener('click', () => closeDrawer());

  document.getElementById('btn-sound').addEventListener('click', () => {
    appState.progress.sound = !appState.progress.sound;
    window.SonicAudio.setEnabled(appState.progress.sound);
    document.getElementById('btn-sound').textContent = appState.progress.sound ? '🔊' : '🔇';
    if (appState.progress.sound) window.SonicAudio.playClick();
    scheduleSaveProgress();
  });

  document.getElementById('btn-theme').addEventListener('click', () => {
    window.SonicAudio.playClick();
    const isLight = document.body.classList.toggle('theme-light');
    appState.progress.theme = isLight ? 'light' : 'dark';
    document.getElementById('btn-theme').textContent = isLight ? '☀️' : '🌙';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#ffffff' : '#050d24');
    scheduleSaveProgress();
  });

  // Sidebar links
  document.querySelector('[data-view="home"]').addEventListener('click', () => { window.SonicAudio.playClick(); closeDrawer(); renderHome(); });
  document.querySelector('[data-view="unithub"]').addEventListener('click', () => { closeDrawer(); switchUnitWithSonicFX(appState.hubUnit, 'یونتەکانی Sunrise 12', () => renderUnitHub(appState.hubUnit, false)); });
  document.querySelector('[data-view="exam"]').addEventListener('click', () => { window.SonicAudio.playClick(); closeDrawer(); renderExamSetup(); });
  document.querySelector('[data-view="mistakes"]').addEventListener('click', () => { window.SonicAudio.playClick(); closeDrawer(); renderCollectionView('mistakes'); });
  document.querySelector('[data-view="bookmarks"]').addEventListener('click', () => { window.SonicAudio.playClick(); closeDrawer(); renderCollectionView('bookmarks'); });
  document.querySelector('[data-view="search"]').addEventListener('click', () => { window.SonicAudio.playClick(); closeDrawer(); renderSearchView(); });
  document.querySelector('[data-view="gallery"]').addEventListener('click', () => { window.SonicAudio.playClick(); closeDrawer(); renderGalleryView(); });
  document.getElementById('sidebar-companion-btn').addEventListener('click', () => { window.SonicAudio.playClick(); closeDrawer(); renderGalleryView(); });

  // iPhone Bottom Tab Bar
  document.querySelectorAll('.ios-tabbar .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      if (tab === 'home') { window.SonicAudio.playClick(); closeDrawer(); renderHome(); }
      else if (tab === 'unithub') { closeDrawer(); switchUnitWithSonicFX(appState.hubUnit, 'یونتەکانی Sunrise 12', () => renderUnitHub(appState.hubUnit, false)); }
      else if (tab === 'sections-menu') { window.SonicAudio.playClick(); openDrawer(); }
      else if (tab === 'exam') { window.SonicAudio.playClick(); closeDrawer(); renderExamSetup(); }
      else if (tab === 'search') { window.SonicAudio.playClick(); closeDrawer(); renderSearchView(); }
    });
  });

  // Modals
  document.getElementById('close-intro-modal').addEventListener('click', () => document.getElementById('intro-modal').classList.add('hidden'));
  document.getElementById('btn-intro-ok').addEventListener('click', () => document.getElementById('intro-modal').classList.add('hidden'));
  document.getElementById('close-ak-modal').addEventListener('click', () => document.getElementById('answerkey-modal').classList.add('hidden'));
  ['intro-modal', 'answerkey-modal'].forEach((id) => {
    document.getElementById(id).addEventListener('click', (e) => { if (e.target.id === id) e.target.classList.add('hidden'); });
  });

  // Hardware keyboard support (for iPad Magic Keyboard & Mac!)
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if ((appState.view === 'quiz' || appState.view === 'examRun') && appState.quiz) {
      const k = e.key.toUpperCase();
      const mapKey = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', A: 'A', B: 'B', C: 'C', D: 'D' };
      if (mapKey[k]) {
        const btn = document.querySelector(`.option-btn[data-opt="${mapKey[k]}"]`);
        if (btn && !btn.disabled) handleAnswerChoice(mapKey[k], btn);
      } else if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowLeft') {
        e.preventDefault();
        document.getElementById('btn-next-q')?.click();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        document.getElementById('btn-prev-q')?.click();
      }
    }
  });
}

async function initApp() {
  window.SonicFX.init();
  loadInitialProgress();

  // Register Offline Service Worker for iPhone & iPad offline mode!
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const resp = await fetch('./data/dataset.json');
  const data = await resp.json();
  appState.dataset = data;
  for (const q of data.questions) appState.qById.set(q.id, q);
  for (const t of data.topics) appState.topicsById.set(t.id, t);

  renderSidebarSections();
  bindGlobalControls();
  updateHUD();
  renderHome();
}

window.addEventListener('DOMContentLoaded', initApp);
