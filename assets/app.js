const sections = [
 {id:"passport",title:"Паспорт програми",desc:"Основні відомості про навчальний предмет або інтегрований курс.",fields:[
  ["title","Назва навчального предмета / курсу","text","Наприклад: Штучний інтелект і суспільство",1],
  ["status","Статус освітнього компонента","select",["Обов’язковий компонент","Вибірковий профільний компонент","Вибірковий непрофільний компонент","Інше"],0],
  ["form","Форма компонента","select",["Навчальний предмет","Інтегрований курс","Міжгалузевий курс","Практикум","Інше"],0],
  ["grades","Класи","text","Наприклад: 10–12 класи",0],
  ["hours","Загальний обсяг, годин","number","Наприклад: 35",0],
  ["weekly","Годин на тиждень","text","Наприклад: 1 година на тиждень",0],
  ["duration","Тривалість","select",["Семестр","Навчальний рік","Два роки","Три роки","Інше"],0],
  ["field","Освітня галузь / галузі","text","Укажіть основну та дотичні галузі",0],
  ["authors","Автори програми","text","ПІБ, посада, заклад освіти",0],
  ["version","Версія та дата","text","Наприклад: 1.0 · грудень 2026",0],
  ["presentation","Коротка презентація для учня","textarea","Про що курс, чого навчиться учень, який продукт створить і кому це буде корисно.",1]
 ]},
 {id:"need",title:"Обґрунтування та цільова група",desc:"Освітня потреба, актуальність, цільова аудиторія та місце програми в освітній траєкторії.",fields:[
  ["need","Яку потребу або інтерес учнів задовольняє програма?","textarea","Опишіть проблему, інтерес або запит учнів.",1],
  ["relevance","Чому ця потреба не задовольняється повністю іншими компонентами?","textarea","Поясніть актуальність і відсутність дублювання.",1],
  ["evidence","Чим підтверджується освітній запит?","textarea","Опитування, консультації, аналіз потреб, запит партнерів.",0],
  ["audience","Для кого призначена програма?","textarea","Вік, класи, інтереси, попередня підготовка.",1],
  ["prerequisites","Необхідна попередня підготовка","textarea","Стартові вміння та способи підтримки учнів.",0],
  ["trajectory","Місце в освітній траєкторії","textarea","Що передує програмі та що вона продовжує.",0]
 ]},
 {id:"goal",title:"Мета і завдання",desc:"Мета, провідні ідеї та завдання програми.",fields:[
  ["goal","Мета програми","textarea","Сформулюйте очікувану зміну в знаннях, уміннях і досвіді учнів.",1],
  ["tasks","Завдання програми","textarea","Перелічіть основні навчальні, практичні, дослідницькі та ціннісні завдання.",1],
  ["principles","Принципи та підходи","textarea","Компетентнісний, діяльнісний, практико-орієнтований та інші підходи.",0]
 ]},
 {id:"results",title:"Очікувані результати",desc:"Конкретні результати, яких мають досягти учні після опанування програми.",fields:[
  ["results","Очікувані результати навчання","textarea","Формулюйте через дію учня: пояснює, аналізує, створює, застосовує, оцінює. За потреби зазначайте коди/індекси стандарту.",1],
  ["competencies","Ключові компетентності та наскрізні вміння","textarea","Укажіть, як програма розвиває компетентності й наскрізні вміння.",0],
  ["products","Учнівські продукти / докази навчання","textarea","Проєкти, дослідження, презентації, моделі, практичні роботи тощо.",0]
 ]},
 {id:"assessment",title:"Оцінювання",desc:"Підходи, критерії та інструменти оцінювання результатів навчання.",fields:[
  ["approach","Підходи до оцінювання","textarea","Формувальне, підсумкове, самооцінювання, взаємооцінювання.",1],
  ["criteria","Критерії оцінювання","textarea","Опишіть зрозумілі учням ознаки якості виконання.",1],
  ["tools","Інструменти оцінювання","textarea","Рубрики, чек-листи, портфоліо, тестування, захист проєкту тощо.",0],
  ["feedback","Зворотний зв’язок","textarea","Як учень отримує відгук і можливість доопрацювати результат.",0]
 ]},
 {id:"content",title:"Зміст програми",desc:"Модулі, теми, послідовність навчання та розподіл годин.",fields:[
  ["structure","Структура / модулі програми","textarea","Опишіть логіку побудови модулів і послідовність їх вивчення.",1],
  ["content","Зміст навчального матеріалу","textarea","Коротко опишіть основні змістові лінії та теми.",1],
  ["hoursBalance","Розподіл навчального часу","textarea","Укажіть співвідношення теорії, практики, проєктної та самостійної роботи.",0],
  ["projects","Практичні та проєктні завдання","textarea","Опишіть автентичні завдання та учнівські продукти.",0]
 ]},
 {id:"methods",title:"Організація навчання",desc:"Форми, методи, види діяльності та умови реалізації.",fields:[
  ["methods","Методи та форми навчання","textarea","Практикуми, дослідження, дискусії, проєкти, індивідуальна та групова робота.",1],
  ["formatLearning","Форма здобуття освіти","select",["Очна","Змішана","Дистанційна","Гнучке поєднання"],0],
  ["inclusion","Доступність та інклюзивність","textarea","Адаптації, універсальний дизайн навчання, підтримка учнів з ООП.",0],
  ["safety","Безпека та академічна доброчесність","textarea","Правила безпечної роботи, цифрова безпека, доброчесність.",0]
 ]},
 {id:"resources",title:"Ресурси та безпека",desc:"Матеріально-технічне, інформаційне та кадрове забезпечення.",fields:[
  ["equipment","Обладнання та матеріально-технічне забезпечення","textarea","Кабінети, пристрої, програмне забезпечення, матеріали.",1],
  ["sources","Навчальні та інформаційні ресурси","textarea","Підручники, посібники, сайти, відкриті освітні ресурси.",0],
  ["partners","Партнери та зовнішні ресурси","textarea","За потреби: установи, експерти, громада, заклади освіти.",0]
 ]},
 {id:"management",title:"Реалізація і перегляд",desc:"Моніторинг, контрольні точки, порядок внесення змін і схвалення програми.",fields:[
  ["monitoring","Моніторинг якості реалізації","textarea","Як аналізуватимуться результати, відгуки учнів і вчителів.",1],
  ["revision","Порядок перегляду та оновлення","textarea","Коли й за яких умов програма переглядається.",0],
  ["approval","Схвалення програми","textarea","Педагогічна рада, дата, номер протоколу (за наявності).",0]
 ]}
];
const blank = {meta:{},topics:[]}; let data=loadData(); let current="passport";
const $=s=>document.querySelector(s); const $$=s=>[...document.querySelectorAll(s)];
function loadData(){try{return JSON.parse(localStorage.getItem("progedu-draft-v1"))||structuredClone(blank)}catch(e){return JSON.parse(JSON.stringify(blank))}}
function save(show=true){localStorage.setItem("progedu-draft-v1",JSON.stringify(data));$("#saveState").textContent="Збережено локально";$("#saveState").previousElementSibling.style.background="#26b47a";if(show)toast("Чернетку збережено на цьому пристрої");updateProgress()}
function toast(t){let el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderSection(id){current=id;let s=sections.find(x=>x.id===id);$("#sectionKicker").textContent="РОЗДІЛ "+String(sections.indexOf(s)+1).padStart(2,"0");$("#sectionTitle").textContent=s.title;$("#sectionDescription").textContent=s.desc;$("#sectionFields").innerHTML=s.fields.map(f=>fieldHtml(f)).join("");$$(".section-link").forEach(b=>b.classList.toggle("selected",b.dataset.section===id));s.fields.forEach(f=>{let el=document.getElementById("f-"+f[0]);if(el)el.addEventListener("input",()=>{data.meta[f[0]]=el.value;updateProgress();$("#sectionStatus").textContent="Є незбережені зміни";$("#saveState").textContent="Є незбережені зміни"})});$("#nextSection").textContent=sections.indexOf(s)===sections.length-1?"Перейти до перевірки →":"Наступний розділ →"}
function fieldHtml(f){let [key,label,type,placeholder,full]=f,val=data.meta[key]||"";let html="";if(type==="textarea")html=`<textarea id="f-${key}" placeholder="${esc(placeholder)}">${esc(val)}</textarea>`;else if(type==="select")html=`<select id="f-${key}"><option value="">Оберіть варіант</option>${placeholder.map(x=>`<option ${val===x?"selected":""}>${esc(x)}</option>`).join("")}</select>`;else html=`<input id="f-${key}" type="${type}" value="${esc(val)}" placeholder="${esc(placeholder)}">`;return `<div class="field ${full?"full":""}"><label for="f-${key}">${esc(label)}${full?' <span style="color:#d45b5b">*</span>':''}</label>${html}</div>`}
function updateProgress(){let count=sections.filter(s=>s.fields.some(f=>f[4]&&String(data.meta[f[0]]||"").trim().length>0)).length;let pct=Math.round(count/sections.length*100);$("#progressText").textContent=`Заповнено ${count} із ${sections.length} основних розділів` ;$("#progressPercent").textContent=pct+"%";$("#progressBar").style.width=pct+"%";if($("#qualityPercent")){$("#qualityPercent").textContent=pct+"%";$("#qualityBar").style.width=pct+"%"}}
function switchView(v){$$(".view").forEach(x=>x.classList.toggle("active",x.id==="view-"+v));$$(".nav-item[data-view]").forEach(x=>x.classList.toggle("active",x.dataset.view===v));$("#topTitle").textContent=({editor:"Конструктор",import:"Імпорт документа",plan:"Тематичне планування",quality:"Перевірка програми"})[v];if(v==="plan")renderTopics();if(v==="quality")renderQuality();window.scrollTo(0,0)}
$$(".nav-item[data-view]").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.view)));$$(".section-link").forEach(b=>b.addEventListener("click",()=>renderSection(b.dataset.section)));
$("#saveBtn").addEventListener("click",()=>save());$("#newProgram").addEventListener("click",()=>{if(confirm("Створити нову програму? Поточна чернетка буде замінена. Спершу експортуйте її резервну копію, якщо вона потрібна.")){data=JSON.parse(JSON.stringify(blank));save(false);renderSection("passport");toast("Створено нову порожню програму")}})
$("#nextSection").addEventListener("click",()=>{let i=sections.findIndex(s=>s.id===current);if(i<sections.length-1)renderSection(sections[i+1].id);else switchView("quality")});
$("#addTopic").addEventListener("click",()=>{data.topics.push({module:"",title:"",hours:1,activity:"",result:""});renderTopics();save(false)});
function renderTopics(){let body=$("#topicsBody");body.innerHTML=data.topics.map((t,i)=>`<tr><td>${i+1}</td><td><input data-i="${i}" data-k="title" value="${esc(t.title)}" placeholder="Назва теми"><input data-i="${i}" data-k="module" value="${esc(t.module)}" placeholder="Модуль (за потреби)" style="margin-top:5px"></td><td><input data-i="${i}" data-k="hours" type="number" min="0" step="0.5" value="${esc(t.hours)}" style="width:75px"></td><td><textarea data-i="${i}" data-k="activity" placeholder="Зміст, діяльність">${esc(t.activity)}</textarea></td><td><textarea data-i="${i}" data-k="result" placeholder="Очікуваний результат">${esc(t.result)}</textarea></td><td><button class="delete-topic" data-del="${i}" title="Видалити">✕</button></td></tr>`).join("");$("#emptyTopics").hidden=data.topics.length>0;body.querySelectorAll("input,textarea").forEach(el=>el.addEventListener("input",()=>{data.topics[+el.dataset.i][el.dataset.k]=el.dataset.k==="hours"?Number(el.value):el.value;updateTopicTotals();save(false)}));body.querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click",()=>{data.topics.splice(+b.dataset.del,1);renderTopics();save(false)}));updateTopicTotals()}
function updateTopicTotals(){let n=data.topics.reduce((a,t)=>a+(Number(t.hours)||0),0);$("#plannedHours").textContent=n;$("#topicCount").textContent=data.topics.length;$("#totalHours").textContent=data.meta.hours||"—"}
function renderQuality(){let rows=sections.map(s=>{let filled=s.fields.filter(f=>f[4]&&String(data.meta[f[0]]||"").trim()).length;let needed=s.fields.filter(f=>f[4]).length;let ok=filled===needed;return `<div class="quality-row"><span>${esc(s.title)}</span><span class="${ok?"ok":""}">${ok?"✓ Заповнено":"Не завершено ("+filled+"/"+needed+")"}</span></div>`}).join("");let total=sections.filter(s=>s.fields.filter(f=>f[4]&&String(data.meta[f[0]]||"").trim()).length===s.fields.filter(f=>f[4]).length).length;$("#qualityList").innerHTML=rows;$("#qualityPercent").textContent=Math.round(total/sections.length*100)+"%";$("#qualityBar").style.width=Math.round(total/sections.length*100)+"%";updateTopicTotals()}
$("#fileInput").addEventListener("change",e=>{if(e.target.files[0])handleFile(e.target.files[0])});
const dz=$("#dropZone");dz.addEventListener("dragover",e=>{e.preventDefault();dz.classList.add("dragover")});dz.addEventListener("dragleave",()=>dz.classList.remove("dragover"));dz.addEventListener("drop",e=>{e.preventDefault();dz.classList.remove("dragover");if(e.dataTransfer.files[0])handleFile(e.dataTransfer.files[0])});
async function handleFile(file){let ext=file.name.split(".").pop().toLowerCase(),text="";try{if(ext==="txt"||ext==="md")text=await file.text();else if(ext==="docx"){if(!window.mammoth)throw Error("Не завантажилася бібліотека DOCX. Перевірте підключення до інтернету.");let r=await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()});text=r.value}else if(ext==="pdf"){if(!window.pdfjsLib)throw Error("Не завантажилася бібліотека PDF.js. Перевірте підключення до інтернету.");pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";let pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;let parts=[];for(let p=1;p<=pdf.numPages;p++){let page=await pdf.getPage(p),content=await page.getTextContent();parts.push(`\n\n--- СТОРІНКА ${p} ---\n`+content.items.map(x=>x.str).join(" "))}text=parts.join("\n")}else throw Error("Підтримуються PDF, DOCX, TXT і MD.")}catch(err){toast(err.message);return}$("#extractedCard").hidden=false;$("#importFileName").textContent=file.name;$("#importMeta").textContent=`${(file.size/1024).toFixed(1)} КБ · ${ext.toUpperCase()} · ${text.length.toLocaleString("uk-UA")} символів`;$("#extractedText").value=text;$("#extractedCard").scrollIntoView({behavior:"smooth"});toast("Текст документа імпортовано")}
$("#copyExtracted").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("#extractedText").value);toast("Текст скопійовано")}catch(e){$("#extractedText").select();document.execCommand("copy");toast("Текст скопійовано")}});
$("#exportBtn").addEventListener("click",exportDoc);async function exportDoc(){save(false);let meta=data.meta;let title=meta.title||"Навчальна програма";if(!window.docx){window.print();return}try{const {Document,Packer,Paragraph,TextRun,HeadingLevel,Table,TableRow,TableCell,WidthType}=docx;let children=[new Paragraph({text:title,heading:HeadingLevel.TITLE}),new Paragraph({text:"Навчальна програма",heading:HeadingLevel.HEADING_1})];sections.forEach(s=>{children.push(new Paragraph({text:s.title,heading:HeadingLevel.HEADING_1}));s.fields.forEach(f=>{let v=meta[f[0]];if(v)children.push(new Paragraph({children:[new TextRun({text:f[1]+": ",bold:true}),new TextRun(String(v))]}))})});if(data.topics.length){children.push(new Paragraph({text:"Календарно-тематичне планування",heading:HeadingLevel.HEADING_1}));data.topics.forEach((t,i)=>children.push(new Paragraph({text:`${i+1}. ${t.module? t.module+" — ":""}${t.title} (${t.hours} год.)${t.activity?" — "+t.activity:""}${t.result?" Результат: "+t.result:""}`})))}let doc=new Document({sections:[{properties:{},children}]});let blob=await Packer.toBlob(doc);let a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=(title.replace(/[^\p{L}\p{N}-]+/gu,"-").replace(/^-|-$/g,"")||"navchalna-programa")+".docx";a.click();URL.revokeObjectURL(a.href);toast("Документ Word сформовано")}catch(e){console.error(e);toast("Не вдалося сформувати DOCX. Спробуйте друк у PDF.");window.print()}}
renderSection("passport");updateProgress();renderTopics();
