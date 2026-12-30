import test from "node:test";
import assert from "node:assert/strict";
import { makeReport } from "../src/filter.js";

test("empty input has no report", () => {
  assert.equal(makeReport("  \n  "), "");
});

test("removes Indonesian filler and repeated sentences while keeping facts and action", () => {
  const report = makeReport("Halo, semoga Anda sehat. Pada kesempatan kali ini, kami ingin menginformasikan bahwa rapat diadakan 15 Januari pukul 10.00 WIB. Rapat diadakan 15 Januari pukul 10.00 WIB. Mohon hadir. Demikian informasi ini kami sampaikan.");
  assert.match(report, /\*\*INTI:\*\* rapat diadakan 15 Januari pukul 10\.00 WIB\./iu);
  assert.match(report, /\*\*DATA\/ANGKA:\*\* rapat diadakan 15 Januari pukul 10\.00 WIB\./iu);
  assert.match(report, /\*\*AKSI YANG DIMINTA:\*\* Mohon hadir\./iu);
  assert.match(report, /\*\*DIBUANG:\*\* 3 kalimat/iu);
});

test("reports when all non-empty sentences are noise", () => {
  const report = makeReport("Hello. Thanks. Hope this helps.");
  assert.match(report, /\*\*CORE:\*\* No useful information\./u);
  assert.match(report, /\*\*REMOVED:\*\* 3 sentences/u);
});

test("preserves unique content and labels an English request", () => {
  const report = makeReport("Please send the updated report. The deadline is Friday.");
  assert.match(report, /\*\*CORE:\*\* Please send the updated report\./u);
  assert.match(report, /\*\*KEY POINTS:\*\*\n- The deadline is Friday\./u);
  assert.match(report, /\*\*REQUESTED ACTION:\*\* Please send the updated report\./u);
  assert.match(report, /\*\*REMOVED:\*\* 0 sentences/u);
});

test("reduces repeated intensifiers without removing the sentence", () => {
  assert.match(makeReport("Hasilnya sangat amat sekali penting."), /Hasilnya sangat penting\./u);
});
