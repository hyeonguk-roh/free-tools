const d = require("./dedupe.js"), assert = require("assert");
const rows = [{e:"A@x.com",n:"1"},{e:" a@x.com ",n:"2"},{e:"",n:"3"},{e:"",n:"4"},{e:"b@x.com",n:"5"}];
assert.equal(d(rows, ["e"], true).length, 4);   // loose: A@x.com == a@x.com; blanks kept
assert.equal(d(rows, ["e"], false).length, 5);  // exact
assert.equal(d(rows, ["e","n"], true).length, 5);
assert.equal(d.csvText("a,b"), "a,b"); assert.equal(d.csvText("café"), "\ufeffcafé");
assert.equal(d([{n:"Jo  Smith"},{n:"jo smith"},{n:"Ren\u00e9"},{n:"Rene\u0301"}], ["n"], true).length, 2); // inner spaces and accents compare equal
assert.equal(d.decodeText(Buffer.from("café,x", "utf8")), "café,x");
assert.equal(d.decodeText(Buffer.from([0x63, 0x61, 0x66, 0xe9])), "café");  // Windows-1252 bytes
assert.deepEqual(d.stripSep("sep=;\r\na;b\n1;2"), {text: "a;b\n1;2", delimiter: ";"});
assert.deepEqual(d.stripSep("a,b\n1,2"), {text: "a,b\n1,2", delimiter: ""});
console.log("ok");
{const rows=[{e:"a",n:1},{e:"b",n:2},{e:"A",n:3},{e:"",n:4}];assert.deepEqual(d(rows,["e"],true,true).map(r=>r.n),[2,3,4]);assert.deepEqual(d(rows,["e"],true,false).map(r=>r.n),[1,2,4]);}
const pageText = require("./pdftext.js");
const it = (str, x, y, width, extra) => Object.assign({str, transform: [1,0,0,1,x,y], width, height: 10}, extra);
assert.equal(pageText([it("Invoice", 10, 700, 40), it("#12", 55, 700, 15), it("Total", 10, 680, 25), it("$5", 80, 680, 10)]), "Invoice #12\nTotal $5");
assert.equal(pageText([it("Hel", 10, 700, 15), it("lo", 25, 700, 10)]), "Hello");  // no gap: no space
assert.equal(pageText([it("a", 10, 700, 5, {hasEOL: true}), it("b", 10, 690, 5)]), "a\nb");
console.log("ok pdftext");
assert.equal(pageText.joinPages(["a\n","b"], false), "a\n\n\nb");
assert.equal(pageText.joinPages(["a\n","b"], true), "--- Page 1 ---\na\n\n--- Page 2 ---\nb");
console.log("ok joinPages");
{ const d = require("./dedupe.js");
  assert.equal(d.outDelimiter("|"), "|"); assert.equal(d.outDelimiter("\t"), "\t"); assert.equal(d.outDelimiter(";"), ";"); assert.equal(d.outDelimiter(""), ","); console.log("ok outDelimiter"); }
assert.equal(pageText.reflow("The quick brown\nfox jumps over\nthe lazy dog.\nNew sentence here"), "The quick brown fox jumps over the lazy dog.\nNew sentence here");
assert.equal(pageText.reflow("an inter-\nnational deal\n\nNext para"), "an international deal\n\nNext para", "hyphen mended, blank line kept");
assert.equal(pageText.reflow("--- Page 1 ---\nsome words\nmore words\n\n--- Page 2 ---\nx"), "--- Page 1 ---\nsome words more words\n\n--- Page 2 ---\nx");
assert.equal(pageText.reflow("well-\nKnown"), "well- Known", "hyphen before a capital stays");
console.log("ok reflow");
