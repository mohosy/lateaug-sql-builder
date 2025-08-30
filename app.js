const ui = document.getElementById("ui");
const out = document.getElementById("out");

ui.innerHTML =
  '<input id="table" value="tasks" />' +
  '<textarea id="cols">id,name,status,priority</textarea>' +
  '<input id="where" value="status = \"open\"" />' +
  '<input id="order" value="priority DESC" />' +
  '<button id="build">Build SQL</button>';

function sanitizeIdentifier(id) {
  return id.replace(/[^a-zA-Z0-9_]/g, "");
}

function run() {
  const table = sanitizeIdentifier(document.getElementById("table").value || "table_name");
  const cols = document
    .getElementById("cols")
    .value.split(",")
    .map((c) => sanitizeIdentifier(c.trim()))
    .filter(Boolean);
  const where = document.getElementById("where").value.trim();
  const order = document.getElementById("order").value.trim();

  const selectCols = cols.length ? cols.join(", ") : "*";
  let sql = `SELECT ${selectCols}\nFROM ${table}`;
  if (where) sql += `\nWHERE ${where}`;
  if (order) sql += `\nORDER BY ${order}`;
  sql += ";";

  out.textContent = sql;
}

ui.addEventListener("click", (e) => {
  if (e.target.id === "build") run();
});

run();
