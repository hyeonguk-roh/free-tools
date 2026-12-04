// Shared: drop zone wiring and downloads. Files are only read in this tab.
addEventListener("dragover", e => e.preventDefault());   // a missed drop must not open the file
addEventListener("drop", e => e.preventDefault());
function dropZone(zone, onFile) {
  const input = zone.querySelector("input[type=file]");
  input.addEventListener("change", () => { if (input.files[0]) onFile(input.files[0]); input.value = ""; });
  zone.addEventListener("dragover", () => zone.classList.add("over"));
  zone.addEventListener("dragleave", e => { if (!zone.contains(e.relatedTarget)) zone.classList.remove("over"); });
  zone.addEventListener("drop", e => { zone.classList.remove("over"); if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]); });
}
function download(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const $ = id => document.getElementById(id);
const n = x => x.toLocaleString();
