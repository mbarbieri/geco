// L'ascolto gira qui, lontano dalla pagina: se lo schermo rallenta, l'audio non ne risente.
import * as modulo from "./ascolto/ascolto.mjs";

const { Ascolto, cercaClic } = modulo;
const BLOCCO = modulo.BLOCCO.get(), FREQUENZA = modulo.FREQUENZA.get(); // Kotlin esporta le costanti così.

const RICERCA = 0.6 * FREQUENZA; // Il ritardo più lungo che si cerca la prima volta.
const INTORNO = 0.08 * FREQUENZA; // Dopo, si cerca solo vicino al ritardo già trovato.
const CLIC = 0.02 * FREQUENZA;

let ascolto = new Ascolto();
let registra = null; // { inizio, blocchi } durante una prova
let primo = -1; // Il campione in cui è cominciato l'ascolto attuale.
let numero = 0;
let clic = [];
let ritardo = null;
let costi = [];

onmessage = ({ data }) => {
    if (data.porta) data.porta.onmessage = ({ data: blocco }) => senti(blocco);
    if (data.comincia) {
        // Ogni prova riparte da capo e rimisura il rumore della stanza.
        ascolto = new Ascolto();
        primo = -1;
        numero = 0;
        clic = [];
        ritardo = null;
        costi = [];
        registra = { inizio: -1, blocchi: [] };
    }
    if (data.clic) clic.push(...data.clic);
    if (data.finisci && registra) {
        const audio = new Int16Array(registra.blocchi.length * BLOCCO);
        registra.blocchi.forEach((blocco, b) => { for (let i = 0; i < BLOCCO; i++) audio[b * BLOCCO + i] = Math.max(-32768, Math.min(32767, Math.round(blocco[i] * 32768))); });
        costi.sort((a, b) => a - b);
        const costo = { mediano: costi[costi.length >> 1] ?? 0, p95: costi[Math.floor(costi.length * 0.95)] ?? 0, massimo: costi.at(-1) ?? 0 };
        postMessage({ finita: { audio, inizio: registra.inizio, costo } }, [audio.buffer]);
        registra = null;
    }
};

function senti({ inizio, campioni, persi }) {
    if (primo < 0) primo = inizio;
    if (registra) {
        if (registra.inizio < 0) registra.inizio = inizio;
        registra.blocchi.push(campioni);
    }
    const prima = performance.now();
    if (ascolto.senti(campioni)) postMessage({ nota: { midi: ascolto.nota, campione: primo + ascolto.attacco * BLOCCO, sicurezza: ascolto.sicurezza, corregge: ascolto.corregge } });
    if (registra) costi.push(performance.now() - prima);
    postMessage({ stato: { campione: inizio, livello: ascolto.livello, rumore: ascolto.rumore, altezza: ascolto.altezza, tenuta: ascolto.tenuta, persi } });
    numero++;
    if (registra) trovaClic(inizio + BLOCCO);
}

function trovaClic(fine) {
    while (clic.length) {
        const { battito, campione } = clic[0];
        const da = Math.round(ritardo === null ? campione : campione + ritardo - INTORNO);
        const a = Math.round(ritardo === null ? campione + RICERCA : campione + ritardo + INTORNO) + CLIC;
        if (a > fine) return;
        clic.shift();
        const inizio = Math.max(da, registra.inizio);
        const pezzo = new Float32Array(Math.max(0, a - inizio));
        for (let i = 0; i < pezzo.length; i++) {
            const n = inizio + i - registra.inizio;
            pezzo[i] = registra.blocchi[Math.floor(n / BLOCCO)][n % BLOCCO];
        }
        const dove = cercaClic(pezzo);
        const sentito = dove < 0 ? null : inizio + dove;
        // Un solo clic può sbagliare: il ritardo si fissa quando due di fila concordano.
        const nuovo = sentito === null ? null : sentito - campione;
        if (ritardo === null && nuovo !== null && trovaClic.ultimo != null && Math.abs(nuovo - trovaClic.ultimo) < 0.01 * FREQUENZA) ritardo = nuovo;
        trovaClic.ultimo = nuovo;
        postMessage({ clic: { battito, suonato: campione, sentito } });
    }
}
