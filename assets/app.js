
"use strict";

/* =========================================================
   PROG EDU 0.2
   Конструктор навчальних програм
   ========================================================= */

const sections = [
  {
    id: "passport",
    title: "Паспорт програми",
    desc: "Основні відомості про навчальний предмет або інтегрований курс.",
    fields: [
      ["title", "Назва навчального предмета / курсу", "text", "Назва курсу", 1],
      ["status", "Статус освітнього компонента", "select", ["Обов’язковий компонент", "Вибірковий профільний компонент", "Вибірковий непрофільний компонент", "Інше"], 0],
      ["form", "Форма компонента", "select", ["Навчальний предмет", "Інтегрований курс", "Міжгалузевий курс", "Практикум", "Інше"], 0],
      ["grades", "Класи", "text", "Наприклад: 10–12 класи", 0],
      ["hours", "Загальний обсяг, годин", "number", "Наприклад: 35", 0],
      ["weekly", "Годин на тиждень", "text", "Наприклад: 1 година на тиждень", 0],
      ["duration", "Тривалість", "select", ["Семестр", "Навчальний рік", "Два роки", "Три роки", "Інше"], 0],
      ["field", "Освітня галузь / галузі", "text", "Укажіть освітню галузь", 0],
      ["authors", "Автори програми", "text", "ПІБ, посада, заклад освіти", 0],
      ["version", "Версія та дата", "text", "Версія і дата", 0],
      ["presentation", "Коротка презентація для учня", "textarea", "Про що курс і чого навчиться учень?", 1]
    ]
  },
  {
    id: "need",
    title: "Обґрунтування та цільова група",
    desc: "Освітня потреба, актуальність та цільова аудиторія.",
    fields: [
      ["need", "Яку потребу або інтерес учнів задовольняє програма?", "textarea", "Опишіть освітню потребу.", 1],
      ["relevance", "Чому ця потреба актуальна?", "textarea", "Поясніть актуальність.", 1],
      ["evidence", "Чим підтверджується освітній запит?", "textarea", "Опитування, аналіз потреб тощо.", 0],
      ["audience", "Для кого призначена програма?", "textarea", "Вік, класи, інтереси.", 1],
      ["prerequisites", "Необхідна попередня підготовка", "textarea", "Стартові вміння учнів.", 0],
      ["trajectory", "Місце в освітній траєкторії", "textarea", "Зв’язок з іншими компонентами.", 0]
    ]
  },
  {
    id: "goal",
    title: "Мета і завдання",
    desc: "Мета, провідні ідеї та завдання програми.",
    fields: [
      ["goal", "Мета програми", "textarea", "Сформулюйте мету програми.", 1],
      ["tasks", "Завдання програми", "textarea", "Перелічіть основні завдання.", 1],
      ["principles", "Принципи та підходи", "textarea", "Компетентнісний, діяльнісний та інші підходи.", 0]
    ]
  },
  {
    id: "results",
    title: "Очікувані результати",
    desc: "Результати, яких мають досягти учні.",
    fields: [
      ["results", "Очікувані результати навчання", "textarea", "Що зможе робити учень?", 1],
      ["competencies", "Ключові компетентності та наскрізні вміння", "textarea", "Опишіть компетентності.", 0],
      ["products", "Учнівські продукти / докази навчання", "textarea", "Проєкти, дослідження, презентації.", 0]
    ]
  },
  {
    id: "assessment",
    title: "Оцінювання",
    desc: "Підходи, критерії та інструменти оцінювання.",
    fields: [
      ["approach", "Підходи до оцінювання", "textarea", "Формувальне, підсумкове оцінювання.", 1],
      ["criteria", "Критерії оцінювання", "textarea", "Ознаки якості виконання.", 1],
      ["tools", "Інструменти оцінювання", "textarea", "Рубрики, чек-листи, портфоліо.", 0],
      ["feedback", "Зворотний зв’язок", "textarea", "Як учень отримує відгук?", 0]
    ]
  },
  {
    id: "content",
    title: "Зміст програми",
    desc: "Модулі, теми та послідовність навчання.",
    fields: [
      ["structure", "Структура / модулі програми", "textarea", "Опишіть структуру програми.", 1],
      ["content", "Зміст навчального матеріалу", "textarea", "Основні змістові лінії та теми.", 1],
      ["hoursBalance", "Розподіл навчального часу", "textarea", "Теорія, практика, проєкти.", 0],
      ["projects", "Практичні та проєктні завдання", "textarea", "Опишіть практичні завдання.", 0]
    ]
  },
  {
    id: "methods",
    title: "Організація навчання",
    desc: "Форми, методи та умови реалізації.",
    fields: [
      ["methods", "Методи та форми навчання", "textarea", "Практикуми, дослідження, проєкти.", 1],
      ["formatLearning", "Форма здобуття освіти", "select", ["Очна", "Змішана", "Дистанційна", "Гнучке поєднання"], 0],
      ["inclusion", "Доступність та інклюзивність", "textarea", "Адаптації та підтримка учнів.", 0],
      ["safety", "Безпека та академічна доброчесність", "textarea", "Правила безпечної роботи.", 0]
    ]
  },
  {
    id: "resources",
    title: "Ресурси та безпека",
    desc: "Матеріально-технічне та інформаційне забезпечення.",
    fields: [
      ["equipment", "Обладнання та матеріально-технічне забезпечення", "textarea", "Кабінети, пристрої, програмне забезпечення.", 1],
      ["sources", "Навчальні та інформаційні ресурси", "textarea", "Підручники, посібники, сайти.", 0],
      ["partners", "Партнери та зовнішні ресурси", "textarea", "Установи, експерти, громада.", 0]
    ]
  },
  {
    id: "management",
    title: "Реалізація і перегляд",
    desc: "Моніторинг, оновлення та схвалення програми.",
    fields: [
      ["monitoring", "Моніторинг якості реалізації", "textarea", "Як аналізуватимуться результати?", 1],
      ["revision", "Порядок перегляду та оновлення", "textarea", "Коли переглядається програма?", 0],
      ["approval", "Схвалення програми", "textarea", "Педагогічна рада, дата, протокол.", 0]
    ]
  }
];

const STORAGE_KEY = "progedu-draft-v1";
const blank = { meta: {}, topics: [] };

let data = loadData();
let current = "passport";
let importCandidates = [];

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved === "object") {
      return {
        meta: saved.meta || {},
        topics: Array.isArray(saved.topics) ? saved.topics : []
      };
    }
  } catch (e) {
    console.warn("Не вдалося прочитати чернетку:", e);
  }
  return JSON.parse(JSON.stringify(blank));
}

function save(show = true) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    const state = $("#saveState");
    if (state) {
      state.textContent = "Збережено локально";
      if (state.previousElementSibling) {
        state.previousElementSibling.style.background = "#26b47a";
      }
    }
    if ($("#sectionStatus")) {
      $("#sectionStatus").textContent = "Зміни збережено";
    }
    updateProgress();
    if (show) toast("Чернетку збережено на цьому пристрої");
  } catch (e) {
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

/* =========================================================
   РОЗДІЛИ ПРОГРАМИ
   ========================================================= */

function renderSection(id) {
  current = id;
  const section = sections.find(item => item.id === id);
  if (!section) return;

  $("#sectionKicker").textContent =
    "РОЗДІЛ " + String(sections.indexOf(section) + 1).padStart(2, "0");

  $("#sectionTitle").textContent = section.title;
  $("#sectionDescription").textContent = section.desc;
  $("#sectionFields").innerHTML = section.fields.map(fieldHtml).join("");

  $$(".section-link").forEach(button => {
    button.classList.toggle("selected", button.dataset.section === id);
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
    });
  });

  $("#nextSection").textContent =
    sections.indexOf(section) === sections.length - 1
      ? "Перейти до перевірки →"
      : "Наступний розділ →";
}

function fieldHtml(field) {
  const [key, label, type, placeholder, full] = field;
  const value = data.meta[key] || "";
  let html = "";

  if (type === "textarea") {
    html = `<textarea id="f-${key}" placeholder="${esc(placeholder)}">${esc(value)}</textarea>`;
  } else if (type === "select") {
    html = `<select id="f-${key}">
      <option value="">Оберіть варіант</option>
      ${placeholder.map(option =>
        `<option value="${esc(option)}" ${value === option ? "selected" : ""}>${esc(option)}</option>`
      ).join("")}
    </select>`;
  } else {
    html = `<input id="f-${key}" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}">`;
  }

  return `<div class="field ${full ? "full" : ""}">
    <label for="f-${key}">${esc(label)}${full ? ' <span style="color:#d45b5b">*</span>' : ""}</label>
    ${html}
  </div>`;
}

function markUnsaved() {
  if ($("#saveState")) $("#saveState").textContent = "Є незбережені зміни";
  if ($("#sectionStatus")) $("#sectionStatus").textContent = "Є незбережені зміни";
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
  if ($("#progressPercent")) $("#progressPercent").textContent = percent + "%";
  if ($("#progressBar")) $("#progressBar").style.width = percent + "%";
  if ($("#qualityPercent")) $("#qualityPercent").textContent = percent + "%";
  if ($("#qualityBar")) $("#qualityBar").style.width = percent + "%";
}

/* =========================================================
   ПЕРЕМИКАННЯ СТОРІНОК
   ========================================================= */

function switchView(view) {
  $$(".view").forEach(element => {
    element.classList.toggle("active", element.id === "view-" + view);
  });

  $$(".nav-item[data-view]").forEach(button => {
    button.classList.toggle("active", button.dataset.view === view);
  });

  const titles = {
    editor: "Конструктор",
    import: "Імпорт документа",
    plan: "Тематичне планування",
    quality: "Перевірка програми"
  };

  if ($("#topTitle")) $("#topTitle").textContent = titles[view] || "PROG EDU";

  if (view === "plan") renderTopics();
  if (view === "quality") renderQuality();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================================
   ТЕМАТИЧНЕ ПЛАНУВАННЯ
   ========================================================= */

function renderTopics() {
  const body = $("#topicsBody");
  if (!body) return;

  body.innerHTML = data.topics.map((topic, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>
        <input data-i="${index}" data-k="title"
          value="${esc(topic.title)}" placeholder="Назва теми">
        <input data-i="${index}" data-k="module"
          value="${esc(topic.module)}" placeholder="Модуль (за потреби)"
          style="margin-top:5px">
      </td>
      <td>
        <input data-i="${index}" data-k="hours" type="number"
          min="0" step="0.5" value="${esc(topic.hours)}" style="width:75px">
      </td>
      <td>
        <textarea data-i="${index}" data-k="activity"
          placeholder="Зміст, діяльність">${esc(topic.activity)}</textarea>
      </td>
      <td>
        <textarea data-i="${index}" data-k="result"
          placeholder="Очікуваний результат">${esc(topic.result)}</textarea>
      </td>
      <td>
        <button class="delete-topic" data-del="${index}" title="Видалити">✕</button>
      </td>
    </tr>
  `).join("");

  if ($("#emptyTopics")) {
    $("#emptyTopics").hidden = data.topics.length > 0;
  }

  body.querySelectorAll("input, textarea").forEach(element => {
    element.addEventListener("input", () => {
      const index = Number(element.dataset.i);
      const key = element.dataset.k;
      if (!data.topics[index]) return;

      data.topics[index][key] =
        key === "hours" ? Number(element.value) : element.value;

      updateTopicTotals();
      markUnsaved();
      save(false);
    });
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
  const hours = data.topics.reduce(
    (sum, topic) => sum + (Number(topic.hours) || 0), 0
  );

  if ($("#plannedHours")) $("#plannedHours").textContent = hours;
  if ($("#topicCount")) $("#topicCount").textContent = data.topics.length;
  if ($("#totalHours")) $("#totalHours").textContent = data.meta.hours || "—";
}

/* =========================================================
   ПЕРЕВІРКА ПРОГРАМИ
   ========================================================= */

function renderQuality() {
  const rows = sections.map(section => {
    const required = section.fields.filter(field => field[4]);
    const filled = required.filter(field =>
      String(data.meta[field[0]] || "").trim()
    ).length;

    const complete = filled === required.length;

    return `<div class="quality-row">
      <span>${esc(section.title)}</span>
      <span class="${complete ? "ok" : ""}">
        ${complete ? "✓ Заповнено" : `Не завершено (${filled}/${required.length})`}
      </span>
    </div>`;
  }).join("");

  const total = sections.filter(section => {
    const required = section.fields.filter(field => field[4]);
    return required.every(field => String(data.meta[field[0]] || "").trim());
  }).length;

  const percent = Math.round(total / sections.length * 100);

  $("#qualityList").innerHTML = rows;
  $("#qualityPercent").textContent = percent + "%";
  $("#qualityBar").style.width = percent + "%";
  updateTopicTotals();
}

/* =========================================================
   ІМПОРТ ДОКУМЕНТІВ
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
  let extracted = "";

  try {
    if (["txt", "md"].includes(extension)) {
      extracted = await file.text();
    } else if (extension === "docx") {
      if (!window.mammoth) {
        throw new Error("Бібліотека DOCX не завантажилася. Перевірте інтернет.");
      }

      const result = await mammoth.extractRawText({
        arrayBuffer: await file.arrayBuffer()
      });

      extracted = result.value;
    } else if (extension === "pdf") {
      if (!window.pdfjsLib) {
        throw new Error("Бібліотека PDF не завантажилася. Перевірте інтернет.");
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

        pages.push(
          `\n\n--- СТОРІНКА ${pageNumber} ---\n` +
          content.items.map(item => item.str).join(" ")
        );
      }

      extracted = pages.join("\n");
    } else {
      throw new Error("Підтримуються PDF, DOCX, TXT і MD.");
    }

    if (!extracted.trim()) {
      throw new Error("У документі не знайдено тексту. Можливо, PDF є сканом.");
    }

    $("#extractedCard").hidden = false;
    $("#importFileName").textContent = file.name;
    $("#importMeta").textContent =
      `${(file.size / 1024).toFixed(1)} КБ · ${extension.toUpperCase()} · ${extracted.length.toLocaleString("uk-UA")} символів`;

    $("#extractedText").value = extracted;

    createImportTools();
    $("#extractedCard").scrollIntoView({ behavior: "smooth" });

    toast("Документ завантажено. Тепер можна проаналізувати його.");
  } catch (error) {
    console.error(error);
    toast(error.message || "Помилка під час імпорту документа.");
  }
}

/* =========================================================
   АНАЛІЗ ДОКУМЕНТА
   Локальний пошук за заголовками та ключовими словами
   ========================================================= */

function createImportTools() {
  let panel = $("#importTools");
  if (panel) return;

  panel = document.createElement("div");
  panel.id = "importTools";
  panel.style.cssText = `
    margin-top:20px;padding:20px;border:1px solid #dce4ef;
    border-radius:14px;background:#f7f9fc;color:#20304a;
  `;

  panel.innerHTML = `
    <h3 style="margin:0 0 8px">Розумний помічник імпорту</h3>
    <p style="margin:0 0 15px;color:#64748b">
      Знайдемо в документі можливі назви, години, мету, результати та інші відомості.
      Перевірте кожен фрагмент перед перенесенням.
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
    patterns: [/назва навчального предмета/i, /назва курсу/i, /навчальна програма\s*[:«"]/i]
  },
  {
    key: "grades",
    label: "Класи",
    patterns: [/(?:для учнів|учні|класи?)\s*(?:[1-9]|1[0-2])\s*(?:[-–—]\s*(?:[1-9]|1[0-2]))?\s*клас/i]
  },
  {
    key: "hours",
    label: "Загальна кількість годин",
    patterns: [/(?:усього|всього|загальна кількість|обсяг)\s*[:—-]?\s*\d+(?:[,.]\d+)?\s*(?:навчальних\s*)?год/i]
  },
  {
    key: "goal",
    label: "Мета програми",
    patterns: [/мета\s+(?:навчальної\s+)?програми/i, /метою\s+(?:курсу|програми)/i]
  },
  {
    key: "tasks",
    label: "Завдання програми",
    patterns: [/завдання\s+(?:програми|курсу|навчання)/i]
  },
  {
    key: "results",
    label: "Очікувані результати",
    patterns: [/очікувані\s+результати/i, /результати\s+навчання/i]
  },
  {
    key: "content",
    label: "Зміст навчального матеріалу",
    patterns: [/зміст\s+(?:навчального\s+матеріалу|програми)/i, /основний\s+зміст/i]
  },
  {
    key: "assessment",
    label: "Оцінювання",
    patterns: [/оцінювання\s+(?:результатів|навчальних)/i, /критерії\s+оцінювання/i]
  },
  {
    key: "competencies",
    label: "Компетентності",
    patterns: [/ключові\s+компетентності/i, /предметні\s+компетентності/i]
  },
  {
    key: "methods",
    label: "Методи та форми навчання",
    patterns: [/методи\s+(?:і|та)\s+форми\s+навчання/i, /форми\s+організації\s+навчання/i]
  },
  {
    key: "sources",
    label: "Навчальні ресурси",
    patterns: [/навчально-методичне\s+забезпечення/i, /навчальні\s+ресурси/i, /рекомендовані\s+джерела/i]
  }
];

function extractBlock(text, patterns) {
  const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);

  for (let i = 0; i < lines.length; i++) {
    if (!patterns.some(pattern => pattern.test(lines[i]))) continue;

    let result = lines[i].replace(/^.*?(?:мета|завдання|результати|зміст|оцінювання|компетентності|ресурси)\s*[:—-]\s*/i, "").trim();

    const collected = [];
    if (result.length > 20) collected.push(result);

    for (let j = i + 1; j < Math.min(i + 5, lines.length); j++) {
      if (lines[j].length < 3) continue;
      if (/^(розділ|тема|модуль|додаток|таблиця)\s*\d*/i.test(lines[j])) break;
      if (fieldKeywords.some(item => item.patterns.some(pattern => pattern.test(lines[j])))) break;
      collected.push(lines[j]);
    }

    const value = collected.join("\n").trim();
    if (value.length > 10) return value.slice(0, 2500);
  }

  return "";
}

function analyzeDocument() {
  const text = $("#extractedText").value;
  if (!text.trim()) {
    toast("Спочатку завантажте документ.");
    return;
  }

  importCandidates = [];

  fieldKeywords.forEach(item => {
    const value = extractBlock(text, item.patterns);
    if (value) {
      importCandidates.push({
        type: "field",
        key: item.key,
        label: item.label,
        value
      });
    }
  });

  // Пошук назви програми
  if (!importCandidates.some(item => item.key === "title")) {
    const titleLine = text.split(/\r?\n/)
      .map(line => line.trim())
      .find(line =>
        line.length > 5 &&
        line.length < 180 &&
        /(навчальна програма|програма курсу|інтегрований курс)/i.test(line)
      );

    if (titleLine) {
      importCandidates.push({
        type: "field",
        key: "title",
        label: "Можлива назва програми",
        value: titleLine
      });
    }
  }

  // Пошук кількості годин
  if (!importCandidates.some(item => item.key === "hours")) {
    const match = text.match(/(?:усього|всього|загальна кількість годин)\s*[:—-]?\s*(\d{1,4})\s*(?:год|годин)/i);
    if (match) {
      importCandidates.push({
        type: "field",
        key: "hours",
        label: "Загальна кількість годин",
        value: match[1]
      });
    }
  }

  // Пошук тем у рядках документа
  const lines = text.split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line.length > 3 && line.length < 250);

  const topicCandidates = [];
  const seen = new Set();

  lines.forEach(line => {
    const match = line.match(
      /^(?:(?:тема|модуль)\s*)?(\d{1,2})[.)]\s+(.+?)(?:\s+(\d{1,3})\s*(?:год|години|годин))?$/i
    );

    if (match) {
      const title = match[2].trim();
      const hours = Number(match[3]) || 0;

      if (title.length > 4 && !seen.has(title.toLowerCase())) {
        seen.add(title.toLowerCase());
        topicCandidates.push({
          type: "topic",
          label: `Тема ${topicCandidates.length + 1}`,
          title,
          hours
        });
      }
    }
  });

  if (topicCandidates.length) {
    importCandidates.push(...topicCandidates.slice(0, 100));
  }

  renderAnalysisResults();
}

function renderAnalysisResults() {
  const container = $("#analysisResults");

  if (!importCandidates.length) {
    container.innerHTML = `
      <div style="padding:15px;background:#fff;border-radius:10px">
        Не вдалося автоматично знайти структуровані фрагменти.
        Ви можете скористатися повним текстом документа вище та перенести
        потрібні відомості вручну.
      </div>`;
    return;
  }

  const fields = importCandidates.filter(item => item.type === "field");
  const topics = importCandidates.filter(item => item.type === "topic");

  let html = `
    <div style="font-weight:700;margin-bottom:10px">
      Знайдено фрагментів: ${importCandidates.length}
    </div>
    <div style="font-size:13px;color:#64748b;margin-bottom:12px">
      Позначте ті дані, які хочете перенести до програми.
    </div>
  `;

  if (fields.length) {
    html += `<h4 style="margin:16px 0 8px">Відомості про програму</h4>`;

    fields.forEach((item, index) => {
      html += `
        <div style="background:#fff;border:1px solid #dce4ef;border-radius:9px;padding:12px;margin-bottom:9px">
          <label style="display:flex;gap:9px;align-items:center;font-weight:700">
            <input type="checkbox" class="import-check" data-index="${importCandidates.indexOf(item)}" checked>
            ${esc(item.label)}
          </label>
          <textarea class="import-value" data-index="${importCandidates.indexOf(item)}"
            style="width:100%;margin-top:8px;min-height:75px">${esc(item.value)}</textarea>
        </div>`;
    });
  }

  if (topics.length) {
    html += `<h4 style="margin:18px 0 8px">Можливі теми тематичного планування</h4>`;

    topics.forEach(item => {
      html += `
        <div style="background:#fff;border:1px solid #dce4ef;border-radius:9px;padding:10px;margin-bottom:7px">
          <label style="display:flex;gap:9px;align-items:center">
            <input type="checkbox" class="import-check" data-index="${importCandidates.indexOf(item)}" checked>
            <span>${esc(item.title)}</span>
            <span style="margin-left:auto;color:#64748b">${item.hours ? item.hours + " год." : "години не визначено"}</span>
          </label>
        </div>`;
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
    </div>
    <p style="font-size:12px;color:#64748b;margin-top:10px">
      Перенесені дані можна буде редагувати у відповідних розділах.
      Перевірте їх перед використанням.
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

  $("#applyImport").addEventListener("click", applyImport);
  $("#selectAllImport").addEventListener("click", () => {
    $$(".import-check").forEach(checkbox => {
      checkbox.checked = true;
    });
  });
}

function applyImport() {
  const selected = $$(".import-check:checked")
    .map(checkbox => importCandidates[Number(checkbox.dataset.index)])
    .filter(Boolean);

  if (!selected.length) {
    toast("Не вибрано жодного фрагмента.");
    return;
  }

  let fieldsCount = 0;
  let topicsCount = 0;

  selected.forEach(item => {
    if (item.type === "field") {
      const value = String(item.value || "").trim();
      if (!value) return;

      const existing = String(data.meta[item.key] || "").trim();

      if (existing) {
        const replace = confirm(
          `Поле «${item.label}» уже заповнене.\n\n` +
          `Натисніть OK, щоб замінити його імпортованим текстом.\n` +
          `Натисніть Скасувати, щоб залишити старий текст.`
        );
        if (!replace) return;
      }

      data.meta[item.key] = value;
      fieldsCount++;
    }

    if (item.type === "topic") {
      data.topics.push({
        module: "",
        title: item.title,
        hours: item.hours || 0,
        activity: "",
        result: ""
      });
      topicsCount++;
    }
  });

  save(false);
  renderSection(current);
  renderTopics();
  updateProgress();

  toast(`Перенесено: ${fieldsCount} фрагментів, тем: ${topicsCount}.`);

  if (confirm("Перейти до тематичного планування?")) {
    switchView("plan");
  } else {
    switchView("editor");
  }
}

/* =========================================================
   РЕЗЕРВНЕ КОПІЮВАННЯ ТА ВІДНОВЛЕННЯ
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
    version: "0.2",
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

  URL.revokeObjectURL(url);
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
      throw new Error("Файл не схожий на резервну копію PROG EDU.");
    }

    if (!confirm(
      "Відновити програму з файлу?\n\n" +
      "Поточні дані буде замінено. Якщо вони потрібні, спочатку створіть резервну копію."
    )) return;

    data = {
      meta: restored.meta,
      topics: restored.topics
    };

    save(false);
    renderSection("passport");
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
   ЕКСПОРТ DOCX
   ========================================================= */

$("#exportBtn").addEventListener("click", exportDoc);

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
      Document, Packer, Paragraph, TextRun, HeadingLevel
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

    sections.forEach(section => {
      children.push(new Paragraph({
        text: section.title,
        heading: HeadingLevel.HEADING_1
      }));

      section.fields.forEach(field => {
        const value = meta[field[0]];
        if (!value) return;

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

    if (data.topics.length) {
      children.push(new Paragraph({
        text: "КАЛЕНДАРНО-ТЕМАТИЧНЕ ПЛАНУВАННЯ",
        heading: HeadingLevel.HEADING_1
      }));

      data.topics.forEach((topic, index) => {
        const text =
          `${index + 1}. ` +
          `${topic.module ? topic.module + " — " : ""}` +
          `${topic.title || "Без назви"} ` +
          `(${topic.hours || 0} год.)` +
          `${topic.activity ? " — " + topic.activity : ""}` +
          `${topic.result ? " Результат: " + topic.result : ""}`;

        children.push(new Paragraph({ text }));
      });
    }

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
    link.download =
      (title.replace(/[^\p{L}\p{N}-]+/gu, "-") || "navchalna-programa") +
      ".docx";

    link.click();
    URL.revokeObjectURL(url);

    toast("Документ Word сформовано.");
  } catch (error) {
    console.error(error);
    toast("Не вдалося сформувати DOCX. Спробуйте друк у PDF.");
    window.print();
  }
}

/* =========================================================
   КНОПКИ ТА ЗАПУСК
   ========================================================= */

$$(".nav-item[data-view]").forEach(button => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

$$(".section-link").forEach(button => {
  button.addEventListener("click", () => renderSection(button.dataset.section));
});

$("#saveBtn").addEventListener("click", () => save());

$("#newProgram").addEventListener("click", () => {
  if (!confirm(
    "Створити нову програму?\n\n" +
    "Поточну чернетку буде замінено. Спершу експортуйте резервну копію, якщо вона потрібна."
  )) return;

  data = JSON.parse(JSON.stringify(blank));
  save(false);
  renderSection("passport");
  renderTopics();
  toast("Створено нову порожню програму.");
});

$("#nextSection").addEventListener("click", () => {
  const index = sections.findIndex(section => section.id === current);

  if (index < sections.length - 1) {
    renderSection(sections[index + 1].id);
  } else {
    switchView("quality");
  }
});

$("#addTopic").addEventListener("click", () => {
  data.topics.push({
    module: "",
    title: "",
    hours: 1,
    activity: "",
    result: ""
  });

  renderTopics();
  save(false);
});

// Ініціалізація
addBackupButtons();
renderSection("passport");
updateProgress();
renderTopics();

console.log("PROG EDU 0.2 запущено успішно.");
