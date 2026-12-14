// Returns rows with duplicates removed. A row's key is the chosen columns' values,
// trimmed and lower-cased when loose is true. Rows whose key columns are all empty are kept.
// With last true the final copy of each duplicate is kept instead of the first; order is preserved.
function dedupeRows(rows, cols, loose, last) {
  if (last) return dedupeRows(rows.slice().reverse(), cols, loose, false).reverse();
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
// Files saved by older Excel versions are often Windows-1252, not UTF-8; reading those as UTF-8 turns accents into garbage.
function decodeText(buf) {
  try { return new TextDecoder("utf-8", {fatal: true}).decode(buf); }
  catch { return new TextDecoder("windows-1252").decode(buf); }
}
// Excel can write a first line like "sep=;" telling it the delimiter; it is not data and would become the header.
function stripSep(text) { const m = /^sep=(.)\r?\n/i.exec(text); return m ? {text: text.slice(m[0].length), delimiter: m[1]} : {text, delimiter: ""}; }
// Keep the delimiter the file came with (comma, semicolon, tab or pipe); anything else falls back to comma.
function outDelimiter(d) { return d === "\t" || d === ";" || d === "|" ? d : ","; }
if (typeof module !== "undefined") { module.exports = dedupeRows; module.exports.csvText = csvText; module.exports.decodeText = decodeText; module.exports.stripSep = stripSep; module.exports.outDelimiter = outDelimiter; }
