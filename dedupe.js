// Returns rows with duplicates removed. A row's key is the chosen columns' values,
// trimmed and lower-cased when loose is true. Rows whose key columns are all empty are kept.
function dedupeRows(rows, cols, loose) {
  const seen = new Set(), out = [];
  for (const r of rows) {
    const vals = cols.map(c => { const v = String(r[c] ?? ""); return loose ? v.normalize("NFC").replace(/\s+/g, " ").trim().toLowerCase() : v; });
    if (vals.every(v => v === "")) { out.push(r); continue; }
    const k = JSON.stringify(vals);
    if (!seen.has(k)) { seen.add(k); out.push(r); }
  }
  return out;
}
// Excel mis-reads UTF-8 CSV without a BOM, garbling accents; add one only when needed.
function csvText(text) { return /[^\x00-\x7f]/.test(text) ? "\ufeff" + text : text; }
if (typeof module !== "undefined") { module.exports = dedupeRows; module.exports.csvText = csvText; }
