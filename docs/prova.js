import * as ascolto from "./ascolto/ascolto.mjs";
import { wav, zip } from "./zip.js";

const { avanzamento, battiti, clic: suonoClic, confronta } = ascolto;
const BLOCCO = ascolto.BLOCCO.get(), FREQUENZA = ascolto.FREQUENZA.get(); // Kotlin esporta le costanti così.

const $ = (id) => document.getElementById(id);
const NOMI = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
const nome = (midi) => NOMI[midi % 12] + (Math.floor(midi / 12) - 1);
const segno = (n) => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n);
const ms = (campioni) => (campioni * 1000) / FREQUENZA;
const ordina = (lista) => [...lista].sort((a, b) => a - b);
const mediana = (lista) => (lista.length ? ordina(lista)[lista.length >> 1] : NaN);
const decimale = (n) => n.toLocaleString("it", { maximumFractionDigits: 1 });

// ---------- Le prove ----------

const CORDE = { 1: 64, 2: 59, 3: 55, 4: 50, 5: 45, 6: 40 };
const tasti = (corda) => Array.from({ length: 13 }, (_, tasto) => ({ corda, tasto }));
const SEQUENZA = [6, 5, 4, 3, 2, 1].map((corda) => ({ corda, tasto: 0 })).concat(tasti(6), tasti(5));
const ATTESE = Int32Array.from(SEQUENZA, ({ corda, tasto }) => CORDE[corda] + tasto);

const BATTITO = (60 / 80) * FREQUENZA;
const ZITTI = 16;
const SUONATI = 64;
const LA = 45;

const PROVE = [
    {
        id: "note", titolo: "Note", durata: "Corde a vuoto, poi corda 6 e corda 5 dal tasto 0 al 12.",
        spiega: "Suona una nota al secondo, senza aspettare la pagina. Se non ne sente una, vai avanti lo stesso.",
        comincia(p) { p.note = []; this.mostra(p); },
        nota(p, nota) {
            p.note.push(nota);
            this.mostra(p);
            if (p.fatte === ATTESE.length) setTimeout(() => finisci(p), 1500);
        },
        mostra(p) {
            p.fatte = avanzamento(ATTESE, Int32Array.from(p.note, (n) => n.midi));
            const ora = SEQUENZA[p.fatte];
            $("compito").textContent = !ora ? "Finito" : ora.tasto || p.fatte > 5 ? `Corda ${ora.corda}, tasto ${ora.tasto}` : `Corda ${ora.corda} a vuoto`;
            const ultima = p.note.at(-1);
            $("numeri").textContent = `Nota ${Math.min(p.fatte + 1, ATTESE.length)} di ${ATTESE.length}\nUltima sentita: ${ultima ? nome(ultima.midi) : "nessuna"}`;
        },
        risultato(p) {
            const passi = confronta(ATTESE, Int32Array.from(p.note, (n) => n.midi));
            const quante = (esito) => passi.filter((x) => x[2] === esito).length;
            const giuste = quante("CORRECT"), inPiu = quante("EXTRA");
            const errori = passi.filter((x) => x[2] !== "CORRECT" && x[2] !== "EXTRA").map(([a, s]) => {
                const { corda, tasto } = SEQUENZA[a];
                return `corda ${corda} tasto ${tasto}: ${s < 0 ? "non sentita" : "sentito " + nome(p.note[s].midi)}`;
            });
            return {
                passa: giuste / ATTESE.length >= 0.95,
                testo: `${giuste} note giuste su ${ATTESE.length}, ${inPiu} in più.${errori.length ? "\n" + errori.join("\n") : ""}`,
                giuste, attese: ATTESE.length, inPiu, errori,
            };
        },
    },
    {
        id: "clic", titolo: "Clic", durata: "Un minuto: prima ascolti i clic, poi suoni il La a vuoto a tempo.",
        spiega: "Tieni il volume a metà, senza cuffie. Smorza ogni nota prima di quella dopo.",
        comincia(p) {
            p.note = [];
            p.clic = programma(p, ZITTI + SUONATI, BATTITO);
            $("compito").textContent = "Non suonare ancora";
            $("numeri").textContent = "";
        },
        stato(p, stato) {
            const battito = Math.floor((stato.campione - p.primo) / BATTITO);
            if (battito === p.battito) return;
            p.battito = battito;
            if (battito >= ZITTI + SUONATI) return finisci(p);
            const mancano = ZITTI - battito;
            $("compito").textContent = mancano > 4 ? "Non suonare ancora" : mancano > 0 ? `Si comincia tra ${mancano}` : "La a vuoto, corda 5, a ogni clic";
            const { scarti } = this.conti(p);
            $("numeri").textContent = battito < 0 || mancano > 0 ? "" : `Ultima nota: ${scarti.length ? quando(scarti.at(-1)) : "nessuna"}`;
        },
        nota(p, nota) { p.note.push(nota); },
        conti(p) {
            const ritardo = mediana(p.sentiti.filter((c) => c.sentito !== null).map((c) => c.sentito - c.suonato)) || 0;
            const attesi = p.clic.slice(ZITTI).map((c) => p.sentiti.find((s) => s.battito === c.battito)?.sentito ?? c.campione + ritardo);
            const dove = battiti(Float64Array.from(attesi), Float64Array.from(p.note, (n) => n.campione), BATTITO / 2);
            const scarti = p.note.flatMap((n, i) => (dove[i] < 0 ? [] : [ms(n.campione - attesi[dove[i]])]));
            const inventate = p.note.filter((_, i) => dove[i] < 0);
            const primaDiSuonare = inventate.filter((n) => n.campione < attesi[0] - BATTITO / 2).length;
            const altreNote = p.note.filter((n, i) => dove[i] >= 0 && n.midi !== LA).map((n) => nome(n.midi));
            return { scarti, inventate: inventate.length, primaDiSuonare, altreNote, ritardo };
        },
        risultato(p) {
            const { scarti, inventate, primaDiSuonare, altreNote, ritardo } = this.conti(p);
            const minuti = ((ZITTI + SUONATI) * BATTITO) / FREQUENZA / 60;
            const uditi = p.sentiti.filter((c) => c.sentito !== null).length;
            const o = ordina(scarti);
            const fascia = o.length ? [o[Math.floor(o.length * 0.1)], o[Math.floor((o.length - 1) * 0.9)]].map(Math.round) : [];
            const righe = [`Note inventate in un minuto: ${inventate}, di cui ${primaDiSuonare} mentre non suonavi.`, `Clic sentiti dal microfono: ${uditi} su ${ZITTI + SUONATI}.`];
            if (o.length) righe.push(`${o.length} note su ${SUONATI}, di solito ${quando(mediana(o))}. Otto su dieci tra ${segno(fascia[0])} e ${segno(fascia[1])} ms.`);
            if (altreNote.length) righe.push(`Lette male: ${altreNote.join(", ")}.`);
            return {
                passa: inventate / minuti <= 1 && uditi >= (ZITTI + SUONATI) * 0.9 && o.length >= SUONATI * 0.9,
                testo: righe.join("\n"), inventate, primaDiSuonare, uditi, scarti: scarti.map(Math.round), altreNote, ritardoMs: ms(ritardo),
            };
        },
    },
    {
        id: "tempo", titolo: "Tempo", durata: "Dieci secondi in cui non suoni niente: il telefono ascolta sé stesso.",
        spiega: "Tieni il volume a metà, senza cuffie, e smorza le corde.",
        comincia(p) {
            p.clic = programma(p, 5, FREQUENZA);
            $("compito").textContent = "Resta in silenzio";
            $("numeri").textContent = "";
        },
        stato(p, stato) { if (stato.campione > p.clic.at(-1).campione + 1.5 * FREQUENZA) finisci(p); },
        clic(p) { $("numeri").textContent = p.sentiti.map((c, i) => `Clic ${i + 1}: ${c.sentito === null ? "non sentito" : Math.round(ms(c.sentito - c.suonato)) + " ms"}`).join("\n"); },
        risultato(p) {
            const ritardi = p.sentiti.filter((c) => c.sentito !== null).map((c) => ms(c.sentito - c.suonato));
            if (ritardi.length < 5) return { passa: false, testo: `Clic sentiti: ${ritardi.length} su 5. Alza il volume e riprova.`, ritardi };
            const varia = Math.max(...ritardi) - Math.min(...ritardi);
            return { passa: varia <= 10, testo: `Il telefono ha ${Math.round(mediana(ritardi))} ms di ritardo, che varia di ${decimale(varia)} ms.`, ritardi, varia };
        },
    },
    {
        id: "bending", titolo: "Bending", durata: "Corda 3: due note tenute, poi un bending di un tono.",
        spiega: "Lascia suonare ogni nota finché la pagina passa alla successiva.",
        passi: [
            { compito: "Tasto 9, tieni il Mi", va: (a) => Math.abs(a - 64) < 0.6 },
            { compito: "Tasto 7, tieni il Re", va: (a) => Math.abs(a - 62) < 0.6 },
            { compito: "Dal tasto 7 tira fino al Mi, e tieni", va: (a) => a > 63.2 && a < 65 },
        ],
        comincia(p) {
            p.note = []; p.letture = []; p.raccolte = []; p.partito = false; p.linea = [];
            $("curva").hidden = false;
            this.mostra(p);
        },
        nota(p, nota) { p.note.push(nota); },
        mostra(p) {
            $("compito").textContent = this.passi[p.letture.length]?.compito ?? "Finito";
            $("numeri").textContent = p.letture.map((a, i) => `${["Mi al tasto 9", "Re al tasto 7", "Mi con il bending"][i]}: ${segno(Math.round((a - [64, 62, 64][i]) * 100))} centesimi`).join("\n");
        },
        stato(p, { altezza, tenuta }) {
            p.linea.push(altezza);
            if (p.linea.length > 400) p.linea.shift();
            if (p.linea.length % 3 === 0 || p.linea.length === 400) p.ridisegna = true;
            const passo = this.passi[p.letture.length];
            if (!passo) return;
            // Il bending deve partire dal Re: altrimenti basterebbe suonare il Mi.
            if (p.letture.length === 2 && Math.abs(altezza - 62) < 0.5) p.partito = true;
            if (p.letture.length === 2 && Number.isNaN(altezza)) p.partito = false;
            if (Number.isNaN(tenuta) || !passo.va(tenuta) || (p.letture.length === 2 && !p.partito)) { p.raccolte = []; return; }
            p.raccolte.push(tenuta);
            if (p.raccolte.length < 50) return;
            p.letture.push(mediana(p.raccolte));
            p.raccolte = [];
            this.mostra(p);
            if (p.letture.length === 3) setTimeout(() => finisci(p), 1200);
        },
        disegna: disegnaCurva,
        risultato(p) {
            if (p.letture.length < 3) return { passa: false, testo: "Prova interrotta prima della fine.", letture: p.letture };
            const [mi, re, tirata] = p.letture;
            const c = (a, b) => segno(Math.round((a - b) * 100));
            return {
                passa: null,
                testo: `Tasto 9: ${c(mi, 64)} centesimi. Tasto 7: ${c(re, 62)}. Bending: ${c(tirata, 64)}, cioè ${c(tirata, mi)} rispetto al tasto 9.\n`
                    + "Ora suona i tasti 9 e 7 con l’accordatore di Fretta: i centesimi devono differire al massimo di 10.",
                letture: p.letture,
            };
        },
    },
];

const quando = (scarto) => (Math.abs(scarto) < 5 ? "sul clic" : `${Math.round(Math.abs(scarto))} ms ${scarto > 0 ? "in ritardo" : "in anticipo"}`);

const LIBERO = {
    id: "libero", titolo: "Ascolto libero", spiega: "Suona quello che vuoi: qui non si salva niente.",
    comincia(p) { p.note = []; $("compito").textContent = "Suona"; $("numeri").textContent = ""; },
    nota(p, nota) { p.note.push(nota); $("numeri").textContent = p.note.slice(-8).map((n) => nome(n.midi)).join("  "); },
};

// ---------- Audio ----------

let audio = null, lavoro = null, microfono = null, inCorso = null, ultimoStato = null, veglia = null;
const risultati = {};

async function accendi() {
    $("errore").hidden = true;
    $("accendi").disabled = true;
    try {
        if (!navigator.mediaDevices?.getUserMedia || !globalThis.AudioWorkletNode) throw new Error("Questo browser non permette di usare il microfono qui. Apri la pagina in Chrome, da un indirizzo https.");
        audio = new AudioContext({ sampleRate: FREQUENZA, latencyHint: "interactive" });
        // I filtri pensati per la voce rovinano la chitarra.
        microfono = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } });
        await audio.resume();
        await audio.audioWorklet.addModule("cattura.js");
        lavoro = new Worker("lavoro.js", { type: "module" });
        lavoro.onmessage = ricevi;
        lavoro.onerror = () => interrompi("L’ascolto si è fermato. Ricarica la pagina.");
        const nodo = new AudioWorkletNode(audio, "cattura", { numberOfOutputs: 0, channelCount: 1, channelCountMode: "explicit", processorOptions: { blocco: BLOCCO } });
        const canale = new MessageChannel();
        lavoro.postMessage({ porta: canale.port1 }, [canale.port1]);
        nodo.port.postMessage(canale.port2, [canale.port2]);
        audio.createMediaStreamSource(microfono).connect(nodo);
        microfono.getAudioTracks()[0].onended = () => interrompi("Il microfono si è spento. Ricarica la pagina.");
        audio.onstatechange = () => { if (audio.state !== "running") interrompi("L’audio si è interrotto. Ripeti la prova."); };
        elenco();
    } catch (errore) {
        microfono?.getTracks().forEach((t) => t.stop());
        audio?.close();
        audio = null;
        $("errore").textContent = errore.name === "NotAllowedError" ? "Serve il permesso di usare il microfono. Toccalo accanto all’indirizzo della pagina, poi riprova."
            : errore.name === "NotFoundError" ? "Non trovo un microfono." : errore.message;
        $("errore").hidden = false;
    }
    $("accendi").disabled = false;
}

/** Mette in programma i clic e dice all'ascolto quando partono. */
function programma(p, quanti, distanza) {
    const suono = suonoClic();
    const buffer = audio.createBuffer(1, suono.length, FREQUENZA);
    buffer.copyToChannel(Float32Array.from(suono), 0);
    // Due secondi e mezzo per misurare prima il rumore della stanza.
    p.primo = Math.round((audio.currentTime + 2.5) * FREQUENZA);
    p.sentiti = [];
    p.sorgenti = [];
    const clic = Array.from({ length: quanti }, (_, battito) => ({ battito, campione: Math.round(p.primo + battito * distanza) }));
    for (const { campione } of clic) {
        const sorgente = audio.createBufferSource();
        sorgente.buffer = buffer;
        sorgente.connect(audio.destination);
        sorgente.start(campione / FREQUENZA);
        p.sorgenti.push(sorgente);
    }
    lavoro.postMessage({ clic });
    return clic;
}

function ricevi({ data }) {
    if (data.stato) {
        ultimoStato = data.stato;
        if (inCorso && !inCorso.chiusa) inCorso.prova.stato?.(inCorso, data.stato);
    }
    if (data.nota && inCorso && !inCorso.chiusa) {
        if (data.nota.corregge) inCorso.note?.pop();
        inCorso.prova.nota?.(inCorso, data.nota);
    }
    if (data.clic && inCorso) {
        inCorso.sentiti?.push(data.clic);
        inCorso.prova.clic?.(inCorso);
    }
    if (data.finita) raccogli(data.finita);
}

// ---------- Schermate ----------

const mostra = (id) => {
    for (const s of ["inizio", "elenco", "prova"]) $(s).hidden = s !== id;
    scrollTo(0, 0);
};

function elenco(messaggio = "") {
    inCorso = null;
    veglia?.release().catch(() => {});
    veglia = null;
    $("prove").replaceChildren(...PROVE.map((prova, i) => {
        const riga = document.createElement("li"), tasto = document.createElement("button"), titolo = document.createElement("strong");
        titolo.textContent = `${i + 1}. ${prova.titolo}`;
        tasto.append(titolo, prova.durata);
        const r = risultati[prova.id]?.risultato;
        if (r) {
            const esito = document.createElement("span");
            esito.className = `esito ${r.passa === null ? "" : r.passa ? "bene" : "male"}`;
            esito.textContent = (r.passa === null ? "Da confrontare. " : r.passa ? "Superata. " : "Non superata. ") + r.testo;
            tasto.append(esito);
        }
        tasto.onclick = () => avvia(prova);
        riga.append(tasto);
        return riga;
    }));
    $("salva").hidden = !Object.keys(risultati).length;
    $("salvato").textContent = messaggio;
    $("dati").textContent = JSON.stringify(dati(), null, 1);
    mostra("elenco");
}

function avvia(prova) {
    inCorso = { prova, persi: ultimoStato?.persi ?? 0 };
    navigator.wakeLock?.request("screen").then((v) => { veglia = v; }, () => {});
    audio.resume();
    lavoro.postMessage({ comincia: true });
    $("titolo").textContent = prova.id === "libero" ? prova.titolo : `Prova ${PROVE.indexOf(prova) + 1} di 4: ${prova.titolo.toLowerCase()}`;
    $("spiega").textContent = prova.spiega;
    $("curva").hidden = true;
    $("ferma").textContent = prova.id === "note" ? "Ho finito" : prova.id === "libero" ? "Torna alle prove" : "Ferma";
    prova.comincia(inCorso);
    mostra("prova");
    requestAnimationFrame(disegna);
}

function finisci(p) {
    if (p !== inCorso || p.chiusa) return;
    p.chiusa = true;
    p.sorgenti?.forEach((s) => { try { s.stop(); } catch { /* già finito */ } });
    lavoro.postMessage({ finisci: true });
}

function raccogli({ audio: registrazione, inizio, costo }) {
    const p = inCorso;
    if (!p) return;
    if (p.prova.id === "libero" || p.annullata) return elenco(p.annullata ?? "");
    const risultato = p.prova.risultato(p);
    const persi = (ultimoStato?.persi ?? 0) - p.persi;
    if (ms(persi) > 50) {
        risultato.passa = false;
        risultato.testo += `\nAudio perso: ${Math.round(ms(persi))} ms. Chiudi le altre app e ripeti.`;
    }
    risultati[p.prova.id] = { registrazione, risultato, inizio, costo, persi, note: p.note, clic: p.sentiti, attese: p.prova.id === "note" ? [...ATTESE] : undefined };
    elenco();
}

function interrompi(messaggio) {
    if (!inCorso) return elenco(messaggio);
    inCorso.annullata = messaggio;
    finisci(inCorso);
}

// ---------- Disegno ----------

const posto = (db) => Math.max(0, Math.min(100, ((db + 100) / 80) * 100)) + "%"; // da −100 a −20 dB, come in Fretta

function disegna() {
    if (!inCorso) return;
    const s = ultimoStato;
    if (s) {
        const c = Number.isNaN(s.altezza) ? null : Math.round((s.altezza - Math.round(s.altezza)) * 100);
        if (c !== null) {
            $("nota").textContent = nome(Math.round(s.altezza));
            $("centesimi").textContent = `${segno(c)} centesimi`;
            $("ago").style.left = 50 + c + "%";
        }
        $("ago").className = c === null ? "spento" : "";
        $("livello").style.width = posto(s.livello);
        $("rumore").style.left = posto(s.rumore);
    }
    if (inCorso.ridisegna) { inCorso.ridisegna = false; inCorso.prova.disegna?.(inCorso); }
    requestAnimationFrame(disegna);
}

function disegnaCurva(p) {
    const tela = $("curva"), g = tela.getContext("2d");
    const y = (a) => 270 - (a - 61.3) * 80;
    g.clearRect(0, 0, 684, 300);
    g.fillStyle = "#D5F2E8";
    g.fillRect(0, y(64.1), 684, y(63.9) - y(64.1));
    g.font = "700 28px Figtree, sans-serif";
    for (const [a, testo] of [[64, "Mi"], [62, "Re"]]) {
        g.fillStyle = a === 64 ? "#0A5748" : "#C3CEE4";
        g.fillRect(0, y(a) - 1, 684, 2);
        g.fillStyle = "#55607A";
        g.fillText(testo, 14, y(a) - 14);
    }
    g.strokeStyle = "#2F4FDB";
    g.lineWidth = 8;
    g.lineJoin = g.lineCap = "round";
    g.beginPath();
    let su = true;
    p.linea.forEach((a, i) => {
        if (Number.isNaN(a) || a < 60.5 || a > 65.5) { su = true; return; }
        g[su ? "moveTo" : "lineTo"](i * 1.71, y(a));
        su = false;
    });
    g.stroke();
}

// ---------- Salvataggio ----------

function dati() {
    const { deviceId, groupId, ...impostazioni } = microfono?.getAudioTracks()[0].getSettings() ?? {};
    return {
        browser: navigator.userAgent, microfono: impostazioni, frequenza: audio?.sampleRate,
        ritardoDichiaratoMs: { base: Math.round((audio?.baseLatency ?? 0) * 1000), uscita: Math.round((audio?.outputLatency ?? 0) * 1000) },
        calcoloPerBloccoMs: Object.fromEntries(Object.entries(risultati).map(([id, r]) => [id, r.costo])),
    };
}

function salva() {
    const files = {};
    const prove = {};
    for (const [id, { registrazione, ...resto }] of Object.entries(risultati)) {
        files[`${id}.wav`] = wav(registrazione, FREQUENZA);
        prove[id] = resto;
    }
    files["prove.json"] = new TextEncoder().encode(JSON.stringify({ versione: 2, quando: new Date().toISOString(), ...dati(), prove }, null, 1));
    const link = document.createElement("a");
    link.href = URL.createObjectURL(zip(files));
    link.download = `prova-ascolto-${new Date().toISOString().slice(0, 16).replace(/[T:]/g, "-")}.zip`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    $("salvato").textContent = "Le registrazioni sono nella cartella Download del telefono.";
}

$("accendi").onclick = accendi;
$("libero").onclick = () => avvia(LIBERO);
$("salva").onclick = salva;
$("ferma").onclick = () => {
    if (!inCorso) return;
    if (inCorso.prova.id !== "note" && inCorso.prova.id !== "libero") inCorso.annullata = "Prova fermata.";
    finisci(inCorso);
};
document.addEventListener("visibilitychange", () => { if (document.hidden && inCorso) interrompi("La prova si è fermata perché la pagina non era più visibile."); });
