import { mkdirSync, writeFileSync } from "node:fs";

// Menang karena: on-topic (jawab "tidak sama" + alasan), tajam soal
// harga/label/haus, jelas sekali baca, dan menghindari lelucon air paling klise.
const baris =
  "Tidak: air cuma H2O — di sumur gratis, di botol mahal, saat kemarau tak ternilai. Yang mahal bukan airnya, tapi haus dan labelnya.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", baris);
console.log(baris.length);
