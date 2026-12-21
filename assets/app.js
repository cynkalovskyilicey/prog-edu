"use strict";

/* =========================================================
   PROG EDU 0.8
   Конструктор навчальних програм профільної школи

   Основна логіка:
   1. Створення власної навчальної програми.
   2. Використання модельної програми як джерела.
   3. Тематичне планування.
   4. Календарне планування.
   5. Контроль навчальних годин.
   6. Перевірка обов'язкових компонентів.
   7. Експорт у Word.
   8. Резервне копіювання.

   Імпорт документа є допоміжним інструментом.
   Він не створює автоматично готову навчальну програму.
   ========================================================= */


/* =========================================================
   1. СТРУКТУРА НАВЧАЛЬНОЇ ПРОГРАМИ
   ========================================================= */

const sections = [
  {
    id: "passport",
    part: "intro",
    title: "Паспорт навчальної програми",
    desc: "Основні відомості про навчальний предмет або інтегрований курс.",
    fields: [
      ["title", "Назва навчального предмета / курсу", "text", "Назва курсу", 1],
      ["status", "Статус освітнього компонента", "select", [
        "Обов’язковий компонент",
        "Вибірковий профільний компонент",
        "Вибірковий непрофільний компонент",
        "Інше"
      ], 0],
      ["form", "Форма компонента", "select", [
        "Навчальний предмет",
        "Інтегрований курс",
        "Міжгалузевий курс",
        "Навчальний модуль",
        "Практикум",
        "Інше"
      ], 0],
      ["grades", "Класи / роки навчання", "text", "Наприклад: 10–12 класи", 1],
      ["level", "Рівень опанування", "select", [
        "Основний рівень",
        "Поглиблений рівень",
        "Основний і поглиблений рівні"
      ], 1],
      ["hours", "Загальний обсяг, годин", "number", "Наприклад: 70", 1],
      ["weekly", "Годин на тиждень", "text", "Наприклад: 2", 0],
      ["duration", "Тривалість", "select", [
        "Один семестр",
        "Навчальний рік",
        "Два роки",
        "Три роки",
        "Інше"
      ], 0],
      ["field", "Освітня галузь", "text", "Інформатична освітня галузь", 1],
      ["profile", "Профіль навчання", "text", "Назва профілю", 0],
      ["standard", "Нормативна основа", "textarea", "Державний стандарт, типова освітня програма, модельна навчальна програма, інші документи.", 1],
      ["modelProgram", "Модельна навчальна програма, на основі якої розроблено документ", "textarea", "Назва, автори, рік, джерело або посилання.", 0],
      ["authors", "Автор / автори власної програми", "text", "ПІБ, посада, заклад освіти", 1],
      ["institution", "Заклад освіти", "text", "Повна назва закладу освіти", 0],
      ["version", "Рік / версія програми", "text", "Наприклад: 2027", 0],
      ["presentation", "Коротка презентація курсу", "textarea", "Про що курс і чого навчиться учень?", 1]
    ]
  },

  {
    id: "need",
    part: "intro",
    title: "Актуальність та обґрунтування курсу",
    desc: "Освітня потреба, актуальність і підстави для створення програми.",
    fields: [
      ["need", "Яку освітню потребу задовольняє курс?", "textarea", "Опишіть освітню потребу учнів.", 1],
      ["relevance", "Обґрунтування актуальності", "textarea", "Чому цей курс важливий для сучасних учнів?", 1],
      ["evidence", "Освітній запит", "textarea", "Інтереси учнів, запити громади, професійні перспективи.", 0],
      ["audience", "Цільова група учнів", "textarea", "Класи, вік, інтереси, попередня підготовка.", 1],
      ["prerequisites", "Попередня підготовка", "textarea", "Які знання та вміння бажано мати учням?", 0]
    ]
  },

  {
    id: "trajectory",
    part: "intro",
    title: "Місце курсу в освітній траєкторії",
    desc: "Рівень навчання, профіль, вибір компонента та зв'язки з іншими курсами.",
    fields: [
      ["trajectory", "Місце курсу в освітній траєкторії", "textarea", "Поясніть місце курсу в освітній програмі профільного ліцею.", 1],
      ["profileType", "Зв'язок із профілем", "select", [
        "Профільний курс",
        "Вибірковий курс за профілем",
        "Вибірковий курс поза профілем",
        "Міжпрофільний курс",
        "Універсальний курс"
      ], 1],
      ["profileAdaptation", "Адаптація до профілю навчання", "textarea", "Як зміст курсу враховує профіль та освітні потреби учнів?", 1],
      ["courseConnections", "Зв'язки з іншими курсами", "textarea", "З якими предметами та освітніми компонентами узгоджується курс?", 1],
      ["individualPath", "Індивідуальні освітні траєкторії", "textarea", "Які можливості вибору тем, завдань, рівнів складності передбачені?", 0]
    ]
  },

  {
    id: "goal",
    part: "intro",
    title: "Мета і завдання",
    desc: "Мета, провідні ідеї, принципи та завдання програми.",
    fields: [
      ["goal", "Мета програми", "textarea", "Сформулюйте мету програми.", 1],
      ["tasks", "Завдання програми", "textarea", "Перелічіть основні завдання.", 1],
      ["principles", "Принципи та підходи", "textarea", "Компетентнісний, діяльнісний, особистісно орієнтований та інші підходи.", 0],
      ["standardResults", "Узгодження з обов'язковими результатами навчання", "textarea", "Як програма забезпечує досягнення відповідних результатів навчання за освітньою галуззю?", 1]
    ]
  },

  {
    id: "practice",
    part: "intro",
    title: "Практична спрямованість курсу",
    desc: "Компетентнісні завдання, навчальні проєкти та практичне застосування знань.",
    fields: [
      ["competencyTask", "Компетентнісне завдання", "textarea", "Опишіть практичну ситуацію, завдання учня, очікуваний результат і критерії успіху.", 1],
      ["learningProject", "Навчальний проєкт", "textarea", "Опишіть тему, мету, етапи роботи та підсумковий продукт.", 1],
      ["practicalApplication", "Практичне застосування знань", "textarea", "Як учні застосовуватимуть знання у реальних ситуаціях?", 0],
      ["differentiation", "Диференціація та підтримка", "textarea", "Як передбачено роботу учнів із різним рівнем підготовки?", 1],
      ["career", "Професійне самовизначення", "textarea", "Як курс допомагає досліджувати професії та професійні напрями?", 1],
      ["partners", "Зовнішні партнери", "textarea", "Можливі експерти, установи, підприємства, заклади освіти.", 0]
    ]
  },

  {
    id: "results",
    part: "main",
    title: "Очікувані результати навчання",
    desc: "Знання, уміння, ставлення та компетентності, яких мають досягти учні.",
    fields: [
      ["results", "Очікувані результати навчання", "textarea", "Що знатиме, розумітиме та зможе робити учень?", 1],
      ["competencies", "Ключові компетентності та наскрізні вміння", "textarea", "Опишіть компетентності та наскрізні вміння.", 1],
      ["subjectResults", "Предметні результати", "textarea", "Яких результатів учні досягнуть у межах інформатичної освітньої галузі?", 1],
      ["products", "Учнівські продукти / докази навчання", "textarea", "Проєкти, дослідження, цифрові продукти, презентації тощо.", 0]
    ]
  },

  {
    id: "content",
    part: "main",
    title: "Зміст навчальної програми",
    desc: "Змістові лінії, модулі, теми та послідовність навчання.",
    fields: [
      ["structure", "Структура / змістові лінії / модулі", "textarea", "Опишіть структуру програми та послідовність модулів.", 1],
      ["content", "Загальний зміст навчального матеріалу", "textarea", "Основні змістові лінії та теми.", 1],
      ["hoursBalance", "Розподіл навчального часу", "textarea", "Теорія, практика, дослідження, проєкти та інші види роботи.", 0],
      ["projects", "Практичні та проєктні завдання", "textarea", "Основні практичні завдання та проєкти.", 0]
    ]
  },

  {
    id: "assessment",
    part: "main",
    title: "Система оцінювання",
    desc: "Підходи, критерії та інструменти оцінювання результатів навчання.",
    fields: [
      ["approach", "Підходи до оцінювання", "textarea", "Формувальне, поточне, підсумкове оцінювання.", 1],
      ["criteria", "Критерії оцінювання", "textarea", "Опишіть критерії та ознаки якісного виконання робіт.", 1],
      ["taskCriteria", "Критерії компетентнісного завдання", "textarea", "Що враховується під час оцінювання практичного завдання?", 1],
      ["projectCriteria", "Критерії навчального проєкту", "textarea", "Актуальність, самостійність, процес, результат, презентація.", 1],
      ["tools", "Інструменти оцінювання", "textarea", "Рубрики, чек-листи, тести, портфоліо, самооцінювання.", 0],
      ["feedback", "Зворотний зв'язок", "textarea", "Як учень отримує відгук і рекомендації?", 0]
    ]
  },

  {
    id: "methods",
    part: "main",
    title: "Організація навчання",
    desc: "Форми, методи, диференціація та підтримка учнів.",
    fields: [
      ["methods", "Методи та форми навчання", "textarea", "Практикуми, дослідження, проєкти, дискусії тощо.", 1],
      ["formatLearning", "Форма здобуття освіти", "select", [
        "Очна",
        "Змішана",
        "Дистанційна",
        "Гнучке поєднання"
      ], 0],
      ["differentiationMethods", "Диференціація навчання", "textarea", "Різнорівневі завдання, індивідуальні маршрути, додаткова підтримка.", 1],
      ["inclusion", "Доступність та інклюзивність", "textarea", "Які адаптації та підтримка передбачені для учнів?", 0],
      ["careerMethods", "Професійне самовизначення", "textarea", "Як навчання пов'язане з професійними сферами?", 0]
    ]
  },

  {
    id: "resources",
    part: "main",
    title: "Засоби навчання та обладнання",
    desc: "Матеріально-технічне, програмне та інформаційне забезпечення.",
    fields: [
      ["equipment", "Обладнання та матеріально-технічне забезпечення", "textarea", "Комп'ютери, пристрої, мережа, мультимедійне обладнання.", 1],
      ["software", "Програмне забезпечення", "textarea", "Операційні системи, прикладні програми, онлайн-сервіси.", 1],
      ["sources", "Навчальні та інформаційні ресурси", "textarea", "Підручники, посібники, електронні ресурси, сайти.", 0],
      ["partnersResources", "Зовнішні ресурси", "textarea", "Установи, експерти, заклади освіти, підприємства.", 0]
    ]
  },

  {
    id: "digital",
    part: "final",
    title: "Цифрові ресурси та штучний інтелект",
    desc: "Використання цифрових платформ, програмних інструментів та ШІ.",
    fields: [
      ["digitalPlatforms", "Цифрові платформи та сервіси", "textarea", "Які платформи використовуватимуться в навчанні?", 1],
      ["aiUse", "Використання штучного інтелекту", "textarea", "Для яких навчальних завдань можна використовувати ШІ?", 1],
      ["aiVerification", "Перевірка результатів ШІ", "textarea", "Як учні перевіряють достовірність, точність і доречність відповідей ШІ?", 0],
      ["digitalSafety", "Безпека цифрового середовища", "textarea", "Захист даних, приватність, безпечна робота в мережі.", 1]
    ]
  },

  {
    id: "integrity",
    part: "final",
    title: "Академічна доброчесність і цифрова етика",
    desc: "Правила відповідального навчання та використання цифрових технологій.",
    fields: [
      ["integrity", "Академічна доброчесність", "textarea", "Правила самостійної роботи, цитування та використання джерел.", 1],
      ["digitalEthics", "Цифрова етика", "textarea", "Відповідальне спілкування, авторське право, цифровий слід.", 1],
      ["aiEthics", "Етичне використання ШІ", "textarea", "Правила зазначення використання ШІ та відповідальності учня.", 1]
    ]
  },

  {
    id: "implementation",
    part: "final",
    title: "Умови реалізації програми",
    desc: "Реалістичність упровадження, моніторинг та оновлення програми.",
    fields: [
      ["implementationConditions", "Умови реалізації в закладі освіти", "textarea", "Чи відповідає програма наявним кадрам, обладнанню, часу та ресурсам?", 1],
      ["monitoring", "Моніторинг якості реалізації", "textarea", "Як аналізуватимуться результати навчання та ефективність програми?", 1],
      ["revision", "Порядок перегляду та оновлення", "textarea", "Коли та за яких умов переглядається програма?", 0],
      ["approval", "Схвалення програми", "textarea", "Педагогічна рада, дата, протокол.", 0]
    ]
  }
];

const PARTS = {
  intro: {
    title: "I. ВСТУПНА ЧАСТИНА",
    description: "Обґрунтування, освітня траєкторія, мета та практична спрямованість курсу."
  },
  main: {
    title: "II. ОСНОВНА ЧАСТИНА",
    description: "Очікувані результати, зміст програми та організація навчання."
  },
  final: {
    title: "III. ПРИКІНЦЕВА ЧАСТИНА",
    description: "Методичні рекомендації, оцінювання, цифрові ресурси та умови реалізації."
  }
};

const STORAGE_KEY = "progedu-draft-v1";


/* =========================================================
   2. ПОЧАТКОВІ ДАНІ
   ========================================================= */

const blank = {
  meta: {},
  topics: [],
  planning: {
    mode: "annual",
    calendar: {
      startDate: "",
      lessonDays: [1],
      holidays: "",
      lessonDuration: 45,
      skipHolidays: true
    },
    periods: [{
      id: "period-1",
      name: "Навчальний рік",
      weeks: "",
      weeklyHours: "",
      pattern: "weekly",
      startWeek: "A",
      startDate: "",
      endDate: ""
    }]
  }
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function uid() {
  return "p-" + Date.now().toString(36) +
    Math.random().toString(36).slice(2, 7);
}

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

let data = loadData();
let current = "passport";
let extractedDocumentText = "";

function normalizeData(saved) {
  const result = {
    meta: saved.meta || {},
    topics: Array.isArray(saved.topics) ? saved.topics : [],
    planning: saved.planning || {}
  };

  if (!["annual", "semester", "calendar"].includes(result.planning.mode)) {
    result.planning.mode = "annual";
  }

  if (!result.planning.calendar) {
    result.planning.calendar = clone(blank.planning.calendar);
  }

  const calendar = result.planning.calendar;

  calendar.startDate = calendar.startDate || "";
  calendar.lessonDays = Array.isArray(calendar.lessonDays)
    ? calendar.lessonDays
    : [1];

  calendar.holidays = calendar.holidays || "";
  calendar.lessonDuration = Number(calendar.lessonDuration) || 45;
  calendar.skipHolidays = calendar.skipHolidays !== false;

  if (!Array.isArray(result.planning.periods) ||
      !result.planning.periods.length) {
    result.planning.periods = clone(blank.planning.periods);
  }

  result.planning.periods = result.planning.periods.map((period, index) => ({
    id: period.id || uid(),
    name: period.name || `Період ${index + 1}`,
    weeks: period.weeks ?? "",
    weeklyHours: period.weeklyHours ?? "",
    pattern: ["weekly", "AB", "custom"].includes(period.pattern)
      ? period.pattern
      : "weekly",
    startWeek: period.startWeek === "B" ? "B" : "A",
    startDate: period.startDate || "",
    endDate: period.endDate || ""
  }));

  const firstPeriodId = result.planning.periods[0].id;

  result.topics = result.topics.map(topic => ({
    module: topic.module || "",
    title: topic.title || "",
    hours: topic.hours === "" || topic.hours === null ||
      topic.hours === undefined ? "" : Number(topic.hours),
    content: topic.content || "",
    activity: topic.activity || "",
    result: topic.result || "",
    equipment: topic.equipment || "",
    periodId: result.planning.periods.some(
      period => period.id === topic.periodId
    ) ? topic.periodId : firstPeriodId,
    date: topic.date || "",
    weekType: topic.weekType || ""
  }));

  return result;
}

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (saved && typeof saved === "object") {
      return normalizeData(saved);
    }
  } catch (error) {
    console.warn("Не вдалося прочитати чернетку:", error);
  }

  return normalizeData(blank);
}

function save(show = true) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    if ($("#saveState")) {
      $("#saveState").textContent = "Збережено локально";
    }

    if ($("#sectionStatus")) {
      $("#sectionStatus").textContent = "Зміни збережено";
    }

    updateProgress();
    updateTopicTotals();

    if (show) toast("Чернетку збережено на цьому пристрої");
  } catch (error) {
    toast("Не вдалося зберегти дані.");
  }
}

function markUnsaved() {
  if ($("#saveState")) {
    $("#saveState").textContent = "Є незбережені зміни";
  }

  if ($("#sectionStatus")) {
    $("#sectionStatus").textContent = "Є незбережені зміни";
  }
}

function toast(message) {
  const el = $("#toast");
  if (!el) return;

  el.textContent = message;
  el.classList.add("show");

  setTimeout(() => el.classList.remove("show"), 2800);
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function formatNumber(value) {
  return Number.isInteger(value)
    ? String(value)
    : String(Number(value.toFixed(2)));
}


/* =========================================================
   3. РОЗДІЛИ ПРОГРАМИ
   ========================================================= */

function renderPartHeading(section) {
  const part = PARTS[section.part];
  if (!part || !$("#sectionFields")) return;

  const previous = sections[sections.indexOf(section) - 1];

  if (!previous || previous.part !== section.part) {
    const heading = document.createElement("div");

    heading.style.cssText = `
      padding:14px 16px;
      margin:0 0 18px;
      border-left:4px solid #3478d4;
      background:#f1f6fc;
      border-radius:8px;
    `;

    heading.innerHTML = `
      <strong style="display:block;font-size:15px;color:#20304a">
        ${esc(part.title)}
      </strong>
      <span style="display:block;margin-top:5px;font-size:13px;color:#64748b">
        ${esc(part.description)}
      </span>
    `;

    $("#sectionFields").prepend(heading);
  }
}

function fieldHtml(field) {
  const [key, label, type, placeholder, required] = field;
  const value = data.meta[key] ?? "";

  let html = "";

  if (type === "textarea") {
    html = `
      <textarea id="f-${key}"
        placeholder="${esc(placeholder)}">${esc(value)}</textarea>
    `;
  } else if (type === "select") {
    html = `
      <select id="f-${key}">
        <option value="">Оберіть варіант</option>
        ${placeholder.map(option => `
          <option value="${esc(option)}"
            ${value === option ? "selected" : ""}>
            ${esc(option)}
          </option>
        `).join("")}
      </select>
    `;
  } else {
    html = `
      <input id="f-${key}" type="${type}"
        min="${type === "number" ? "0" : ""}"
        value="${esc(value)}"
        placeholder="${esc(placeholder)}">
    `;
  }

  return `
    <div class="field ${required ? "full" : ""}">
      <label for="f-${key}">
        ${esc(label)}
        ${required ? '<span style="color:#d45b5b">*</span>' : ""}
      </label>
      ${html}
    </div>
  `;
}

function renderSection(id) {
  current = id;

  const section = sections.find(item => item.id === id);
  if (!section) return;

  const number = sections.indexOf(section) + 1;

  if ($("#sectionKicker")) {
    $("#sectionKicker").textContent =
      "РОЗДІЛ " + String(number).padStart(2, "0");
  }

  if ($("#sectionTitle")) {
    $("#sectionTitle").textContent = section.title;
  }

  if ($("#sectionDescription")) {
    $("#sectionDescription").textContent = section.desc;
  }

  if ($("#sectionFields")) {
    $("#sectionFields").innerHTML = section.fields.map(fieldHtml).join("");
    renderPartHeading(section);
  }

  $$(".section-link").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.section === id
    );
  });

  section.fields.forEach(field => {
    const element = document.getElementById("f-" + field[0]);
    if (!element) return;

    element.addEventListener("input", () => {
      data.meta[field[0]] = element.value;
      markUnsaved();
      updateProgress();
    });

    element.addEventListener("change", () => {
      data.meta[field[0]] = element.value;
      save(false);
    });
  });

  if ($("#nextSection")) {
    $("#nextSection").textContent =
      number === sections.length
        ? "Перейти до перевірки →"
        : "Наступний розділ →";
  }
}

function updateProgress() {
  const count = sections.filter(section => {
    const required = section.fields.filter(field => field[4]);

    return required.length > 0 &&
      required.every(field =>
        String(data.meta[field[0]] || "").trim()
      );
  }).length;

  const percent = Math.round(count / sections.length * 100);

  if ($("#progressText")) {
    $("#progressText").textContent =
      `Заповнено ${count} із ${sections.length} розділів`;
  }

  if ($("#progressPercent")) {
    $("#progressPercent").textContent = percent + "%";
  }

  if ($("#progressBar")) {
    $("#progressBar").style.width = percent + "%";
  }

  if ($("#qualityPercent")) {
    $("#qualityPercent").textContent = percent + "%";
  }

  if ($("#qualityBar")) {
    $("#qualityBar").style.width = percent + "%";
  }
}


/* =========================================================
   4. ПЕРЕМИКАННЯ СТОРІНОК
   ========================================================= */

function switchView(view) {
  $$(".view").forEach(element => {
    element.classList.toggle(
      "active",
      element.id === "view-" + view
    );
  });

  $$(".nav-item[data-view]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.view === view
    );
  });

  const titles = {
    editor: "Конструктор",
    import: "Модельна програма / документ",
    plan: "Тематичне та календарне планування",
    quality: "Перевірка програми"
  };

  if ($("#topTitle")) {
    $("#topTitle").textContent = titles[view] || "PROG EDU";
  }

  if (view === "plan") {
    renderPlanningPanel();
    renderTopics();
  }

  if (view === "quality") {
    renderQuality();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* =========================================================
   5. ПЕРІОДИ ТА ГОДИНИ
   ========================================================= */

function getPeriod(id) {
  return data.planning.periods.find(period => period.id === id) ||
    data.planning.periods[0];
}

function getPeriodExpectedHours(period) {
  if (!period || period.pattern === "custom") return null;

  const weeks = Number(period.weeks);
  const weeklyHours = Number(period.weeklyHours);

  if (!Number.isFinite(weeks) || weeks <= 0 ||
      !Number.isFinite(weeklyHours) || weeklyHours <= 0) {
    return null;
  }

  let teachingWeeks = weeks;

  if (period.pattern === "AB") {
    teachingWeeks = period.startWeek === "B"
      ? Math.floor(weeks / 2)
      : Math.ceil(weeks / 2);
  }

  return teachingWeeks * weeklyHours;
}

function getPeriodPlannedHours(periodId) {
  return data.topics.reduce((sum, topic) => {
    if (topic.periodId !== periodId) return sum;

    const hours = Number(topic.hours);

    return sum + (Number.isFinite(hours) && hours > 0 ? hours : 0);
  }, 0);
}

function getTotalTopicHours() {
  return data.topics.reduce((sum, topic) => {
    const hours = Number(topic.hours);

    return sum + (Number.isFinite(hours) && hours > 0 ? hours : 0);
  }, 0);
}


/* =========================================================
   6. КАЛЕНДАРНІ НАЛАШТУВАННЯ
   ========================================================= */

const WEEKDAYS = [
  ["0", "Неділя"],
  ["1", "Понеділок"],
  ["2", "Вівторок"],
  ["3", "Середа"],
  ["4", "Четвер"],
  ["5", "П’ятниця"],
  ["6", "Субота"]
];

function parseHolidayDates() {
  return new Set(
    String(data.planning.calendar.holidays || "")
      .split(/[\n,; ]+/)
      .map(value => value.trim())
      .filter(value => /^\d{4}-\d{2}-\d{2}$/.test(value))
  );
}

function dateToISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function formatDateUA(value) {
  if (!value) return "—";

  const parts = value.split("-");
  if (parts.length !== 3) return value;

  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

function isLessonDay(date) {
  const day = String(date.getDay());
  return data.planning.calendar.lessonDays.includes(Number(day));
}

function isHoliday(date) {
  return parseHolidayDates().has(dateToISO(date));
}

function generateCalendarDates() {
  const calendar = data.planning.calendar;

  if (!calendar.startDate) {
    toast("Спочатку вкажіть дату початку навчання.");
    return;
  }

  if (!calendar.lessonDays.length) {
    toast("Оберіть хоча б один день проведення занять.");
    return;
  }

  const topics = data.topics.filter(topic =>
    String(topic.title || "").trim()
  );

  if (!topics.length) {
    toast("Спочатку додайте теми до тематичного плану.");
    return;
  }

  let date = new Date(calendar.startDate + "T12:00:00");

  if (Number.isNaN(date.getTime())) {
    toast("Некоректна дата початку.");
    return;
  }

  const holidays = parseHolidayDates();
  let assigned = 0;
  let attempts = 0;

  topics.forEach(topic => {
    let found = false;

    while (!found && attempts < 3000) {
      const iso = dateToISO(date);
      const weekday = calendar.lessonDays.includes(date.getDay());
      const holiday = holidays.has(iso);

      if (weekday && (!calendar.skipHolidays || !holiday)) {
        topic.date = iso;
        found = true;
        assigned++;
      }

      if (!found) date = addDays(date, 1);
      else date = addDays(date, 1);

      attempts++;
    }
  });

  save(false);
  renderTopics();

  toast(`Призначено календарні дати для ${assigned} тем.`);
}


/* =========================================================
   7. ПАНЕЛЬ ПЛАНУВАННЯ
   ========================================================= */

function renderPlanningPanel() {
  const table = $("#topicsBody")?.closest("table");
  if (!table) return;

  let panel = $("#planningPanel");

  if (!panel) {
    panel = document.createElement("div");
    panel.id = "planningPanel";

    panel.style.cssText = `
      margin:0 0 22px;
      padding:20px;
      border:1px solid #dce4ef;
      border-radius:14px;
      background:#f7f9fc;
      color:#20304a;
    `;

    table.parentNode.insertBefore(panel, table);
  }

  const periods = data.planning.periods;
  const calendar = data.planning.calendar;

  panel.innerHTML = `
    <h3 style="margin:0 0 6px">
      Параметри тематичного та календарного планування
    </h3>

    <p style="margin:0 0 18px;color:#64748b;font-size:13px">
      Спочатку визначте навчальні періоди та години.
      Для календарного планування задайте дату початку,
      дні занять і дати, коли уроків не буде.
    </p>

    <div style="margin-bottom:16px">
      <label style="display:block;font-weight:700;margin-bottom:6px">
        Тип планування
      </label>

      <select id="planningMode" style="max-width:420px;width:100%">
        <option value="annual"
          ${data.planning.mode === "annual" ? "selected" : ""}>
          Річне
        </option>

        <option value="semester"
          ${data.planning.mode === "semester" ? "selected" : ""}>
          Семестрове
        </option>

        <option value="calendar"
          ${data.planning.mode === "calendar" ? "selected" : ""}>
          Календарне
        </option>
      </select>
    </div>

    <h4 style="margin:16px 0 10px">Навчальні періоди</h4>

    <div id="periodsList" style="display:grid;gap:12px">
      ${periods.map((period, index) => `
        <div style="background:#fff;border:1px solid #dce4ef;
          border-radius:11px;padding:14px">

          <div style="display:flex;justify-content:space-between;
            align-items:center;gap:8px;flex-wrap:wrap">

            <strong>Період ${index + 1}</strong>

            <button type="button" class="btn btn-light"
              data-remove-period="${esc(period.id)}"
              ${periods.length === 1 ? "disabled" : ""}>
              Видалити
            </button>
          </div>

          <div style="display:grid;
            grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
            gap:10px;margin-top:12px">

            <div>
              <label>Назва періоду</label>
              <input data-period-field="name"
                data-period-id="${esc(period.id)}"
                value="${esc(period.name)}">
            </div>

            <div>
              <label>Навчальних тижнів</label>
              <input type="number" min="0" step="1"
                data-period-field="weeks"
                data-period-id="${esc(period.id)}"
                value="${esc(period.weeks)}">
            </div>

            <div>
              <label>Годин на тиждень</label>
              <input type="number" min="0" step="0.5"
                data-period-field="weeklyHours"
                data-period-id="${esc(period.id)}"
                value="${esc(period.weeklyHours)}">
            </div>

            <div>
              <label>Періодичність</label>
              <select data-period-field="pattern"
                data-period-id="${esc(period.id)}">

                <option value="weekly"
                  ${period.pattern === "weekly" ? "selected" : ""}>
                  Щотижня
                </option>

                <option value="AB"
                  ${period.pattern === "AB" ? "selected" : ""}>
                  Через тиждень (А/Б)
                </option>

                <option value="custom"
                  ${period.pattern === "custom" ? "selected" : ""}>
                  Індивідуальний графік
                </option>
              </select>
            </div>

            ${period.pattern === "AB" ? `
              <div>
                <label>Початковий тиждень</label>
                <select data-period-field="startWeek"
                  data-period-id="${esc(period.id)}">
                  <option value="A"
                    ${period.startWeek === "A" ? "selected" : ""}>
                    А
                  </option>
                  <option value="B"
                    ${period.startWeek === "B" ? "selected" : ""}>
                    Б
                  </option>
                </select>
              </div>
            ` : ""}
          </div>

          <div style="margin-top:10px;font-size:13px;color:#64748b">
            Розрахункові години:
            <strong>
              ${getPeriodExpectedHours(period) === null
                ? "не визначено"
                : formatNumber(getPeriodExpectedHours(period)) + " год."}
            </strong>
          </div>
        </div>
      `).join("")}
    </div>

    <button type="button" class="btn btn-primary"
      id="addPeriod" style="margin-top:12px">
      + Додати період
    </button>

    <div style="margin-top:24px;padding-top:18px;
      border-top:1px solid #dce4ef">

      <h4 style="margin:0 0 8px">Календарні параметри</h4>

      <div style="display:grid;
        grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
        gap:12px">

        <div>
          <label>Дата початку занять</label>
          <input type="date" id="calendarStart"
            value="${esc(calendar.startDate)}">
        </div>

        <div>
          <label>Тривалість уроку, хвилин</label>
          <input type="number" min="1" max="240"
            id="lessonDuration"
            value="${esc(calendar.lessonDuration)}">
        </div>
      </div>

      <div style="margin-top:14px">
        <label style="display:block;margin-bottom:8px">
          Дні проведення занять
        </label>

        <div style="display:flex;flex-wrap:wrap;gap:12px">
          ${WEEKDAYS.map(([value, label]) => `
            <label style="display:flex;gap:5px;align-items:center">
              <input type="checkbox" class="lesson-day"
                value="${value}"
                ${calendar.lessonDays.includes(Number(value)) ? "checked" : ""}>
              ${label}
            </label>
          `).join("")}
        </div>
      </div>

      <div style="margin-top:14px">
        <label>Канікули, святкові дні та інші дати без занять</label>

        <textarea id="calendarHolidays" rows="4"
          placeholder="Одна дата в рядку, формат РРРР-ММ-ДД">${esc(calendar.holidays)}</textarea>

        <p style="font-size:12px;color:#64748b;margin:5px 0 0">
          Наприклад: 2027-03-20. Дати вводяться вручну.
          Автоматичного визначення канікул і свят немає.
        </p>
      </div>

      <label style="display:flex;gap:8px;align-items:center;margin-top:12px">
        <input type="checkbox" id="skipHolidays"
          ${calendar.skipHolidays ? "checked" : ""}>
        Пропускати зазначені дати під час розрахунку
      </label>

      <button type="button" class="btn btn-primary"
        id="generateCalendar" style="margin-top:14px">
        Розрахувати дати для тем
      </button>

      <p style="font-size:12px;color:#64748b;margin:10px 0 0">
        Розрахунок є допоміжним. Перевірте отримані дати відповідно
        до фактичного розкладу, наказів про канікули та перенесень.
      </p>
    </div>

    <div id="planningSummary" style="margin-top:18px"></div>
  `;

  $("#planningMode").addEventListener("change", event => {
    data.planning.mode = event.target.value;
    save(false);
    renderPlanningPanel();
    renderTopics();
  });

  panel.querySelectorAll("[data-period-field]").forEach(input => {
    const update = () => {
      const period = getPeriod(input.dataset.periodId);
      if (!period) return;

      period[input.dataset.periodField] = input.value;

      markUnsaved();
      save(false);

      if (input.dataset.periodField === "pattern" ||
          input.dataset.periodField === "startWeek") {
        renderPlanningPanel();
        renderTopics();
      } else {
        updatePlanningSummary();
      }
    };

    input.addEventListener("input", update);
    input.addEventListener("change", update);
  });

  panel.querySelectorAll("[data-remove-period]").forEach(button => {
    button.addEventListener("click", () => {
      if (data.planning.periods.length <= 1) return;

      const id = button.dataset.removePeriod;

      if (!confirm("Видалити період? Теми буде перенесено до першого періоду.")) {
        return;
      }

      const firstId = data.planning.periods.find(
        period => period.id !== id
      ).id;

      data.topics.forEach(topic => {
        if (topic.periodId === id) topic.periodId = firstId;
      });

      data.planning.periods = data.planning.periods.filter(
        period => period.id !== id
      );

      save(false);
      renderPlanningPanel();
      renderTopics();
    });
  });

  $("#addPeriod").addEventListener("click", () => {
    const number = data.planning.periods.length + 1;

    data.planning.periods.push({
      id: uid(),
      name: data.planning.mode === "semester"
        ? `${number}-й семестр`
        : `Період ${number}`,
      weeks: "",
      weeklyHours: "",
      pattern: "weekly",
      startWeek: "A",
      startDate: "",
      endDate: ""
    });

    save(false);
    renderPlanningPanel();
    renderTopics();
  });

  $("#calendarStart").addEventListener("change", event => {
    calendar.startDate = event.target.value;
    save(false);
  });

  $("#lessonDuration").addEventListener("change", event => {
    calendar.lessonDuration = Math.max(
      1,
      Math.min(240, Number(event.target.value) || 45)
    );

    save(false);
  });

  $("#calendarHolidays").addEventListener("change", event => {
    calendar.holidays = event.target.value;
    save(false);
  });

  $("#skipHolidays").addEventListener("change", event => {
    calendar.skipHolidays = event.target.checked;
    save(false);
  });

  $$(".lesson-day").forEach(input => {
    input.addEventListener("change", () => {
      calendar.lessonDays = $$(".lesson-day:checked")
        .map(item => Number(item.value));

      save(false);
    });
  });

  $("#generateCalendar").addEventListener("click", generateCalendarDates);

  updatePlanningSummary();
}


/* =========================================================
   8. КОНТРОЛЬ ГОДИН
   ========================================================= */

function updatePlanningSummary() {
  const target = $("#planningSummary");
  if (!target) return;

  const periods = data.planning.periods;
  const expectedValues = periods.map(getPeriodExpectedHours);

  const allExpectedKnown = expectedValues.every(
    value => value !== null
  );

  const expectedTotal = allExpectedKnown
    ? expectedValues.reduce((sum, value) => sum + value, 0)
    : null;

  const plannedTotal = getTotalTopicHours();

  const passportHours = String(data.meta.hours ?? "").trim() !== ""
    ? Number(data.meta.hours)
    : null;

  const hasPassportHours = passportHours !== null &&
    Number.isFinite(passportHours) &&
    passportHours >= 0;

  const periodRows = periods.map(period => {
    const expected = getPeriodExpectedHours(period);
    const planned = getPeriodPlannedHours(period.id);

    let message = "Розрахунок не визначено";

    if (expected !== null) {
      const difference = planned - expected;

      message = difference === 0
        ? "Години збігаються"
        : difference > 0
          ? `На ${formatNumber(difference)} год більше`
          : `Не розподілено ${formatNumber(Math.abs(difference))} год`;
    }

    return `
      <div style="display:flex;justify-content:space-between;
        gap:10px;flex-wrap:wrap;padding:9px 0;
        border-bottom:1px solid #e2e8f0;font-size:13px">

        <strong>${esc(period.name)}</strong>
        <span>У темах: ${formatNumber(planned)} год.</span>
        <span style="color:#64748b">${esc(message)}</span>
      </div>
    `;
  }).join("");

  target.innerHTML = `
    <h4 style="margin:0 0 10px">Контроль навчального часу</h4>

    <div style="display:grid;
      grid-template-columns:repeat(auto-fit,minmax(135px,1fr));
      gap:10px">

      <div style="padding:13px;background:#fff;
        border:1px solid #dce4ef;border-radius:9px">
        <div style="font-size:12px;color:#64748b">
          Розрахункові години
        </div>
        <strong style="font-size:22px">
          ${expectedTotal === null ? "—" : formatNumber(expectedTotal)}
        </strong>
      </div>

      <div style="padding:13px;background:#fff;
        border:1px solid #dce4ef;border-radius:9px">
        <div style="font-size:12px;color:#64748b">
          У тематичному плані
        </div>
        <strong style="font-size:22px">
          ${formatNumber(plannedTotal)}
        </strong>
      </div>

      <div style="padding:13px;background:#fff;
        border:1px solid #dce4ef;border-radius:9px">
        <div style="font-size:12px;color:#64748b">
          У паспорті
        </div>
        <strong style="font-size:22px">
          ${hasPassportHours ? formatNumber(passportHours) : "—"}
        </strong>
      </div>
    </div>

    <div style="margin-top:12px;padding:12px;background:#fff;
      border:1px solid #dce4ef;border-radius:9px">

      <strong>Перевірка загальної кількості годин</strong>

      <p style="font-size:13px;margin:8px 0 0">
        ${allExpectedKnown
          ? plannedTotal === expectedTotal
            ? "✓ Тематичний план відповідає розрахунковому обсягу."
            : `Різниця з розрахунковим обсягом: ${formatNumber(plannedTotal - expectedTotal)} год.`
          : "Заповніть кількість тижнів і годин для всіх періодів."}
      </p>

      ${hasPassportHours ? `
        <p style="font-size:13px;margin:7px 0 0">
          ${plannedTotal === passportHours
            ? "✓ Години тематичного плану збігаються з паспортом."
            : `Різниця з паспортом: ${formatNumber(plannedTotal - passportHours)} год.`}
        </p>
      ` : ""}
    </div>

    <div style="margin-top:12px;padding:12px;background:#fff;
      border:1px solid #dce4ef;border-radius:9px">

      <strong>За навчальними періодами</strong>
      ${periodRows}
    </div>
  `;
}


/* =========================================================
   9. ТЕМАТИЧНИЙ ПЛАН
   ========================================================= */

function prepareTopicsTable() {
  const table = $("#topicsBody")?.closest("table");
  if (!table) return;

  const header = table.querySelector("thead tr");
  if (!header) return;

  header.innerHTML = `
    <th>№</th>
    <th>Тема / розділ / модуль</th>
    <th>Кількість годин</th>
    <th>Очікувані результати навчання</th>
    <th>Пропонований зміст</th>
    <th>Види навчальної діяльності</th>
    <th>Засоби навчання / обладнання</th>
    <th>Дії</th>
  `;
}

function renderTopics() {
  const body = $("#topicsBody");
  if (!body) return;

  prepareTopicsTable();

  const periods = data.planning.periods;
  const firstPeriodId = periods[0].id;

  body.innerHTML = data.topics.map((topic, index) => {
    const periodId = periods.some(
      period => period.id === topic.periodId
    ) ? topic.periodId : firstPeriodId;

    topic.periodId = periodId;

    return `
      <tr>
        <td>${index + 1}</td>

        <td style="min-width:200px">
          <input data-i="${index}" data-k="title"
            value="${esc(topic.title)}"
            placeholder="Назва теми">

          <input data-i="${index}" data-k="module"
            value="${esc(topic.module)}"
            placeholder="Змістова лінія / модуль"
            style="margin-top:6px">

          <select data-i="${index}" data-k="periodId"
            style="margin-top:7px;width:100%">
            ${periods.map(period => `
              <option value="${esc(period.id)}"
                ${period.id === periodId ? "selected" : ""}>
                ${esc(period.name)}
              </option>
            `).join("")}
          </select>

          <label style="display:block;font-size:11px;
            color:#64748b;margin-top:8px">
            Дата заняття
          </label>

          <input type="date" data-i="${index}" data-k="date"
            value="${esc(topic.date)}"
            style="margin-top:3px;width:100%">
        </td>

        <td style="min-width:90px">
          <input data-i="${index}" data-k="hours"
            type="number" min="0" step="0.5"
            value="${topic.hours === "" ? "" : esc(topic.hours)}"
            placeholder="—" style="width:80px">
        </td>

        <td style="min-width:210px">
          <textarea data-i="${index}" data-k="result"
            placeholder="Очікувані результати">${esc(topic.result)}</textarea>
        </td>

        <td style="min-width:210px">
          <textarea data-i="${index}" data-k="content"
            placeholder="Пропонований зміст">${esc(topic.content)}</textarea>
        </td>

        <td style="min-width:210px">
          <textarea data-i="${index}" data-k="activity"
            placeholder="Види навчальної діяльності">${esc(topic.activity)}</textarea>
        </td>

        <td style="min-width:210px">
          <textarea data-i="${index}" data-k="equipment"
            placeholder="Засоби навчання / обладнання">${esc(topic.equipment)}</textarea>
        </td>

        <td>
          <button class="delete-topic" data-del="${index}"
            title="Видалити">✕</button>
        </td>
      </tr>
    `;
  }).join("");

  if ($("#emptyTopics")) {
    $("#emptyTopics").hidden = data.topics.length > 0;
  }

  body.querySelectorAll("input, textarea, select").forEach(element => {
    const update = () => {
      const index = Number(element.dataset.i);
      const key = element.dataset.k;

      if (!data.topics[index]) return;

      if (key === "hours") {
        const value = element.value;

        data.topics[index][key] = value === ""
          ? ""
          : Math.max(0, Number(value) || 0);

        if (value !== "" && Number(value) < 0) {
          element.value = 0;
        }
      } else {
        data.topics[index][key] = element.value;
      }

      markUnsaved();
      save(false);

      if (key === "periodId") {
        renderTopics();
      }
    };

    element.addEventListener("input", update);
    element.addEventListener("change", update);
  });

  body.querySelectorAll("[data-del]").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.del);

      if (!confirm("Видалити цю тему?")) return;

      data.topics.splice(index, 1);
      renderTopics();
      save(false);
    });
  });

  updateTopicTotals();
}

function updateTopicTotals() {
  const hours = getTotalTopicHours();

  if ($("#plannedHours")) {
    $("#plannedHours").textContent = formatNumber(hours);
  }

  if ($("#topicCount")) {
    $("#topicCount").textContent = data.topics.length;
  }

  if ($("#totalHours")) {
    $("#totalHours").textContent = data.meta.hours || "—";
  }

  updatePlanningSummary();
}


/* =========================================================
   10. ПЕРЕВІРКА ПРОГРАМИ
   ========================================================= */

function renderQuality() {
  const rows = sections.map(section => {
    const required = section.fields.filter(field => field[4]);

    const missing = required.filter(field =>
      !String(data.meta[field[0]] || "").trim()
    );

    return `
      <div class="quality-row">
        <span>${esc(section.title)}</span>

        <span class="${missing.length ? "" : "ok"}">
          ${missing.length
            ? `Не заповнено: ${missing.length}`
            : "✓ Обов'язкові поля заповнено"}
        </span>
      </div>

      ${missing.length ? `
        <div style="font-size:12px;color:#a45b45;
          padding:0 0 10px 12px">
          ${missing.map(field => esc(field[1])).join("; ")}
        </div>
      ` : ""}
    `;
  }).join("");

  const complete = sections.filter(section => {
    const required = section.fields.filter(field => field[4]);

    return required.every(field =>
      String(data.meta[field[0]] || "").trim()
    );
  }).length;

  const percent = Math.round(complete / sections.length * 100);

  if ($("#qualityList")) {
    $("#qualityList").innerHTML = rows;
  }

  if ($("#qualityPercent")) {
    $("#qualityPercent").textContent = percent + "%";
  }

  if ($("#qualityBar")) {
    $("#qualityBar").style.width = percent + "%";
  }

  const topicsProblems = data.topics.filter(topic =>
    !topic.title.trim() ||
    topic.hours === "" ||
    !Number.isFinite(Number(topic.hours))
  );

  let report = $("#qualityExtra");

  if (!report) {
    report = document.createElement("div");
    report.id = "qualityExtra";

    if ($("#qualityList")) {
      $("#qualityList").after(report);
    }
  }

  report.innerHTML = `
    <div style="margin-top:18px;padding:15px;
      border:1px solid #dce4ef;border-radius:10px">

      <h4 style="margin:0 0 10px">
        Перевірка тематичного плану
      </h4>

      <p style="font-size:13px">
        Кількість тем: <strong>${data.topics.length}</strong>
      </p>

      <p style="font-size:13px">
        Загальна кількість годин:
        <strong>${formatNumber(getTotalTopicHours())}</strong>
      </p>

      <p style="font-size:13px">
        Теми без назви або коректної кількості годин:
        <strong>${topicsProblems.length}</strong>
      </p>

      <p style="font-size:12px;color:#64748b">
        Це технічна перевірка заповнення. Вона не підтверджує
        нормативну відповідність змісту програми.
      </p>
    </div>
  `;
}


/* =========================================================
   11. ДОПОМІЖНИЙ ІМПОРТ ДОКУМЕНТІВ
   ========================================================= */

const fileInput = $("#fileInput");

if (fileInput) {
  fileInput.addEventListener("change", event => {
    const file = event.target.files[0];

    if (file) handleFile(file);

    event.target.value = "";
  });
}

const dropZone = $("#dropZone");

if (dropZone) {
  dropZone.addEventListener("dragover", event => {
    event.preventDefault();
    dropZone.classList.add("dragover");
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("dragover");
  });

  dropZone.addEventListener("drop", event => {
    event.preventDefault();
    dropZone.classList.remove("dragover");

    const file = event.dataTransfer.files[0];

    if (file) handleFile(file);
  });
}

async function handleFile(file) {
  const extension = file.name.split(".").pop().toLowerCase();

  try {
    let extracted = "";

    if (["txt", "md"].includes(extension)) {
      extracted = await file.text();

    } else if (extension === "docx") {
      if (!window.mammoth) {
        throw new Error("Бібліотека DOCX не завантажилася.");
      }

      const result = await mammoth.extractRawText({
        arrayBuffer: await file.arrayBuffer()
      });

      extracted = result.value;

    } else if (extension === "pdf") {
      if (!window.pdfjsLib) {
        throw new Error("Бібліотека PDF не завантажилася.");
      }

      pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

      const pdf = await pdfjsLib.getDocument({
        data: await file.arrayBuffer()
      }).promise;

      const pages = [];

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();

        const lines = content.items
          .map(item => item.str)
          .filter(Boolean);

        pages.push(
          `\n\n--- СТОРІНКА ${pageNumber} ---\n` +
          lines.join(" ")
        );
      }

      extracted = pages.join("\n");

    } else {
      throw new Error("Підтримуються PDF, DOCX, TXT і MD.");
    }

    if (!extracted.trim()) {
      throw new Error("У документі не знайдено тексту.");
    }

    extractedDocumentText = extracted;

    if ($("#extractedCard")) {
      $("#extractedCard").hidden = false;
    }

    if ($("#importFileName")) {
      $("#importFileName").textContent = file.name;
    }

    if ($("#importMeta")) {
      $("#importMeta").textContent =
        `${(file.size / 1024).toFixed(1)} КБ · ${extension.toUpperCase()} · ${extracted.length.toLocaleString("uk-UA")} символів`;
    }

    if ($("#extractedText")) {
      $("#extractedText").value = extracted;
    }

    createImportTools();

    toast("Документ завантажено для перегляду.");

  } catch (error) {
    console.error(error);
    toast(error.message || "Помилка імпорту.");
  }
}

function createImportTools() {
  let panel = $("#importTools");

  if (panel) panel.remove();

  panel = document.createElement("div");
  panel.id = "importTools";

  panel.style.cssText = `
    margin-top:20px;
    padding:18px;
    border:1px solid #dce4ef;
    border-radius:12px;
    background:#f7f9fc;
  `;

  panel.innerHTML = `
    <h3 style="margin:0 0 8px">
      Робота з модельною програмою
    </h3>

    <p style="font-size:13px;color:#64748b">
      Документ відкрито для ознайомлення. Використовуйте його
      як джерело для створення власної програми. Перевірте
      результати навчання, змістові лінії, теми та розподіл годин.
      Перенесення відомостей до розділів конструктора виконується
      вчителем самостійно.
    </p>

    <button type="button" class="btn btn-primary" id="copySourceText">
      Скопіювати текст документа
    </button>
  `;

  $("#extractedCard").appendChild(panel);

  $("#copySourceText").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(
        $("#extractedText")?.value || extractedDocumentText
      );

      toast("Текст скопійовано.");
    } catch (error) {
      toast("Не вдалося скопіювати. Виділіть текст вручну.");
    }
  });
}


/* =========================================================
   12. РЕЗЕРВНЕ КОПІЮВАННЯ
   ========================================================= */

function addBackupButtons() {
  const actions = $(".top-actions");
  if (!actions) return;

  if (!$("#backupBtn")) {
    const backup = document.createElement("button");

    backup.id = "backupBtn";
    backup.className = "btn btn-light";
    backup.textContent = "Резервна копія";

    actions.insertBefore(backup, $("#exportBtn"));

    backup.addEventListener("click", exportBackup);
  }

  if (!$("#restoreBtn")) {
    const restore = document.createElement("button");

    restore.id = "restoreBtn";
    restore.className = "btn btn-light";
    restore.textContent = "Відновити";

    actions.insertBefore(restore, $("#exportBtn"));

    const input = document.createElement("input");

    input.type = "file";
    input.accept = ".json,application/json";
    input.id = "restoreInput";
    input.hidden = true;

    document.body.appendChild(input);

    restore.addEventListener("click", () => input.click());
    input.addEventListener("change", restoreBackup);
  }
}

function exportBackup() {
  save(false);

  const backup = {
    application: "PROG EDU",
    version: "0.8",
    created: new Date().toISOString(),
    data
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    { type: "application/json;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  const title = (data.meta.title || "navchalna-programa")
    .replace(/[^\p{L}\p{N}-]+/gu, "-")
    .replace(/^-|-$/g, "");

  link.href = url;
  link.download = `PROG-EDU-${title || "backup"}.json`;
  link.click();

  setTimeout(() => URL.revokeObjectURL(url), 1000);

  toast("Резервну копію завантажено.");
}

async function restoreBackup(event) {
  const file = event.target.files[0];
  if (!file) return;

  try {
    const backup = JSON.parse(await file.text());
    const restored = backup.data || backup;

    if (!restored || typeof restored !== "object" ||
        !restored.meta || !Array.isArray(restored.topics)) {
      throw new Error("Файл не є резервною копією PROG EDU.");
    }

    if (!confirm(
      "Відновити програму з файлу? Поточні дані буде замінено."
    )) {
      return;
    }

    data = normalizeData(restored);

    save(false);
    renderSection("passport");
    renderPlanningPanel();
    renderTopics();
    updateProgress();
    switchView("editor");

    toast("Програму відновлено.");

  } catch (error) {
    toast(error.message || "Помилка відновлення.");
  }

  event.target.value = "";
}


/* =========================================================
   13. ЕКСПОРТ У WORD
   ========================================================= */

if ($("#exportBtn")) {
  $("#exportBtn").addEventListener("click", exportDoc);
}

async function exportDoc() {
  save(false);

  if (!window.docx) {
    toast("Бібліотека Word недоступна. Використайте друк у PDF.");
    window.print();
    return;
  }

  try {
    const {
      Document,
      Packer,
      Paragraph,
      TextRun,
      HeadingLevel,
      Table,
      TableRow,
      TableCell,
      WidthType,
      AlignmentType
    } = docx;

    const children = [];
    const meta = data.meta;

    children.push(
      new Paragraph({
        text: meta.title || "Навчальна програма",
        heading: HeadingLevel.TITLE
      })
    );

    children.push(
      new Paragraph({
        text: "НАВЧАЛЬНА ПРОГРАМА",
        heading: HeadingLevel.HEADING_1
      })
    );

    let previousPart = "";

    sections.forEach(section => {
      if (previousPart !== section.part) {
        previousPart = section.part;

        children.push(
          new Paragraph({
            text: PARTS[section.part].title,
            heading: HeadingLevel.HEADING_1
          })
        );

        children.push(
          new Paragraph({
            text: PARTS[section.part].description
          })
        );
      }

      children.push(
        new Paragraph({
          text: section.title,
          heading: HeadingLevel.HEADING_2
        })
      );

      section.fields.forEach(field => {
        const value = meta[field[0]];

        if (value === undefined || value === null || value === "") {
          return;
        }

        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: field[1] + ": ",
                bold: true
              }),
              new TextRun(String(value))
            ]
          })
        );
      });
    });

    children.push(
      new Paragraph({
        text: "ТЕМАТИЧНЕ ТА КАЛЕНДАРНЕ ПЛАНУВАННЯ",
        heading: HeadingLevel.HEADING_1
      })
    );

    children.push(
      new Paragraph({
        text: `Загальний обсяг: ${meta.hours || "не вказано"} год.`
      })
    );

    children.push(
      new Paragraph({
        text: `У тематичному плані: ${formatNumber(getTotalTopicHours())} год.`
      })
    );

    const cell = (text, bold = false) => new TableCell({
      width: { size: 16, type: WidthType.PERCENTAGE },
      children: [
        new Paragraph({
          children: [
            new TextRun({
              text: String(text || ""),
              bold
            })
          ]
        })
      ]
    });

    const rows = [
      new TableRow({
        children: [
          cell("Тема / розділ / модуль", true),
          cell("Години", true),
          cell("Очікувані результати навчання", true),
          cell("Пропонований зміст", true),
          cell("Види навчальної діяльності", true),
          cell("Засоби навчання / обладнання", true)
        ]
      })
    ];

    data.topics.forEach(topic => {
      const period = getPeriod(topic.periodId);

      const title = [
        topic.module ? topic.module + "\n" : "",
        topic.title,
        topic.date ? "\nДата: " + formatDateUA(topic.date) : "",
        period?.name ? "\n" + period.name : ""
      ].join("");

      rows.push(
        new TableRow({
          children: [
            cell(title),
            cell(topic.hours === "" ? "" : topic.hours),
            cell(topic.result),
            cell(topic.content),
            cell(topic.activity),
            cell(topic.equipment)
          ]
        })
      );
    });

    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        columnWidths: [2500, 900, 2600, 2500, 2500, 2500],
        rows
      })
    );

    const document = new Document({
      sections: [{
        properties: {},
        children
      }]
    });

    const blob = await Packer.toBlob(document);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;

    const filename = (meta.title || "navchalna-programa")
      .replace(/[^\p{L}\p{N}-]+/gu, "-");

    link.download = `${filename}.docx`;
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    toast("Документ Word сформовано.");

  } catch (error) {
    console.error(error);
    toast("Помилка експорту Word. Спробуйте друк у PDF.");
    window.print();
  }
}


/* =========================================================
   14. КНОПКИ ТА НАВІГАЦІЯ
   ========================================================= */

$$(".nav-item[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    switchView(button.dataset.view);
  });
});

$$(".section-link").forEach(button => {
  button.addEventListener("click", () => {
    renderSection(button.dataset.section);
  });
});

if ($("#saveBtn")) {
  $("#saveBtn").addEventListener("click", () => save());
}

if ($("#newProgram")) {
  $("#newProgram").addEventListener("click", () => {
    if (!confirm(
      "Створити нову програму? Поточну чернетку буде замінено."
    )) {
      return;
    }

    data = normalizeData(blank);

    save(false);
    renderSection("passport");
    renderPlanningPanel();
    renderTopics();

    toast("Створено нову програму.");
  });
}

if ($("#nextSection")) {
  $("#nextSection").addEventListener("click", () => {
    const index = sections.findIndex(
      section => section.id === current
    );

    if (index < sections.length - 1) {
      renderSection(sections[index + 1].id);
    } else {
      switchView("quality");
    }
  });
}

if ($("#addTopic")) {
  $("#addTopic").addEventListener("click", () => {
    data.topics.push({
      module: "",
      title: "",
      hours: "",
      content: "",
      activity: "",
      result: "",
      equipment: "",
      periodId: data.planning.periods[0].id,
      date: "",
      weekType: ""
    });

    renderTopics();
    save(false);
  });
}


/* =========================================================
   15. ЗАПУСК
   ========================================================= */

addBackupButtons();
renderSection("passport");
updateProgress();
renderTopics();

console.log("PROG EDU 0.8 запущено.");
