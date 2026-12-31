// La prova degli accordi in Chromium: le triadi si compongono dalle registrazioni delle corde a vuoto, portate all'altezza chiesta.
// Uso: node prove/accordi.cjs <cartella per le immagini>
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const out = process.argv[2], root = path.join(__dirname, "..");
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".wav": "audio/wav" };
const server = http.createServer((q, r) => {
    const u = q.url.split("?")[0], file = u.startsWith("/registrazioni/") ? path.join(root, u) : path.join(root, "docs", u === "/" ? "index.html" : u);
    if (!fs.existsSync(file)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { "content-type": TIPI[path.extname(file)] }); fs.createReadStream(file).pipe(r);
});
const FILE = "20261215-105550_semi_voice_recognition_open-strings.wav";

/** Dove comincia la seconda pennata di ogni corda. */
function attacchi() {
    const wav = fs.readFileSync(path.join(root, "registrazioni", FILE));
    const pcm = Array.from({ length: (wav.length - 44) / 2 }, (_, i) => wav.readInt16LE(44 + 2 * i) / 32768), forza = [];
    for (let i = 0; i + 480 <= pcm.length; i += 480) forza.push(Math.sqrt(pcm.slice(i, i + 480).reduce((s, x) => s + x * x, 0) / 480));
    const soglia = Math.max(...forza) / 12, trovati = [];
    for (let i = 5; i < forza.length; i++) if (forza[i] > soglia && forza[i] > forza[i - 3] * 2.5 && i - (trovati.at(-1) ?? -100) > 40) trovati.push(i);
    if (trovati.length !== 18) throw new Error(`attacchi: ${trovati.length}`);
    return [40, 45, 50, 55, 59, 64].map((midi, n) => ({ midi, da: trovati[n * 3 + 1] / 100 - 0.03 }));
}

(async () => {
    await new Promise((r) => server.listen(0, r));
    const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
    const p = await (await browser.newContext({ viewport: { width: 393, height: 780 }, acceptDownloads: true })).newPage();
    const errori = [];
    p.on("pageerror", (e) => errori.push(String(e))); p.on("console", (m) => m.type() === "error" && errori.push(m.text()));
    await p.addInitScript(({ corde, FILE }) => {
        const Vero = AudioContext;
        window.AudioContext = class extends Vero {
            constructor(o) {
                super(o);
                window.ctx = this;
                this.mic = new MediaStreamAudioDestinationNode(this, { channelCount: 1 });
                const b = this.createBuffer(1, 96000, 48000), d = b.getChannelData(0);
                for (let i = 0; i < d.length; i++) d[i] = (Math.random() - 0.5) * 0.0006;
                const n = new AudioBufferSourceNode(this, { buffer: b, loop: true }); n.connect(this.mic); n.start();
            }
        };
        navigator.mediaDevices.getUserMedia = async () => ctx.mic.stream;
        window.pennata = async (note) => {
            window.presa ??= await ctx.decodeAudioData(await (await fetch(`registrazioni/${FILE}`)).arrayBuffer());
            note.forEach((midi, n) => {
                const c = corde.reduce((a, b) => (Math.abs(b.midi - midi) < Math.abs(a.midi - midi) ? b : a)), v = 2 ** ((midi - c.midi) / 12);
                const s = new AudioBufferSourceNode(ctx, { buffer: window.presa, playbackRate: v });
                s.connect(ctx.mic); s.start(ctx.currentTime + n * 0.012, c.da, 1 * v);
            });
        };
        window.rumore = () => {
            const b = ctx.createBuffer(1, 1500, 48000), d = b.getChannelData(0);
            for (let i = 0; i < d.length; i++) d[i] = (Math.random() - 0.5) * 0.03;
            const s = new AudioBufferSourceNode(ctx, { buffer: b }); s.connect(ctx.mic); s.start();
        };
        // Come in una lezione vera: a ogni domanda segue una pennata. Una volta sbaglia, e non suona le corde mute.
        const W = Worker;
        window.Worker = class extends W {
            postMessage(m, ...a) {
                super.postMessage(m, ...a);
                if (!m.triade) return;
                window.domande = (window.domande ?? 0) + 1;
                const note = [...m.triade];
                if (domande === 3) note[1] -= 1;
                if (domande === 18) note.splice(1, 1);
                if (domande === 19) note.splice(0, 1);
                // Una pausa lunga, prima con le dita che fanno rumore sulle corde e poi in silenzio: non deve contare come risposta.
                if (domande === 6) for (let i = 1; i < 5; i++) setTimeout(() => rumore(), i * 700);
                // Un accordo che non viene si salta.
                if (domande === 8) { setTimeout(() => document.getElementById("salta").click(), 500); return; }
                setTimeout(() => pennata(note), domande === 1 ? 1500 : domande === 6 ? 8000 : 300);
            }
        };
    }, { corde: attacchi(), FILE });
    await p.goto(`http://localhost:${server.address().port}/#accordi`);
    await p.screenshot({ path: `${out}/inizio.png` });
    await p.click("#accendi"); await p.click("#prove button");
    await p.waitForFunction(() => window.domande === 2); await p.screenshot({ path: `${out}/durante.png` });
    await p.waitForFunction(() => window.domande === 4); await p.screenshot({ path: `${out}/sbagliato.png` });
    await p.waitForFunction(() => window.domande === 18, null, { timeout: 120000 }); await p.screenshot({ path: `${out}/muta.png` });
    await p.waitForSelector("#elenco:not([hidden])", { timeout: 90000 });
    await p.screenshot({ path: `${out}/fine.png`, fullPage: true });
    console.log(await p.textContent("#prove li"));
    const [d] = await Promise.all([p.waitForEvent("download"), p.click("#salva")]);
    await d.saveAs(`${out}/${d.suggestedFilename()}`);
    console.log(d.suggestedFilename(), "errori:", errori);
    await browser.close(); server.close();
})().catch((e) => { console.error(e); process.exit(1); });
