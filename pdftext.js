// Turns one page of pdf.js text items into text. pdf.js only flags some line ends, so lines
// are also split when the baseline (y) moves, and a space is added when two items on a line
// have a visible gap between them.
function pageText(items) {
  let out = "", prev = null;
  for (const t of items) {
    if (typeof t.str !== "string") continue;
    const x = t.transform ? t.transform[4] : 0, y = t.transform ? t.transform[5] : 0, h = t.height || 10;
    if (prev) {
      if (Math.abs(y - prev.y) > Math.max(2, Math.min(h, prev.h) * 0.5)) { if (!out.endsWith("\n")) out += "\n"; }
      else if (!prev.eol && t.str && !/\s$/.test(out) && !/^\s/.test(t.str) && x - prev.end > Math.min(h, prev.h) * 0.15) out += " ";
    }
    out += t.str;
    if (t.hasEOL && !out.endsWith("\n")) out += "\n";
    prev = {y, h, end: x + (t.width || 0), eol: !!t.hasEOL};
  }
  return out.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n");
}
if (typeof module !== "undefined") module.exports = pageText;
