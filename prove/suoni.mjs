// Ricava dalle registrazioni la sequenza della prova "Note" e un La a vuoto.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { Ascolto, BLOCCO as costante } from "../docs/ascolto/ascolto.mjs";
import { wav } from "../docs/zip.js";

const BLOCCO = costante.get();
const cartella = new URL("../registrazioni/", import.meta.url);
const uscita = process.argv[2];
mkdirSync(uscita, { recursive: true });

function leggi(nome) {
    const file = readFileSync(new URL(nome, cartella));
    let dove = 12;
    while (file.toString("latin1", dove, dove + 4) !== "data") dove += 8 + file.readUInt32LE(dove + 4);
    return Int16Array.from({ length: file.readUInt32LE(dove + 4) / 2 }, (_, i) => file.readInt16LE(dove + 8 + i * 2));
}
export function attacchi(campioni) {
    const ascolto = new Ascolto(), note = [];
    for (let i = 0; i + BLOCCO <= campioni.length; i += BLOCCO)
        if (ascolto.senti(Float32Array.from(campioni.subarray(i, i + BLOCCO), (x) => x / 32768))) { if (ascolto.corregge) note.pop(); note.push({ midi: ascolto.nota, campione: ascolto.attacco * BLOCCO }); }
    return note;
}

const vuoto = leggi("20261215-104122_semi_unprocessed_open-strings.wav");
const trovate = attacchi(vuoto);
const pezzi = [40, 45, 50, 55, 59, 64].map((midi) => {
    const i = trovate.findIndex((n) => n.midi === midi);
    return vuoto.subarray(trovate[i].campione - 2400, trovate[i + 1].campione - 2400);
});
const tutto = [...pezzi, leggi("20261215-104554_semi_unprocessed_s6-chromatic.wav"), leggi("20261215-104629_semi_unprocessed_s5-chromatic.wav")];
const sequenza = new Int16Array(tutto.reduce((n, p) => n + p.length, 0));
let dove = 0;
for (const p of tutto) { sequenza.set(p, dove); dove += p.length; }
writeFileSync(`${uscita}/note.wav`, wav(sequenza, 48000));
writeFileSync(`${uscita}/la.wav`, wav(pezzi[1].slice(2400, 2400 + 24000), 48000));
console.log("note.wav", sequenza.length / 48000, "s; pezzi", pezzi.map((p) => (p.length / 48000).toFixed(1)).join(" "), "; sentite:", attacchi(sequenza).length);
