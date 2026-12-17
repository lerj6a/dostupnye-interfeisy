"use strict";

// Content previews for the standalone build; real article routes can replace these.
const entries = {
  "Основы цифровой доступности": "Что такое цифровая доступность, какие барьеры встречаются в интерфейсах и как доступность связана с удобством использования.",
  "Цифровая среда": "Как люди с разными особенностями пользуются сайтами и приложениями, где возникают барьеры и как помогают вспомогательные технологии.",
  "Международные стандарты": "Как устроены рекомендации WCAG и чем отличаются уровни соответствия A, AA и AAA.",
  "Законодательство РФ": "Какие российские документы описывают цифровую доступность и как отличать стандарт от обязательного требования.",
  "Цвет и контрастность": "Не передавайте смысл только цветом. Например, дополните цветную рамку поля текстом ошибки: так видно не только то, что есть ошибка, но и как её исправить.",
  "Типографика": "Выбирайте разборчивый шрифт и проверяйте, не пропадает ли текст при увеличении масштаба или изменении межстрочного интервала.",
  "Структура": "Организуйте материал с помощью заголовков и обозначайте основные области страницы, чтобы их легко было найти.",
  "Компоненты": "Подписывайте кнопки и поля так, чтобы было понятно, что они делают. Проверяйте состояния ошибки, фокуса и отключения.",
  "Взаимодействие": "Пройдите сценарий без мыши: Tab и Shift+Tab перемещают фокус, а его положение должно оставаться видимым.",
  "Контент": "Давайте изображениям текстовые описания, если они несут смысл. Текст ссылки должен объяснять, куда она ведёт.",
  "Двигательные особенности": "Проверьте, можно ли завершить основной сценарий без точных движений мышью: например, выбрать элемент или заполнить форму с клавиатуры.",
  "Рекомендации WCAG": "WCAG группирует требования вокруг четырёх принципов: воспринимаемости, управляемости, понятности и надёжности.",
  "Цифровая доступность": "Доступность помогает людям с разными возможностями воспринимать информацию и самостоятельно пользоваться цифровыми продуктами.",
};
const related = {"Цвет и контрастность":"контраст цвет", "Компоненты":"кнопки формы", "Взаимодействие":"фокус клавиатура формы", "Основы цифровой доступности":"чек-листы", "Рекомендации WCAG":"чек-листы"};
const dialog = document.querySelector("#reading");
let trigger;
function openTopic(key, origin) {
  if (!Object.hasOwn(entries,key)) return;
  document.querySelector("#dialog-title").textContent=key;
  document.querySelector("#dialog-text").textContent=entries[key];
  trigger=origin;
  dialog.showModal();
}
document.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("close",()=>trigger?.focus());
const search = document.querySelector("#site-search");
const results = document.querySelector("#search-results");
function searchTopics() {
  const q = search.value.toLowerCase().trim();
  results.replaceChildren();
  results.hidden = !q;
  if (!q) return;
  const found = Object.entries(entries).filter(([title, body])=>[title,body,related[title]??""].join(" ").toLowerCase().includes(q));
  const summary = document.createElement("p");
  summary.textContent = found.length ? "Результатов: "+found.length : "Ничего не найдено. Попробуйте другой запрос.";
  results.append(summary);
  if (!found.length) return;
  const list=document.createElement("ul");
  for (const [title] of found) {
    const row=document.createElement("li"), button=document.createElement("button");
    button.type="button"; button.textContent=title; button.dataset.topic=title;
    row.append(button); list.append(row);
  }
  results.append(list);
}
search.addEventListener("input", searchTopics);
search.addEventListener("keydown",ev=>{
  if(ev.key==="Escape" && search.value){search.value="";searchTopics();}
});
document.addEventListener("click", ev=>{
  const control=ev.target.closest("[data-topic],[data-query]");
  if (!control) return;
  if (control.dataset.topic) openTopic(control.dataset.topic,control);
  else {search.value=control.dataset.query;searchTopics();search.focus();}
});
document.querySelector("#signup-form").addEventListener("submit",ev=>{
  ev.preventDefault();
  document.querySelector("#signup-status").textContent="Подписка пока не подключена. Адрес не отправлен.";
});
const theme=document.querySelector("#theme");
function applyTheme(on) {
  document.documentElement.dataset.theme=on?"dark":"light";
  theme.setAttribute("aria-pressed",String(on));
}
try { applyTheme(localStorage.getItem("dostupnye-theme")==="dark"); } catch {}
theme.addEventListener("click",()=>{
  const on=theme.getAttribute("aria-pressed")!=="true";
  applyTheme(on);
  try {localStorage.setItem("dostupnye-theme",on?"dark":"light");} catch {}
});
const adapt = () => {
  const w = document.documentElement.clientWidth;
  document.documentElement.style.setProperty("--desktop-scale",Math.min(w/1440,1));
  document.documentElement.style.setProperty("--laptop-scale",Math.min(Math.max(w/1150,.38),.91));
};
adapt();
window.addEventListener("resize",adapt,{passive:true});
