import { makeReport } from "./src/filter.js";

const input = document.querySelector("#source-text");
const output = document.querySelector("#result-text");
const inputCount = document.querySelector("#input-count");
const resultStats = document.querySelector("#result-stats");
const status = document.querySelector("#status");
const copyButton = document.querySelector("#copy-button");
const filterButton = document.querySelector("#filter-button");

function updateInputCount() {
  const count = input.value.length;
  inputCount.textContent = `${count.toLocaleString("id-ID")} karakter`;
}

function filterText() {
  if (!input.value.trim()) {
    status.textContent = "Tempel teks terlebih dahulu.";
    input.focus();
    return;
  }

  output.value = makeReport(input.value);
  copyButton.disabled = false;
  const removed = output.value.match(/\*\*(?:DIBUANG|REMOVED):\*\*\s+(\d+)/u)?.[1] ?? "0";
  resultStats.textContent = `${removed} kalimat noise atau duplikat dibuang`;
  status.textContent = "Selesai. Periksa hasil sebelum dibagikan.";
}

input.addEventListener("input", () => {
  updateInputCount();
  status.textContent = "";
});
filterButton.addEventListener("click", filterText);
document.querySelector("#clear-button").addEventListener("click", () => {
  input.value = "";
  output.value = "";
  copyButton.disabled = true;
  resultStats.textContent = "Menjaga isi penting, membuang noise.";
  status.textContent = "Teks dihapus.";
  updateInputCount();
  input.focus();
});
document.querySelector("#sample-button").addEventListener("click", () => {
  input.value = "Halo, semoga Anda sehat. Pada kesempatan kali ini kami ingin menginformasikan bahwa rapat koordinasi akan diadakan pada hari Senin, 15 Januari 2025 pukul 10.00 WIB di Ruang A. Diharapkan kehadiran Bapak/Ibu. Rapat koordinasi akan diadakan pada hari Senin, 15 Januari 2025 pukul 10.00 WIB di Ruang A. Demikian informasi ini kami sampaikan, semoga bermanfaat.";
  updateInputCount();
  status.textContent = "Contoh dimuat.";
  output.value = "";
  copyButton.disabled = true;
  input.focus();
});
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = "Hasil disalin.";
  } catch {
    status.textContent = "Gagal menyalin. Pilih dan salin teks hasil secara manual.";
  }
});
input.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") filterText();
});

updateInputCount();
