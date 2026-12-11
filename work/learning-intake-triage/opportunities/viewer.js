"use strict";

const sheetTabs = document.querySelector("#sheet-tabs");
const search = document.querySelector("#opportunity-search");
const count = document.querySelector("#opportunity-count");
const scrollArea = document.querySelector("#opportunity-scroll");
const table = document.querySelector("#opportunity-table");
const legend = document.querySelector("#opportunity-legend");
const compactHeaders = new Set(["Impact", "Now / Next / Later", "Bucket", "Current Tech?"]);
let selected = 0;

const buttons = opportunitySheets.map((sheet, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = sheet.name;
  button.addEventListener("click", () => {
    if (selected === index) return;
    selected = index;
    search.value = "";
    scrollArea.scrollTop = 0;
    scrollArea.scrollLeft = 0;
    renderSheet();
  });
  sheetTabs.append(button);
  return button;
});

function renderSheet() {
  const sheet = opportunitySheets[selected];
  const query = search.value.trim().toLocaleLowerCase();
  const rows = sheet.rows.filter(row =>
    row.some(value => value.toLocaleLowerCase().includes(query))
  );

  buttons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === selected)));
  count.textContent = rows.length === 1 ? "1 opportunity" : `${rows.length} opportunities`;
  table.setAttribute("aria-label", sheet.name);
  table.replaceChildren();

  const header = table.createTHead().insertRow();
  sheet.headers.forEach(label => {
    const item = document.createElement("th");
    item.scope = "col";
    item.textContent = label;
    if (compactHeaders.has(label)) item.classList.add("compact");
    header.append(item);
  });

  const body = table.createTBody();
  for (const values of rows) {
    const row = body.insertRow();
    values.forEach((value, index) => {
      const item = document.createElement(index === 0 ? "th" : "td");
      if (index === 0) item.scope = "row";
      if (compactHeaders.has(sheet.headers[index])) item.classList.add("compact");
      item.textContent = value;
      row.append(item);
    });
  }
  if (rows.length === 0) {
    const cell = body.insertRow().insertCell();
    cell.textContent = "No opportunities match this search.";
    cell.colSpan = sheet.headers.length;
  }

  legend.replaceChildren();
  let definitions;
  for (const [label, definition] of sheet.legend) {
    if (label && definition) {
      if (!definitions) {
        definitions = document.createElement("dl");
        legend.append(definitions);
      }
      const term = document.createElement("dt");
      term.textContent = label;
      const description = document.createElement("dd");
      description.textContent = definition;
      definitions.append(term, description);
    } else if (label || definition) {
      definitions = undefined;
      const text = document.createElement("p");
      text.textContent = label || definition;
      legend.append(text);
    }
  }
}

search.addEventListener("input", renderSheet);
renderSheet();
