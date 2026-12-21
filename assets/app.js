
"use strict";
/* =========================================================
   PROG EDU 0.7
   Універсальний конструктор навчальних програм

   Структура:
   I. Вступна частина
   II. Основна частина
   III. Прикінцева частина

   Збережено:
   - локальне збереження;
   - імпорт PDF / DOCX / TXT / MD;
   - аналіз документа;
   - тематичне планування;
   - контроль годин;
   - резервне копіювання JSON;
   - відновлення програми;
   - експорт DOCX.

   Оновлено:
   - точніше визначення тематичних модулів;
   - фільтрація компетентностей і наскрізних умінь;
   - розпізнавання годин біля назв тем;
   - обережніше визначення блоків документа;
   - групове підтвердження заміни заповнених полів.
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
        "Практикум",
        "Інше"
      ], 0],
      ["grades", "Класи", "text", "Наприклад: 10–12 класи", 0],
      ["hours", "Загальний обсяг, годин", "number", "Наприклад: 35", 0],
      ["weekly", "Годин на тиждень", "text", "Наприклад: 1 або 2 години", 0],
      ["duration", "Тривалість", "select", [
        "Семестр",
        "Навчальний рік",
        "Два роки",
        "Три роки",
        "Інше"
      ], 0],
      ["field", "Освітня галузь / галузі", "text", "Укажіть освітню галузь", 0],
      ["authors", "Автори програми", "text", "ПІБ, посада, заклад освіти", 0],
      ["version", "Версія та дата", "text", "Версія і дата", 0],
      ["presentation", "Коротка презентація для учня", "textarea", "Про що курс і чого навчиться учень?", 1]
    ]
  },

  {
    id: "need",
    part: "intro",
    title: "Актуальність та обґрунтування курсу",
    desc: "Освітня потреба, актуальність і підстави для створення програми.",
    fields: [
      ["need", "Яку освітню потребу або інтерес учнів задовольняє курс?", "textarea", "Опишіть освітню потребу.", 1],
      ["relevance", "Обґрунтування актуальності курсу", "textarea", "Чому цей курс важливий саме зараз?", 1],
      ["evidence", "Чим підтверджується освітній запит?", "textarea", "Опитування, аналіз потреб, запити учнів, громади тощо.", 0],
      ["audience", "Цільова група учнів", "textarea", "Вік, класи, інтереси та особливості учнів.", 1],
      ["prerequisites", "Необхідна попередня підготовка", "textarea", "Які знання та вміння бажано мати учням?", 0]
    ]
  },

  {
    id: "trajectory",
    part: "intro",
    title: "Місце курсу в освітній траєкторії",
    desc: "Рівень навчання, профіль, вибір компонента та зв’язки з іншими курсами.",
    fields: [
      ["trajectory", "Місце курсу в освітній траєкторії учнів", "textarea", "Поясніть, як курс доповнює освітню траєкторію.", 1],
      ["learningLevel", "Рівень опанування", "select", [
        "Основний рівень",
        "Поглиблений рівень",
        "Основний і поглиблений рівні",
        "Інше"
      ], 0],
      ["profileType", "Зв’язок із профілем навчання", "select", [
        "Профільний курс",
        "Вибірковий курс за профілем",
        "Вибірковий курс поза профілем",
        "Міжпрофільний курс",
        "Універсальний курс"
      ], 0],
      ["profileAdaptation", "Адаптація до профілю навчання", "textarea", "Як зміст курсу враховує обраний учнями профіль?", 1],
      ["courseConnections", "Узгодження з іншими навчальними компонентами", "textarea", "З якими предметами та курсами пов’язаний цей курс?", 0]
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
      ["principles", "Принципи та підходи", "textarea", "Компетентнісний, діяльнісний, особистісно орієнтований та інші підходи.", 0]
    ]
  },

  {
    id: "practice",
    part: "intro",
    title: "Практична спрямованість курсу",
    desc: "Компетентнісні завдання, навчальні проєкти та практичне застосування знань.",
    fields: [
      ["competencyTask", "Компетентнісне завдання", "textarea", "Опишіть щонайменше одне завдання, у якому учні застосовують знання для розв’язання практичної ситуації.", 1],
      ["learningProject", "Навчальний проєкт", "textarea", "Опишіть навчальний проєкт, його мету, етапи та очікуваний результат.", 1],
      ["practicalApplication", "Практичне застосування знань", "textarea", "Як учні застосовуватимуть набуті знання в реальних ситуаціях?", 0]
    ]
  },

  {
    id: "results",
    part: "main",
    title: "Очікувані результати навчання",
    desc: "Знання, уміння, ставлення та компетентності, яких мають досягти учні.",
    fields: [
      ["results", "Очікувані результати навчання", "textarea", "Що знатиме, розумітиме та зможе робити учень?", 1],
      ["competencies", "Ключові компетентності та наскрізні вміння", "textarea", "Опишіть компетентності та наскрізні вміння.", 0],
      ["products", "Учнівські продукти / докази навчання", "textarea", "Проєкти, дослідження, цифрові продукти, презентації тощо.", 0]
    ]
  },

  {
    id: "content",
    part: "main",
    title: "Зміст навчальної програми",
    desc: "Змістові лінії, модулі, теми та послідовність навчання.",
    fields: [
      ["structure", "Структура / модулі програми", "textarea", "Опишіть структуру програми та послідовність модулів.", 1],
      ["content", "Загальний зміст навчального матеріалу", "textarea", "Основні змістові лінії та теми.", 1],
      ["hoursBalance", "Розподіл навчального часу", "textarea", "Теорія, практика, дослідження, проєкти та інші види роботи.", 0],
      ["projects", "Практичні та проєктні завдання", "textarea", "Опишіть основні практичні завдання та проєкти.", 0]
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
      ["taskCriteria", "Критерії оцінювання компетентнісного завдання", "textarea", "Що враховується під час оцінювання виконання практичного завдання?", 0],
      ["projectCriteria", "Критерії оцінювання навчального проєкту", "textarea", "Актуальність, самостійність, процес роботи, результат, презентація тощо.", 0],
      ["tools", "Інструменти оцінювання", "textarea", "Рубрики, чек-листи, тести, портфоліо, самооцінювання.", 0],
      ["feedback", "Зворотний зв’язок", "textarea", "Як учень отримує відгук і рекомендації?", 0]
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
      ["differentiation", "Диференціація навчання", "textarea", "Як організовується робота учнів із різним рівнем підготовки?", 1],
      ["inclusion", "Доступність та інклюзивність", "textarea", "Які адаптації та підтримка передбачені для учнів?", 0],
      ["career", "Професійне самовизначення", "textarea", "Як курс допомагає учням досліджувати професії та професійні напрями?", 0]
    ]
  },

  {
    id: "resources",
    part: "main",
    title: "Засоби навчання та обладнання",
    desc: "Матеріально-технічне, програмне та інформаційне забезпечення.",
    fields: [
      ["equipment", "Обладнання та матеріально-технічне забезпечення", "textarea", "Кабінети, комп’ютери, пристрої, мережа та інше обладнання.", 1],
      ["software", "Програмне забезпечення", "textarea", "Операційні системи, прикладні програми, онлайн-сервіси.", 0],
      ["sources", "Навчальні та інформаційні ресурси", "textarea", "Підручники, посібники, електронні ресурси, сайти.", 0],
      ["partners", "Партнери та зовнішні ресурси", "textarea", "Установи, експерти, заклади освіти, підприємства, громада.", 0]
    ]
  },

  {
    id: "digital",
    part: "final",
    title: "Цифрові ресурси та штучний інтелект",
    desc: "Використання цифрових платформ, програмних інструментів та ШІ.",
    fields: [
      ["digitalPlatforms", "Цифрові платформи та сервіси", "textarea", "Які платформи використовуватимуться в навчанні?", 1],
      ["aiUse", "Використання штучного інтелекту", "textarea", "Для яких навчальних завдань можна використовувати ШІ? Які обмеження передбачені?", 0],
      ["digitalSafety", "Безпека цифрового середовища", "textarea", "Захист даних, приватність, безпечна робота в мережі.", 0]
    ]
  },

  {
    id: "integrity",
    part: "final",
    title: "Академічна доброчесність і цифрова етика",
    desc: "Правила відповідального навчання та використання цифрових технологій.",
    fields: [
      ["integrity", "Академічна доброчесність", "textarea", "Правила самостійної роботи, цитування та використання джерел.", 1],
      ["digitalEthics", "Цифрова етика", "textarea", "Відповідальне спілкування, авторське право, цифровий слід.", 0],
      ["aiEthics", "Етичне використання ШІ", "textarea", "Правила перевірки відповідей ШІ, зазначення його використання та відповідальності учня.", 0]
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
    description: "Обґрунтування, мета, освітня траєкторія та практична спрямованість курсу."
  },
  main: {
    title: "II. ОСНОВНА ЧАСТИНА",
    description: "Очікувані результати, зміст програми та організація навчання."
  },
  final: {
    title: "III. ПРИКІНЦЕВА ЧАСТИНА",
    description: "Методичні рекомендації, цифрові ресурси, оцінювання та умови реалізації."
  }
};

const STORAGE_KEY = "progedu-draft-v1";

/* =========================================================
   2. ПОЧАТКОВІ ДАНІ ТА СУМІСНІСТЬ
   ========================================================= */

const blank = {
  meta: {},
  topics: [],
  planning: {
    mode: "annual",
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

let data = loadData();
let current = "passport";
let importCandidates = [];
let extractedDocumentText = "";

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function uid() {
  return "p-" + Date.now().toString(36) +
    Math.random().toString(36).slice(2, 7);
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeData(saved) {
  const result = {
    meta: saved.meta || {},
    topics: Array.isArray(saved.topics) ? saved.topics : [],
    planning: saved.planning || {}
  };

  if (!["annual", "semester", "calendar"].includes(result.planning.mode)) {
    result.planning.mode = "annual";
  }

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
      ? period.pattern : "weekly",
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

      if ($("#saveState").previousElementSibling) {
        $("#saveState").previousElementSibling.style.background = "#26b47a";
      }
    }

    if ($("#sectionStatus")) {
      $("#sectionStatus").textContent = "Зміни збережено";
    }

    updateProgress();
    updateTopicTotals();

    if (show) toast("Чернетку збережено на цьому пристрої");
  } catch (error) {
    toast("Не вдалося зберегти дані. Можливо, недостатньо місця.");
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

function markUnsaved() {
  if ($("#saveState")) {
    $("#saveState").textContent = "Є незбережені зміни";
  }

  if ($("#sectionStatus")) {
    $("#sectionStatus").textContent = "Є незбережені зміни";
  }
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
    heading.className = "prog-part-heading";
    heading.style.cssText = `
      padding:14px 16px;margin:0 0 18px;
      border-left:4px solid #3478d4;
      background:#f1f6fc;border-radius:8px;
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

function renderSection(id) {
  current = id;

  const section = sections.find(item => item.id === id);
  if (!section) return;

  const sectionNumber = sections.indexOf(section) + 1;

  if ($("#sectionKicker")) {
    $("#sectionKicker").textContent =
      "РОЗДІЛ " + String(sectionNumber).padStart(2, "0");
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
      markUnsaved();
      save(false);
    });
  });

  if ($("#nextSection")) {
    $("#nextSection").textContent =
      sectionNumber === sections.length
        ? "Перейти до перевірки →"
        : "Наступний розділ →";
  }
}

function fieldHtml(field) {
  const [key, label, type, placeholder, full] = field;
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
        value="${esc(value)}"
        placeholder="${esc(placeholder)}">
    `;
  }

  return `
    <div class="field ${full ? "full" : ""}">
      <label for="f-${key}">
        ${esc(label)}
        ${full ? ' <span style="color:#d45b5b">*</span>' : ""}
      </label>
      ${html}
    </div>
  `;
}

function updateProgress() {
  const count = sections.filter(section =>
    section.fields.some(field =>
      field[4] && String(data.meta[field[0]] || "").trim()
    )
  ).length;

  const percent = Math.round(count / sections.length * 100);

  if ($("#progressText")) {
    $("#progressText").textContent =
      `Заповнено ${count} із ${sections.length} основних розділів`;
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
    import: "Імпорт документа",
    plan: "Тематичне планування",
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
   5. СИСТЕМА ПЛАНУВАННЯ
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

    return sum +
      (topic.hours === "" ? 0 : Number(topic.hours) || 0);
  }, 0);
}

function getTotalTopicHours() {
  return data.topics.reduce((sum, topic) => {
    return sum +
      (topic.hours === "" ? 0 : Number(topic.hours) || 0);
  }, 0);
}

function modeLabel(mode) {
  return {
    annual: "Річне планування",
    semester: "Семестрове планування",
    calendar: "Календарне планування"
  }[mode] || "Планування";
}

function formatNumber(value) {
  return Number.isInteger(value)
    ? String(value)
    : String(Number(value.toFixed(2)));
}

function renderPlanningPanel() {
  const table = $("#topicsBody")?.closest("table");
  if (!table) return;

  let panel = $("#planningPanel");

  if (!panel) {
    panel = document.createElement("div");
    panel.id = "planningPanel";

    panel.style.cssText = `
      margin:0 0 22px;padding:20px;
      border:1px solid #dce4ef;border-radius:14px;
      background:#f7f9fc;color:#20304a;
    `;

    table.parentNode.insertBefore(panel, table);
  }

  const periods = data.planning.periods;

  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;
      gap:12px;align-items:center;flex-wrap:wrap">

      <div>
        <h3 style="margin:0 0 5px">
          Параметри навчального планування
        </h3>

        <p style="margin:0;color:#64748b;font-size:13px">
          Налаштуйте тип планування, періоди, кількість тижнів,
          години та графік занять.
        </p>
      </div>

      <span style="font-size:12px;color:#64748b">
        PROG EDU 0.7
      </span>
    </div>

    <div style="margin-top:16px">
      <label for="planningMode"
        style="display:block;font-weight:700;margin-bottom:6px">
        Тип планування
      </label>

      <select id="planningMode" style="width:100%;max-width:420px">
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

    <div id="periodsList"
      style="display:grid;gap:12px;margin-top:16px">

      ${periods.map((period, index) => {
        const expected = getPeriodExpectedHours(period);

        return `
          <div data-period-card="${esc(period.id)}"
            style="background:#fff;border:1px solid #dce4ef;
            border-radius:11px;padding:14px">

            <div style="display:flex;justify-content:space-between;
              align-items:center;gap:8px;flex-wrap:wrap">

              <strong>Період ${index + 1}</strong>

              <button type="button" class="btn btn-light"
                data-remove-period="${esc(period.id)}"
                ${periods.length === 1 ? "disabled" : ""}>
                Видалити період
              </button>
            </div>

            <div style="display:grid;
              grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
              gap:10px;margin-top:12px">

              <div>
                <label style="display:block;font-size:12px;margin-bottom:5px">
                  Назва періоду
                </label>

                <input data-period-field="name"
                  data-period-id="${esc(period.id)}"
                  value="${esc(period.name)}"
                  placeholder="Наприклад: І семестр">
              </div>

              <div>
                <label style="display:block;font-size:12px;margin-bottom:5px">
                  Навчальних тижнів
                </label>

                <input type="number" min="0" step="1"
                  data-period-field="weeks"
                  data-period-id="${esc(period.id)}"
                  value="${esc(period.weeks)}"
                  placeholder="Наприклад: 15">
              </div>

              <div>
                <label style="display:block;font-size:12px;margin-bottom:5px">
                  Годин на навчальний тиждень
                </label>

                <input type="number" min="0" step="0.5"
                  data-period-field="weeklyHours"
                  data-period-id="${esc(period.id)}"
                  value="${esc(period.weeklyHours)}"
                  placeholder="Наприклад: 2">
              </div>

              <div>
                <label style="display:block;font-size:12px;margin-bottom:5px">
                  Періодичність занять
                </label>

                <select data-period-field="pattern"
                  data-period-id="${esc(period.id)}">

                  <option value="weekly"
                    ${period.pattern === "weekly" ? "selected" : ""}>
                    Щотижня
                  </option>

                  <option value="AB"
                    ${period.pattern === "AB" ? "selected" : ""}>
                    Тиждень А / Б
                  </option>

                  <option value="custom"
                    ${period.pattern === "custom" ? "selected" : ""}>
                    Індивідуальні дати
                  </option>
                </select>
              </div>

              ${period.pattern === "AB" ? `
                <div>
                  <label style="display:block;font-size:12px;margin-bottom:5px">
                    Перший тиждень
                  </label>

                  <select data-period-field="startWeek"
                    data-period-id="${esc(period.id)}">

                    <option value="A"
                      ${period.startWeek === "A" ? "selected" : ""}>
                      Тиждень А
                    </option>

                    <option value="B"
                      ${period.startWeek === "B" ? "selected" : ""}>
                      Тиждень Б
                    </option>
                  </select>
                </div>
              ` : ""}
            </div>

            ${data.planning.mode === "calendar" ? `
              <div style="display:grid;
                grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
                gap:10px;margin-top:12px">

                <div>
                  <label style="display:block;font-size:12px;margin-bottom:5px">
                    Дата початку періоду
                  </label>

                  <input type="date"
                    data-period-field="startDate"
                    data-period-id="${esc(period.id)}"
                    value="${esc(period.startDate)}">
                </div>

                <div>
                  <label style="display:block;font-size:12px;margin-bottom:5px">
                    Дата завершення періоду
                  </label>

                  <input type="date"
                    data-period-field="endDate"
                    data-period-id="${esc(period.id)}"
                    value="${esc(period.endDate)}">
                </div>
              </div>
            ` : ""}

            <div style="margin-top:12px;padding:10px;
              background:#f1f5f9;border-radius:8px;font-size:13px">

              <strong>Орієнтовний обсяг:</strong>

              ${period.pattern === "custom"
                ? "визначається за індивідуальними датами"
                : expected === null
                  ? "заповніть кількість тижнів і годин"
                  : `${formatNumber(expected)} год.`}

              ${period.pattern === "AB" ? `
                <div style="color:#64748b;margin-top:4px">
                  Заняття відбуваються через тиждень.
                  Враховано початковий тип тижня ${period.startWeek}.
                </div>
              ` : ""}
            </div>
          </div>
        `;
      }).join("")}
    </div>

    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
      <button type="button" class="btn btn-primary" id="addPeriod">
        + Додати період
      </button>
    </div>

    <div id="planningSummary" style="margin-top:16px"></div>

    <p style="font-size:12px;color:#64748b;margin:12px 0 0">
      Кількість навчальних тижнів задається вручну.
      Канікули, святкові дні, перенесення та особливості розкладу
      потрібно враховувати самостійно.
      Розрахунок не змінює години тем.
    </p>
  `;

  $("#planningMode").addEventListener("change", event => {
    data.planning.mode = event.target.value;
    markUnsaved();
    save(false);
    renderPlanningPanel();
    renderTopics();
  });

  panel.querySelectorAll("[data-period-field]").forEach(input => {
    const update = () => {
      const period = getPeriod(input.dataset.periodId);
      if (!period) return;

      const key = input.dataset.periodField;
      period[key] = input.value;

      markUnsaved();
      save(false);

      if (key === "pattern" || key === "startWeek") {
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

      if (!confirm(
        "Видалити цей період? Теми цього періоду буде перенесено до першого періоду."
      )) return;

      const firstId = data.planning.periods.find(
        period => period.id !== id
      ).id;

      data.topics.forEach(topic => {
        if (topic.periodId === id) {
          topic.periodId = firstId;
        }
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

  updatePlanningSummary();
}

/* =========================================================
   6. ПІДСУМОК І ПЕРЕВІРКА ГОДИН
   ========================================================= */

function updatePlanningSummary() {
  const target = $("#planningSummary");
  if (!target) return;

  const periods = data.planning.periods;
  const expectedValues = periods.map(getPeriodExpectedHours);
  const allExpectedKnown = expectedValues.every(value => value !== null);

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

  const difference = allExpectedKnown
    ? plannedTotal - expectedTotal
    : null;

  const periodRows = periods.map(period => {
    const expected = getPeriodExpectedHours(period);
    const planned = getPeriodPlannedHours(period.id);

    let message = "Розрахунок не визначено";

    if (expected !== null) {
      const delta = planned - expected;

      if (delta === 0) {
        message = "Години збігаються";
      } else if (delta > 0) {
        message = `У темах на ${formatNumber(delta)} год більше`;
      } else {
        message = `Не розподілено ${formatNumber(Math.abs(delta))} год`;
      }
    } else if (period.pattern === "custom") {
      message = "Індивідуальний графік";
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
    <h4 style="margin:0 0 10px">
      Контроль навчального часу
    </h4>

    <div style="display:grid;
      grid-template-columns:repeat(auto-fit,minmax(135px,1fr));
      gap:10px">

      <div style="padding:13px;background:#fff;
        border:1px solid #dce4ef;border-radius:9px">

        <div style="font-size:12px;color:#64748b">
          Розрахункові години періодів
        </div>

        <strong style="font-size:22px">
          ${expectedTotal === null ? "—" : formatNumber(expectedTotal)}
        </strong>
      </div>

      <div style="padding:13px;background:#fff;
        border:1px solid #dce4ef;border-radius:9px">

        <div style="font-size:12px;color:#64748b">
          Години в тематичному плані
        </div>

        <strong style="font-size:22px">
          ${formatNumber(plannedTotal)}
        </strong>
      </div>

      <div style="padding:13px;background:#fff;
        border:1px solid #dce4ef;border-radius:9px">

        <div style="font-size:12px;color:#64748b">
          Години в паспорті
        </div>

        <strong style="font-size:22px">
          ${hasPassportHours ? formatNumber(passportHours) : "—"}
        </strong>
      </div>
    </div>

    <div style="margin-top:12px;padding:12px;background:#fff;
      border:1px solid #dce4ef;border-radius:9px">

      <strong style="font-size:13px">
        Перевірка розбіжностей
      </strong>

      ${allExpectedKnown ? `
        <p style="font-size:13px;margin:8px 0 0">
          ${difference === 0
            ? "✓ Години тематичного плану відповідають розрахунковому обсягу."
            : difference > 0
              ? `У тематичному плані на ${formatNumber(difference)} год більше за розрахунковий обсяг.`
              : `У тематичному плані не розподілено ${formatNumber(Math.abs(difference))} год.`}
        </p>
      ` : `
        <p style="font-size:13px;margin:8px 0 0;color:#64748b">
          Не для всіх періодів визначено розрахункову кількість годин.
          Перевірте налаштування періодів.
        </p>
      `}

      ${hasPassportHours ? `
        <p style="font-size:13px;margin:7px 0 0">
          ${plannedTotal === passportHours
            ? "✓ Загальна кількість годин у паспорті збігається з тематичним планом."
            : `Різниця між паспортом і тематичним планом: ${formatNumber(plannedTotal - passportHours)} год.`}
        </p>
      ` : `
        <p style="font-size:13px;margin:7px 0 0;color:#64748b">
          У паспорті програми не вказано загальну кількість годин.
        </p>
      `}
    </div>

    <div style="margin-top:12px;padding:12px;background:#fff;
      border:1px solid #dce4ef;border-radius:9px">

      <strong style="font-size:13px">
        За окремими періодами
      </strong>

      ${periodRows}
    </div>

    <p style="font-size:12px;color:#64748b;margin:10px 0 0">
      Перевірка лише повідомляє про розбіжності.
      Вона не блокує роботу та не змінює кількість годин автоматично.
    </p>
  `;
}

/* =========================================================
   7. ТЕМАТИЧНЕ ПЛАНУВАННЯ
   ========================================================= */

function prepareTopicsTable() {
  const table = $("#topicsBody")?.closest("table");
  if (!table) return;

  const headerRow = table.querySelector("thead tr");
  if (!headerRow) return;

  headerRow.innerHTML = `
    <th>№</th>
    <th>Тема / розділ / модуль</th>
    <th>Години</th>
    <th>Пропонований зміст</th>
    <th>Види навчальної діяльності</th>
    <th>Очікувані результати</th>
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
    const selectedPeriod = periods.some(
      period => period.id === topic.periodId
    ) ? topic.periodId : firstPeriodId;

    topic.periodId = selectedPeriod;

    const period = getPeriod(selectedPeriod);

    const showDate = data.planning.mode === "calendar" ||
      period.pattern === "custom";

    const showWeekType = period.pattern === "AB";

    return `
      <tr>
        <td>${index + 1}</td>

        <td style="min-width:180px">
          <input data-i="${index}" data-k="title"
            value="${esc(topic.title)}"
            placeholder="Назва теми">

          <input data-i="${index}" data-k="module"
            value="${esc(topic.module)}"
            placeholder="Модуль (за потреби)"
            style="margin-top:5px">

          <select data-i="${index}" data-k="periodId"
            style="margin-top:7px;width:100%">

            ${periods.map(item => `
              <option value="${esc(item.id)}"
                ${selectedPeriod === item.id ? "selected" : ""}>
                ${esc(item.name)}
              </option>
            `).join("")}
          </select>

          ${showDate ? `
            <label style="display:block;font-size:11px;
              color:#64748b;margin-top:7px">
              Дата заняття
            </label>

            <input type="date" data-i="${index}" data-k="date"
              value="${esc(topic.date)}"
              style="margin-top:3px;width:100%">
          ` : ""}

          ${showWeekType ? `
            <label style="display:block;font-size:11px;
              color:#64748b;margin-top:7px">
              Тип тижня
            </label>

            <select data-i="${index}" data-k="weekType"
              style="margin-top:3px;width:100%">

              <option value="">Оберіть тиждень</option>

              <option value="A"
                ${topic.weekType === "A" ? "selected" : ""}>
                Тиждень А
              </option>

              <option value="B"
                ${topic.weekType === "B" ? "selected" : ""}>
                Тиждень Б
              </option>
            </select>
          ` : ""}
        </td>

        <td style="min-width:75px">
          <input data-i="${index}" data-k="hours"
            type="number" min="0" step="0.5"
            value="${topic.hours === "" ? "" : esc(topic.hours)}"
            placeholder="—" style="width:75px">
        </td>

        <td style="min-width:190px">
          <textarea data-i="${index}" data-k="content"
            placeholder="Пропонований зміст">${esc(topic.content)}</textarea>
        </td>

        <td style="min-width:190px">
          <textarea data-i="${index}" data-k="activity"
            placeholder="Види навчальної діяльності">${esc(topic.activity)}</textarea>
        </td>

        <td style="min-width:190px">
          <textarea data-i="${index}" data-k="result"
            placeholder="Очікувані результати">${esc(topic.result)}</textarea>
        </td>

        <td style="min-width:190px">
          <textarea data-i="${index}" data-k="equipment"
            placeholder="Засоби навчання, обладнання">${esc(topic.equipment)}</textarea>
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
        data.topics[index][key] = element.value === ""
          ? ""
          : Number(element.value);
      } else {
        data.topics[index][key] = element.value;
      }

      markUnsaved();
      save(false);

      if (key === "periodId") {
        const newPeriod = getPeriod(data.topics[index].periodId);

        if (newPeriod.pattern !== "AB") {
          data.topics[index].weekType = "";
        }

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
   8. ПЕРЕВІРКА ПРОГРАМИ
   ========================================================= */

function renderQuality() {
  const rows = sections.map(section => {
    const required = section.fields.filter(field => field[4]);

    const filled = required.filter(field =>
      String(data.meta[field[0]] || "").trim()
    ).length;

    const complete = filled === required.length;

    return `
      <div class="quality-row">
        <span>${esc(section.title)}</span>

        <span class="${complete ? "ok" : ""}">
          ${complete
            ? "✓ Заповнено"
            : `Не завершено (${filled}/${required.length})`}
        </span>
      </div>
    `;
  }).join("");

  const total = sections.filter(section => {
    const required = section.fields.filter(field => field[4]);

    return required.every(field =>
      String(data.meta[field[0]] || "").trim()
    );
  }).length;

  const percent = Math.round(total / sections.length * 100);

  if ($("#qualityList")) {
    $("#qualityList").innerHTML = rows;
  }

  if ($("#qualityPercent")) {
    $("#qualityPercent").textContent = percent + "%";
  }

  if ($("#qualityBar")) {
    $("#qualityBar").style.width = percent + "%";
  }

  updateTopicTotals();
}

/* =========================================================
   9. ІМПОРТ ДОКУМЕНТІВ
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

/* Відновлення рядків PDF за координатами текстових елементів */

function extractPdfPageText(items) {
  const textItems = items
    .filter(item => item.str && item.str.trim())
    .map(item => ({
      text: item.str.trim(),
      x: item.transform ? item.transform[4] : 0,
      y: item.transform ? item.transform[5] : 0,
      width: item.width || 0
    }));

  if (!textItems.length) return "";

  textItems.sort((a, b) => {
    if (Math.abs(b.y - a.y) > 3) return b.y - a.y;
    return a.x - b.x;
  });

  const rows = [];

  textItems.forEach(item => {
    let row = rows.find(existing =>
      Math.abs(existing.y - item.y) <= 3
    );

    if (!row) {
      row = { y: item.y, items: [] };
      rows.push(row);
    }

    row.items.push(item);
  });

  rows.sort((a, b) => b.y - a.y);

  return rows.map(row => {
    row.items.sort((a, b) => a.x - b.x);

    let line = "";
    let previous = null;

    row.items.forEach(item => {
      if (previous) {
        const gap = item.x - (previous.x + previous.width);

        if (gap > 3) line += " ";
      }

      line += item.text;
      previous = item;
    });

    return line.trim();
  }).filter(Boolean).join("\n");
}

async function handleFile(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  let extracted = "";

  try {
    if (["txt", "md"].includes(extension)) {
      extracted = await file.text();

    } else if (extension === "docx") {
      if (!window.mammoth) {
        throw new Error(
          "Бібліотека DOCX не завантажилася. Перевірте інтернет."
        );
      }

      const result = await mammoth.extractRawText({
        arrayBuffer: await file.arrayBuffer()
      });

      extracted = result.value;

    } else if (extension === "pdf") {
      if (!window.pdfjsLib) {
        throw new Error(
          "Бібліотека PDF не завантажилася. Перевірте інтернет."
        );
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

        const pageText = extractPdfPageText(content.items);

        pages.push(
          `\n\n--- СТОРІНКА ${pageNumber} ---\n${pageText}`
        );
      }

      extracted = pages.join("\n");

    } else {
      throw new Error("Підтримуються PDF, DOCX, TXT і MD.");
    }

    if (!extracted.trim()) {
      throw new Error(
        "У документі не знайдено тексту. Можливо, PDF є сканом. Для сканованих документів потрібен OCR."
      );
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
    $("#extractedCard")?.scrollIntoView({ behavior: "smooth" });

    toast("Документ завантажено. Тепер можна проаналізувати його.");

  } catch (error) {
    console.error(error);
    toast(error.message || "Помилка під час імпорту документа.");
  }
}

/* =========================================================
   10. АНАЛІЗ ДОКУМЕНТА PROG EDU 0.7
   ========================================================= */

function createImportTools() {
  let panel = $("#importTools");

  if (panel) panel.remove();

  panel = document.createElement("div");
  panel.id = "importTools";

  panel.style.cssText = `
    margin-top:20px;padding:20px;
    border:1px solid #dce4ef;border-radius:14px;
    background:#f7f9fc;color:#20304a;
  `;

  panel.innerHTML = `
    <h3 style="margin:0 0 8px">
      Помічник імпорту PROG EDU 0.7
    </h3>

    <p style="margin:0 0 15px;color:#64748b">
      Конструктор спробує розпізнати відомості про програму,
      класи, години, мету, завдання, результати, зміст,
      види діяльності та тематичні модулі.
      Знайдені дані можна перевірити й відредагувати.
    </p>

    <button type="button" class="btn btn-primary" id="analyzeDocument">
      Аналізувати документ
    </button>

    <div id="analysisResults" style="margin-top:16px"></div>
  `;

  $("#extractedCard").appendChild(panel);

  $("#analyzeDocument").addEventListener("click", analyzeDocument);
}

const fieldKeywords = [
  {
    key: "title",
    label: "Назва програми",
    patterns: [
      /назва навчального предмета/i,
      /назва курсу/i,
      /модельна навчальна програма/i,
      /навчальна програма\s*[:«"]/i
    ]
  },
  {
    key: "grades",
    label: "Класи",
    patterns: [
      /(?:для учнів|учні|класи?)\s*(?:[1-9]|1[0-2])\s*(?:[-–—]\s*(?:[1-9]|1[0-2]))?\s*клас/i,
      /\b10\s*[-–—]\s*12\s*класи\b/i,
      /\b10\s*[-–—]\s*11\s*класи\b/i
    ]
  },
  {
    key: "hours",
    label: "Загальна кількість годин",
    patterns: [
      /(?:усього|всього|загальна кількість|обсяг)\s*[:—-]?\s*\d+(?:[,.]\d+)?\s*(?:навчальних\s*)?год/i,
      /\d{1,3}\s*годин\s*(?:на\s*)?(?:рік|навчальний\s*рік)/i
    ]
  },
  {
    key: "goal",
    label: "Мета програми",
    patterns: [
      /мета\s+(?:навчальної\s+)?програми/i,
      /метою\s+(?:курсу|програми)/i,
      /мета\s+навчального\s+предмета/i
    ]
  },
  {
    key: "tasks",
    label: "Завдання програми",
    patterns: [
      /завдання\s+(?:програми|курсу|навчання)/i,
      /основними\s+завданнями/i
    ]
  },
  {
    key: "results",
    label: "Очікувані результати",
    patterns: [
      /очікувані\s+результати/i,
      /результати\s+навчання/i
    ]
  },
  {
    key: "content",
    label: "Зміст навчального матеріалу",
    patterns: [
      /зміст\s+(?:навчального\s+матеріалу|програми)/i,
      /пропонований\s+зміст/i,
      /основний\s+зміст/i
    ]
  },
  {
    key: "criteria",
    label: "Критерії оцінювання",
    patterns: [
      /критерії\s+оцінювання/i,
      /оцінювання\s+(?:результатів|навчальних)/i
    ]
  },
  {
    key: "competencies",
    label: "Компетентності",
    patterns: [
      /ключові\s+компетентності/i,
      /предметні\s+компетентності/i,
      /компетентнісний\s+потенціал/i
    ]
  },
  {
    key: "methods",
    label: "Методи та форми навчання",
    patterns: [
      /методи\s+(?:і|та)\s+форми\s+навчання/i,
      /форми\s+організації\s+навчання/i,
      /види\s+навчальної\s+діяльності/i
    ]
  },
  {
    key: "sources",
    label: "Навчальні ресурси",
    patterns: [
      /навчально-методичне\s+забезпечення/i,
      /навчальні\s+ресурси/i,
      /рекомендовані\s+джерела/i
    ]
  },
  {
    key: "equipment",
    label: "Засоби навчання та обладнання",
    patterns: [
      /засоби\s+навчання/i,
      /матеріально-технічне\s+забезпечення/i,
      /обладнання\s+та\s+програмне\s+забезпечення/i
    ]
  },
  {
    key: "integrity",
    label: "Академічна доброчесність",
    patterns: [
      /академічна\s+доброчесність/i,
      /доброчесності/i
    ]
  }
];

/* Визначення рядків, які не можна приймати за назви тем */

function isLikelyCompetencyOrSkill(value) {
  const text = String(value || "").toLowerCase();

  const excluded = [
    "компетентн",
    "здатність",
    "вільне володіння",
    "володіння державною мовою",
    "державною мовою",
    "рідною мовою",
    "іноземними мовами",
    "математична компетентність",
    "природничих наук",
    "техніки і технологій",
    "інноваційність",
    "екологічна компетентність",
    "інформаційно-комунікаційна",
    "навчання впродовж життя",
    "громадянські та соціальні",
    "культурна компетентність",
    "підприємливість",
    "фінансова грамотність",
    "наскрізні вміння",
    "читати з розумінням",
    "висловлювати власну думку",
    "критично і системно мислити",
    "логічно обґрунтовувати",
    "діяти творчо",
    "виявляти ініціативу",
    "керувати емоціями",
    "оцінювати ризики",
    "приймати рішення",
    "розв’язувати проблеми",
    "розв'язувати проблеми",
    "співпрацювати"
  ];

  return excluded.some(fragment => text.includes(fragment));
}

function cleanImportedLine(value) {
  return String(value || "")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanTopicTitle(value) {
  return cleanImportedLine(value)
    .replace(/^[\s\d.)\-–—:]+/, "")
    .replace(/[;,:]+$/, "")
    .trim();
}

function isPageOrTableNoise(value) {
  return /^(?:сторінка|таблиця|додаток|зміст документа|очікувані результати навчання|пропонований зміст|види навчальної діяльності|засоби навчання)/i
    .test(String(value || "").trim());
}

function extractTopicHours(value) {
  const text = String(value || "");

  const match = text.match(
    /(?:^|\s|[-–—:])(\d{1,3}(?:[,.]\d+)?)\s*(?:навчальних\s*)?(?:години|годин|год\.?|г)\s*$/i
  );

  return match ? Number(match[1].replace(",", ".")) : "";
}

function removeTopicHours(value) {
  return String(value || "")
    .replace(
      /(?:\s|[-–—:])\d{1,3}(?:[,.]\d+)?\s*(?:навчальних\s*)?(?:години|годин|год\.?|г)\s*$/i,
      ""
    )
    .trim();
}

function extractBlock(text, patterns) {
  const lines = text.split(/\r?\n/)
    .map(cleanImportedLine)
    .filter(Boolean);

  for (let i = 0; i < lines.length; i++) {
    if (!patterns.some(pattern => pattern.test(lines[i]))) continue;

    const collected = [];

    const first = lines[i].replace(
      /^.*?(?:мета|завдання|результати|зміст|оцінювання|компетентності|ресурси)\s*[:—-]\s*/i,
      ""
    ).trim();

    if (first.length > 20) {
      collected.push(first);
    }

    for (let j = i + 1; j < Math.min(i + 9, lines.length); j++) {
      const line = lines[j];

      if (line.length < 3) continue;

      if (/^(?:розділ|тема|модуль|додаток|таблиця)\s*\d*/i.test(line)) {
        break;
      }

      if (fieldKeywords.some(item =>
        item.patterns.some(pattern => pattern.test(line))
      )) {
        break;
      }

      if (/^---\s*сторінка/i.test(line)) break;

      collected.push(line);
    }

    const value = collected.join("\n").trim();

    if (value.length > 10) {
      return value.slice(0, 5000);
    }
  }

  return "";
}

function findMatchingLine(text, patterns) {
  const lines = text.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = cleanImportedLine(line);

    if (patterns.some(pattern => pattern.test(trimmed))) {
      return trimmed;
    }
  }

  return "";
}

function extractHours(text) {
  const patterns = [
    /(?:усього|всього|загальна кількість годин|обсяг програми)[^\d]{0,30}(\d{1,3})\s*(?:навчальних\s*)?год/i,
    /(\d{1,3})\s*годин\s*(?:на\s*)?(?:рік|навчальний\s*рік)/i,
    /(\d{1,3})\s*год\./i
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);

    if (match) return Number(match[1]);
  }

  return "";
}

function extractGrades(text) {
  const patterns = [
    /\b(10\s*[-–—]\s*12)\s*класи\b/i,
    /\b(10\s*[-–—]\s*11)\s*класи\b/i,
    /\b(10\s*[-–—]\s*12)\s*клас/i,
    /\b(10\s*[-–—]\s*11)\s*клас/i
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);

    if (match) {
      return match[1].replace(/\s+/g, "") + " класи";
    }
  }

  return "";
}

/*
  Розпізнавання тематичних модулів.

  Пріоритет:
  1. Явні заголовки «Розділ», «Тема», «Модуль».
  2. Нумеровані рядки, які не схожі на компетентності.
  3. Заголовки без номера з годинами.

  Звичайні нумеровані списки не приймаються автоматично,
  якщо рядок схожий на перелік компетентностей або вмінь.
*/

function extractTopicsFromText(text) {
  const lines = text.split(/\r?\n/)
    .map(cleanImportedLine)
    .filter(line => line.length > 4 && line.length < 300);

  const topics = [];
  const seen = new Set();

  function addTopic(title, hours = "") {
    title = cleanTopicTitle(title);

    if (!title || title.length < 5 || title.length > 180) return;
    if (isLikelyCompetencyOrSkill(title)) return;
    if (isPageOrTableNoise(title)) return;

    if (/^(?:здатність|уміння|уміти|навички|ставлення)\b/i.test(title)) {
      return;
    }

    const key = title.toLowerCase()
      .replace(/[.,;:]+$/g, "")
      .trim();

    if (seen.has(key)) return;

    seen.add(key);

    topics.push({
      type: "topic",
      label: `Тема ${topics.length + 1}`,
      title,
      hours
    });
  }

  const explicitPattern =
    /^(?:розділ|тема|модуль)\s*(?:№\s*)?(\d{1,3}|[IVXLC]+)?\s*[.:)\-–—]?\s*(.{5,220})$/i;

  const numberedPattern =
    /^(\d{1,2})[.)]\s+(.{5,220})$/;

  const titleWithHoursPattern =
    /^(.{5,160}?)\s*[-–—:]\s*(\d{1,3}(?:[,.]\d+)?)\s*(?:навчальних\s*)?(?:години|годин|год\.?)$/i;

  // Спочатку обробляємо явні заголовки.
  lines.forEach(line => {
    if (isLikelyCompetencyOrSkill(line)) return;

    const match = line.match(explicitPattern);

    if (!match) return;

    let title = match[2];
    let hours = extractTopicHours(title);

    if (hours !== "") {
      title = removeTopicHours(title);
    }

    addTopic(title, hours);
  });

  // Потім обробляємо інші чіткі нумеровані заголовки.
  lines.forEach(line => {
    if (isLikelyCompetencyOrSkill(line)) return;

    const match = line.match(numberedPattern);

    if (!match) return;

    let title = match[2];
    let hours = extractTopicHours(title);

    if (hours !== "") {
      title = removeTopicHours(title);
    }

    // Нумерований пункт не приймаємо, якщо це схоже
    // на короткий пункт звичайного списку.
    if (/^(?:здатність|уміння|учень|учениця|учні|учні мають)\b/i.test(title)) {
      return;
    }

    addTopic(title, hours);
  });

  // Окремо розпізнаємо назви, за якими одразу вказано години.
  lines.forEach(line => {
    if (isLikelyCompetencyOrSkill(line)) return;

    const match = line.match(titleWithHoursPattern);

    if (!match) return;

    addTopic(match[1], Number(match[2].replace(",", ".")));
  });

  return topics.slice(0, 100);
}

/*
  Додаткове розпізнавання структурованих модулів.
  Не використовується як привід приймати будь-який рядок
  зі словом «тема» всередині за назву розділу.
*/

function extractStructuredModules(text) {
  const lines = text.split(/\r?\n/)
    .map(cleanImportedLine)
    .filter(Boolean);

  const modules = [];
  const seen = new Set();

  lines.forEach((line, index) => {
    if (isLikelyCompetencyOrSkill(line)) return;

    const match = line.match(
      /^(розділ|тема|модуль)\s*(?:№\s*)?(\d{1,3}|[IVXLC]+)?\s*[.:)\-–—]?\s*(.{5,180})$/i
    );

    if (!match) return;

    let title = cleanTopicTitle(match[3]);

    if (isLikelyCompetencyOrSkill(title)) return;

    let hours = extractTopicHours(title);

    if (hours !== "") {
      title = removeTopicHours(title);
    }

    if (title.length < 5 || title.length > 180) return;

    // Години беремо з наступного рядка лише тоді,
    // коли цей рядок містить тільки кількість годин.
    if (hours === "" && lines[index + 1]) {
      const nextLine = lines[index + 1];

      const standaloneHours = nextLine.match(
        /^(\d{1,3}(?:[,.]\d+)?)\s*(?:навчальних\s*)?(?:години|годин|год\.?)$/i
      );

      if (standaloneHours) {
        hours = Number(standaloneHours[1].replace(",", "."));
      }
    }

    const key = title.toLowerCase();

    if (seen.has(key)) return;

    seen.add(key);

    modules.push({
      type: "topic",
      label: `Розділ ${modules.length + 1}`,
      title,
      hours
    });
  });

  return modules;
}

function extractColumnBlocks(text) {
  const lines = text.split(/\r?\n/)
    .map(cleanImportedLine)
    .filter(Boolean);

  const result = {
    results: [],
    content: [],
    activity: [],
    equipment: []
  };

  let currentColumn = "";

  lines.forEach(line => {
    if (/очікувані результати навчання/i.test(line)) {
      currentColumn = "results";
      return;
    }

    if (/пропонований зміст/i.test(line)) {
      currentColumn = "content";
      return;
    }

    if (/види навчальної діяльності/i.test(line)) {
      currentColumn = "activity";
      return;
    }

    if (/засоби навчання|обладнання/i.test(line)) {
      currentColumn = "equipment";
      return;
    }

    if (/^(--- сторінка|сторінка \d+)/i.test(line)) {
      currentColumn = "";
      return;
    }

    if (/^(розділ|тема|модуль)\s*\d*/i.test(line)) {
      currentColumn = "";
      return;
    }

    if (currentColumn && line.length > 2) {
      result[currentColumn].push(line);
    }
  });

  return {
    results: result.results.join("\n").slice(0, 8000),
    content: result.content.join("\n").slice(0, 8000),
    activity: result.activity.join("\n").slice(0, 8000),
    equipment: result.equipment.join("\n").slice(0, 8000)
  };
}

function addCandidate(key, label, value) {
  if (!String(value || "").trim()) return;

  const existing = importCandidates.find(item =>
    item.type === "field" && item.key === key
  );

  if (existing) return;

  importCandidates.push({
    type: "field",
    key,
    label,
    value: String(value).trim()
  });
}

function analyzeDocument() {
  const text = $("#extractedText")?.value || "";

  if (!text.trim()) {
    toast("Спочатку завантажте документ.");
    return;
  }

  importCandidates = [];

  fieldKeywords.forEach(item => {
    const value = extractBlock(text, item.patterns);

    if (value) {
      addCandidate(item.key, item.label, value);
    }
  });

  const grades = extractGrades(text);

  if (grades) {
    addCandidate("grades", "Класи", grades);
  }

  const hours = extractHours(text);

  if (hours !== "") {
    addCandidate(
      "hours",
      "Загальна кількість годин",
      String(hours)
    );
  }

  if (!importCandidates.some(item => item.key === "title")) {
    const titleLine = findMatchingLine(text, [
      /модельна навчальна програма/i,
      /навчальна програма/i
    ]);

    if (titleLine) {
      addCandidate("title", "Назва програми", titleLine);
    }
  }

  let topicCandidates = extractStructuredModules(text);

  if (topicCandidates.length < 2) {
    const additionalTopics = extractTopicsFromText(text);

    const existingTitles = new Set(
      topicCandidates.map(item => item.title.toLowerCase())
    );

    additionalTopics.forEach(item => {
      if (!existingTitles.has(item.title.toLowerCase())) {
        topicCandidates.push(item);
        existingTitles.add(item.title.toLowerCase());
      }
    });
  }

  // Остаточна перевірка перед додаванням до результатів.
  topicCandidates = topicCandidates.filter(item =>
    item.title &&
    !isLikelyCompetencyOrSkill(item.title) &&
    !isPageOrTableNoise(item.title)
  );

  if (topicCandidates.length) {
    importCandidates.push(...topicCandidates);
  }

  const columns = extractColumnBlocks(text);

  if (columns.results) {
    addCandidate(
      "results",
      "Очікувані результати навчання (з таблиці)",
      columns.results
    );
  }

  if (columns.content) {
    addCandidate(
      "content",
      "Пропонований зміст (з таблиці)",
      columns.content
    );
  }

  if (columns.activity) {
    addCandidate(
      "methods",
      "Види навчальної діяльності (з таблиці)",
      columns.activity
    );
  }

  if (columns.equipment) {
    addCandidate(
      "equipment",
      "Засоби навчання та обладнання (з таблиці)",
      columns.equipment
    );
  }

  const periodMatches = text.match(
    /(?:І|1)[- ]?(?:й\s*)?семестр[\s\S]{0,100}?\d{1,3}\s*(?:год|годин)/gi
  ) || [];

  periodMatches.forEach((value, index) => {
    importCandidates.push({
      type: "note",
      label: `Можливий розподіл годин / семестр ${index + 1}`,
      value
    });
  });

  renderAnalysisResults();
}

/* =========================================================
   11. ПОПЕРЕДНІЙ ПЕРЕГЛЯД РЕЗУЛЬТАТІВ ІМПОРТУ
   ========================================================= */

function renderAnalysisResults() {
  const container = $("#analysisResults");
  if (!container) return;

  if (!importCandidates.length) {
    container.innerHTML = `
      <div style="padding:15px;background:#fff;border-radius:10px">
        Не вдалося автоматично знайти структуровані фрагменти.
        Це не означає, що документ не підходить.
        Можна скористатися повним текстом документа та перенести
        потрібні відомості вручну.
      </div>
    `;

    return;
  }

  const fields = importCandidates.filter(item => item.type === "field");
  const topics = importCandidates.filter(item => item.type === "topic");
  const notes = importCandidates.filter(item => item.type === "note");

  let html = `
    <div style="font-weight:700;margin-bottom:10px">
      Знайдено фрагментів: ${importCandidates.length}
    </div>

    <div style="font-size:13px;color:#64748b;margin-bottom:12px">
      Перевірте знайдені відомості. Автоматичний аналіз може
      помилятися, особливо під час читання таблиць PDF.
      Перед перенесенням можна відредагувати кожен фрагмент.
    </div>
  `;

  if (fields.length) {
    html += `
      <h4 style="margin:16px 0 8px">
        Відомості про програму
      </h4>
    `;

    fields.forEach(item => {
      const index = importCandidates.indexOf(item);

      html += `
        <div style="background:#fff;border:1px solid #dce4ef;
          border-radius:9px;padding:12px;margin-bottom:9px">

          <label style="display:flex;gap:9px;align-items:center;
            font-weight:700">

            <input type="checkbox" class="import-check"
              data-index="${index}" checked>

            ${esc(item.label)}
          </label>

          <textarea class="import-value" data-index="${index}"
            style="width:100%;margin-top:8px;min-height:90px">${esc(item.value)}</textarea>
        </div>
      `;
    });
  }

  if (topics.length) {
    html += `
      <h4 style="margin:18px 0 8px">
        Тематичні розділи та модулі
      </h4>
    `;

    topics.forEach(item => {
      const index = importCandidates.indexOf(item);

      html += `
        <div style="background:#fff;border:1px solid #dce4ef;
          border-radius:9px;padding:10px;margin-bottom:7px">

          <label style="display:flex;gap:9px;align-items:center">
            <input type="checkbox" class="import-check"
              data-index="${index}" checked>

            <span style="flex:1">
              <strong>${esc(item.title)}</strong>
            </span>

            <span style="color:#64748b;white-space:nowrap">
              ${item.hours !== "" ? item.hours + " год." : "години не визначено"}
            </span>
          </label>

          <input class="import-topic-title"
            data-index="${index}"
            value="${esc(item.title)}"
            style="width:100%;margin-top:7px"
            aria-label="Назва теми">

          <input class="import-topic-hours"
            data-index="${index}"
            type="number" min="0" step="0.5"
            value="${item.hours === "" ? "" : esc(item.hours)}"
            placeholder="Кількість годин"
            style="width:150px;margin-top:6px">
        </div>
      `;
    });
  }

  if (notes.length) {
    html += `
      <h4 style="margin:18px 0 8px">
        Фрагменти для перевірки вручну
      </h4>
    `;

    notes.forEach(item => {
      const index = importCandidates.indexOf(item);

      html += `
        <div style="background:#fff;border:1px solid #dce4ef;
          border-radius:9px;padding:10px;margin-bottom:7px">

          <label style="display:flex;gap:9px;align-items:center">
            <input type="checkbox" class="import-check"
              data-index="${index}">

            <strong>${esc(item.label)}</strong>
          </label>

          <p style="font-size:13px">${esc(item.value)}</p>
        </div>
      `;
    });
  }

  html += `
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">

      <button type="button" class="btn btn-primary" id="applyImport">
        Перенести вибране до програми
      </button>

      <button type="button" class="btn btn-light" id="selectAllImport">
        Позначити все
      </button>

      <button type="button" class="btn btn-light" id="unselectAllImport">
        Зняти всі позначки
      </button>
    </div>

    <p style="font-size:12px;color:#64748b;margin-top:10px">
      Імпорт не замінює перевірку вчителем.
      Знайдені теми додаються до тематичного плану,
      а текстові фрагменти — до відповідних розділів програми.
    </p>
  `;

  container.innerHTML = html;

  $$(".import-value").forEach(textarea => {
    textarea.addEventListener("input", () => {
      const index = Number(textarea.dataset.index);

      if (importCandidates[index]) {
        importCandidates[index].value = textarea.value;
      }
    });
  });

  $$(".import-topic-title").forEach(input => {
    input.addEventListener("input", () => {
      const index = Number(input.dataset.index);

      if (importCandidates[index]) {
        importCandidates[index].title = input.value;
      }
    });
  });

  $$(".import-topic-hours").forEach(input => {
    input.addEventListener("input", () => {
      const index = Number(input.dataset.index);

      if (importCandidates[index]) {
        importCandidates[index].hours = input.value === ""
          ? ""
          : Number(input.value);
      }
    });
  });

  $("#applyImport").addEventListener("click", applyImport);

  $("#selectAllImport").addEventListener("click", () => {
    $$(".import-check").forEach(checkbox => {
      checkbox.checked = true;
    });
  });

  $("#unselectAllImport").addEventListener("click", () => {
    $$(".import-check").forEach(checkbox => {
      checkbox.checked = false;
    });
  });
}

/* =========================================================
   12. ПЕРЕНЕСЕННЯ ДАНИХ ДО ПРОГРАМИ
   ========================================================= */

function applyImport() {
  const selected = $$(".import-check:checked")
    .map(checkbox =>
      importCandidates[Number(checkbox.dataset.index)]
    )
    .filter(Boolean);

  if (!selected.length) {
    toast("Не вибрано жодного фрагмента.");
    return;
  }

  let fieldsCount = 0;
  let topicsCount = 0;
  let skippedFields = 0;

  const firstPeriodId = data.planning.periods[0].id;

  // Спочатку визначаємо всі поля, які вже мають дані.
  const fieldsToReplace = selected.filter(item =>
    item.type === "field" &&
    String(data.meta[item.key] || "").trim()
  );

  // Одне підтвердження замість окремого запиту для кожного поля.
  let replaceExisting = false;

  if (fieldsToReplace.length) {
    const names = fieldsToReplace
      .map(item => `• ${item.label}`)
      .join("\n");

    replaceExisting = confirm(
      "У програмі вже заповнені такі поля:\n\n" +
      names +
      "\n\nЗамінити їх імпортованими даними?\n\n" +
      "Якщо натиснути «Скасувати», ці поля залишаться без змін, " +
      "але інші вибрані дані будуть перенесені."
    );
  }

  selected.forEach(item => {
    if (item.type === "field") {
      const value = String(item.value || "").trim();
      if (!value) return;

      const existing = String(data.meta[item.key] || "").trim();

      if (existing && !replaceExisting) {
        skippedFields++;
        return;
      }

      data.meta[item.key] = value;
      fieldsCount++;
    }

    if (item.type === "topic") {
      const title = String(item.title || "").trim();

      if (!title || isLikelyCompetencyOrSkill(title)) return;

      const alreadyExists = data.topics.some(topic =>
        topic.title.trim().toLowerCase() === title.toLowerCase()
      );

      if (alreadyExists) return;

      data.topics.push({
        module: "",
        title,
        hours: item.hours === "" ? "" : Number(item.hours),
        content: "",
        activity: "",
        result: "",
        equipment: "",
        periodId: firstPeriodId,
        date: "",
        weekType: ""
      });

      topicsCount++;
    }
  });

  save(false);
  renderSection(current);
  renderPlanningPanel();
  renderTopics();
  updateProgress();

  let message =
    `Перенесено: ${fieldsCount} фрагментів, тем: ${topicsCount}.`;

  if (skippedFields) {
    message += ` Без заміни залишено полів: ${skippedFields}.`;
  }

  toast(message);

  if (confirm("Перейти до тематичного планування?")) {
    switchView("plan");
  } else {
    switchView("editor");
  }
}

/* =========================================================
   13. РЕЗЕРВНЕ КОПІЮВАННЯ ТА ВІДНОВЛЕННЯ
   ========================================================= */

function addBackupButtons() {
  const actions = $(".top-actions");
  if (!actions) return;

  if (!$("#backupBtn")) {
    const backup = document.createElement("button");

    backup.id = "backupBtn";
    backup.className = "btn btn-light";
    backup.textContent = "Резервна копія";
    backup.title = "Завантажити програму у файл JSON";

    actions.insertBefore(backup, $("#exportBtn"));
    backup.addEventListener("click", exportBackup);
  }

  if (!$("#restoreBtn")) {
    const restore = document.createElement("button");

    restore.id = "restoreBtn";
    restore.className = "btn btn-light";
    restore.textContent = "Відновити";
    restore.title = "Завантажити раніше збережену програму";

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
    version: "0.7",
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
      throw new Error(
        "Файл не схожий на резервну копію PROG EDU."
      );
    }

    if (!confirm(
      "Відновити програму з файлу?\n\nПоточні дані буде замінено. Якщо вони потрібні, спершу створіть резервну копію."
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

    toast("Програму успішно відновлено.");

  } catch (error) {
    toast(error.message || "Помилка читання резервної копії.");
  }

  event.target.value = "";
}

/* =========================================================
   14. ЕКСПОРТ DOCX
   ========================================================= */

if ($("#exportBtn")) {
  $("#exportBtn").addEventListener("click", exportDoc);
}

async function exportDoc() {
  save(false);

  const meta = data.meta;
  const title = meta.title || "Навчальна програма";

  if (!window.docx) {
    toast("Бібліотека Word недоступна. Відкриваємо друк.");
    window.print();
    return;
  }

  try {
    const {
      Document,
      Packer,
      Paragraph,
      TextRun,
      HeadingLevel
    } = docx;

    const children = [
      new Paragraph({
        text: title,
        heading: HeadingLevel.TITLE
      }),

      new Paragraph({
        text: "НАВЧАЛЬНА ПРОГРАМА",
        heading: HeadingLevel.HEADING_1
      })
    ];

    const partWasPrinted = {
      intro: false,
      main: false,
      final: false
    };

    sections.forEach(section => {
      if (!partWasPrinted[section.part]) {
        children.push(new Paragraph({
          text: PARTS[section.part].title,
          heading: HeadingLevel.HEADING_1
        }));

        children.push(new Paragraph({
          text: PARTS[section.part].description
        }));

        partWasPrinted[section.part] = true;
      }

      children.push(new Paragraph({
        text: section.title,
        heading: HeadingLevel.HEADING_2
      }));

      section.fields.forEach(field => {
        const value = meta[field[0]];

        if (value === undefined || value === null || value === "") {
          return;
        }

        children.push(new Paragraph({
          children: [
            new TextRun({
              text: field[1] + ": ",
              bold: true
            }),

            new TextRun(String(value))
          ]
        }));
      });
    });

    children.push(new Paragraph({
      text: "ТЕМАТИЧНЕ ПЛАНУВАННЯ",
      heading: HeadingLevel.HEADING_1
    }));

    children.push(new Paragraph({
      text: `Тип планування: ${modeLabel(data.planning.mode)}`
    }));

    data.planning.periods.forEach(period => {
      const expected = getPeriodExpectedHours(period);

      const details = [
        `${period.weeks || "—"} навчальних тижнів`,
        `${period.weeklyHours || "—"} год/тиждень`,
        `періодичність: ${
          period.pattern === "AB"
            ? "тиждень А/Б, початок із " + period.startWeek
            : period.pattern === "custom"
              ? "індивідуальні дати"
              : "щотижня"
        }`,
        `дати: ${period.startDate || "не визначено"} – ${period.endDate || "не визначено"}`,
        `розрахунковий обсяг: ${
          expected === null
            ? "не визначено"
            : formatNumber(expected) + " год."
        }`,
        `години в темах: ${formatNumber(getPeriodPlannedHours(period))} год.`
      ];

      children.push(new Paragraph({
        children: [
          new TextRun({
            text: period.name + ": ",
            bold: true
          }),

          new TextRun(details.join("; "))
        ]
      }));
    });

    children.push(new Paragraph({
      text: "ЗАГАЛЬНИЙ КОНТРОЛЬ ГОДИН",
      heading: HeadingLevel.HEADING_2
    }));

    children.push(new Paragraph({
      text: `Години в паспорті: ${meta.hours || "не вказано"}`
    }));

    children.push(new Paragraph({
      text: `Години тематичного плану: ${formatNumber(getTotalTopicHours())}`
    }));

    if (data.topics.length) {
      children.push(new Paragraph({
        text: "ТЕМАТИЧНИЙ ПЛАН",
        heading: HeadingLevel.HEADING_2
      }));

      data.topics.forEach((topic, index) => {
        const period = getPeriod(topic.periodId);

        children.push(new Paragraph({
          text: `${index + 1}. ${topic.title || "Без назви"}`,
          heading: HeadingLevel.HEADING_3
        }));

        const topicFields = [
          ["Модуль", topic.module],
          ["Період", period?.name || "Не визначено"],
          ["Години", topic.hours === "" ? "не вказано" : topic.hours],
          ["Дата", topic.date],
          ["Тип тижня", topic.weekType ? "Тиждень " + topic.weekType : ""],
          ["Пропонований зміст", topic.content],
          ["Види навчальної діяльності", topic.activity],
          ["Очікувані результати", topic.result],
          ["Засоби навчання / обладнання", topic.equipment]
        ];

        topicFields.forEach(([label, value]) => {
          if (value === "" || value === undefined || value === null) {
            return;
          }

          children.push(new Paragraph({
            children: [
              new TextRun({
                text: label + ": ",
                bold: true
              }),

              new TextRun(String(value))
            ]
          }));
        });
      });
    }

    const docxDocument = new Document({
      sections: [{
        properties: {},
        children
      }]
    });

    const blob = await Packer.toBlob(docxDocument);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;

    link.download =
      (title.replace(/[^\p{L}\p{N}-]+/gu, "-") ||
        "navchalna-programa") + ".docx";

    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    toast("Документ Word сформовано.");

  } catch (error) {
    console.error(error);
    toast("Не вдалося сформувати DOCX. Спробуйте друк у PDF.");
    window.print();
  }
}

/* =========================================================
   15. КНОПКИ ТА ЗАПУСК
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
      "Створити нову програму?\n\nПоточну чернетку буде замінено. Спершу експортуйте резервну копію, якщо вона потрібна."
    )) {
      return;
    }

    data = normalizeData(blank);

    save(false);
    renderSection("passport");
    renderPlanningPanel();
    renderTopics();

    toast("Створено нову порожню програму.");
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
   16. ІНІЦІАЛІЗАЦІЯ
   ========================================================= */

addBackupButtons();
renderSection("passport");
updateProgress();
renderTopics();

console.log("PROG EDU 0.7 запущено.");
