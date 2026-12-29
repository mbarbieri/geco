// Prova la pagina in Chromium: il suo suono torna nel "microfono" con un ritardo noto, insieme a una chitarra registrata.
// Uso: node prove/suoni.mjs /tmp/suoni && node prove/pagina.cjs /tmp/suoni
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const suoni = process.argv[2];
const docs = path.join(__dirname, "../docs");
const RITARDO = 0.12, DOPO = 0.02;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".wav": "audio/wav" };
const server = http.createServer((q, r) => {
    const u = q.url.split("?")[0];
    const file = u.startsWith("/suoni/") ? path.join(suoni, u.slice(7)) : path.join(docs, u === "/" ? "index.html" : u);
    if (!fs.existsSync(file)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { "content-type": TIPI[path.extname(file)] }); fs.createReadStream(file).pipe(r);
});

function microfonoFinto({ RITARDO, DOPO }) {
    const Vero = AudioContext;
    window.AudioContext = class extends Vero {
        constructor(o) {
            super(o);
            window.ctx = this;
            this.mic = new MediaStreamAudioDestinationNode(this, { channelCount: 1 });
            this.eco = new DelayNode(this, { delayTime: RITARDO });
            this.eco.connect(new GainNode(this, { gain: 0.3 })).connect(this.mic);
            const rumore = this.createBuffer(1, 96000, 48000), r = rumore.getChannelData(0);
            for (let i = 0; i < r.length; i++) r[i] = (Math.random() - 0.5) * 0.0006;
            const n = new AudioBufferSourceNode(this, { buffer: rumore, loop: true }); n.connect(this.mic); n.start();
        }
    };
    const start = AudioBufferSourceNode.prototype.start;
    window.clic = 0;
    AudioBufferSourceNode.prototype.start = function (quando = 0) {
        if (this.versoCasse) {
            this.connect(ctx.eco);
            if (window.la && window.clic++ >= 16) { const s = new AudioBufferSourceNode(ctx, { buffer: window.la }); s.connect(ctx.mic); start.call(s, quando + RITARDO + DOPO); }
        }
        return start.call(this, quando);
    };
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (a, ...b) { if (a === this.context.destination) this.versoCasse = true; return connect.call(this, a, ...b); };
    navigator.mediaDevices.getUserMedia = async () => ctx.mic.stream;
    window.carica = async (n) => ctx.decodeAudioData(await (await fetch("suoni/" + n)).arrayBuffer());
    window.suona = (buffer) => { const s = new AudioBufferSourceNode(ctx, { buffer }); connect.call(s, ctx.mic); start.call(s, ctx.currentTime + 1.5); };
    // Mi, Re e un bending dal Re al Mi, ciascuno spostato di pochi centesimi noti.
    window.bending = () => {
        const b = ctx.createBuffer(1, 48000 * 9, 48000), d = b.getChannelData(0);
        let fase = 0;
        for (let i = 0; i < d.length; i++) {
            const t = i / 48000, q = Math.floor(t / 3), s = t % 3;
            const midi = q === 0 ? 64.05 : q === 1 ? 61.97 : 62 + 1.9 * Math.min(1, Math.max(0, (s - 0.5) / 0.4));
            fase += (2 * Math.PI * 440 * 2 ** ((midi - 69) / 12)) / 48000;
            const env = Math.min(1, s / 0.004) * Math.exp(-s / 1.8) * Math.min(1, (2.8 - s) / 0.05 > 0 ? (2.8 - s) / 0.05 : 0);
            for (let h = 1; h < 7; h++) d[i] += (0.12 * env * Math.sin(fase * h)) / h;
        }
        return b;
    };
}

(async () => {
    await new Promise((r) => server.listen(0, r));
    const url = `http://localhost:${server.address().port}/`;
    const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
    const errori = [];
    async function apri(finto = true) {
        const c = await browser.newContext({ viewport: { width: 393, height: 780 }, deviceScaleFactor: 1, acceptDownloads: true });
        const p = await c.newPage();
        p.on("pageerror", (e) => errori.push(String(e))); p.on("console", (m) => m.type() === "error" && errori.push(m.text()));
        if (finto) await p.addInitScript(microfonoFinto, { RITARDO, DOPO });
        await p.goto(url); await p.click("#accendi"); await p.waitForSelector("#elenco:not([hidden])");
        return p;
    }
    async function una(i, prima, scatto) {
        const p = await apri();
        if (prima) await p.evaluate(prima);
        await p.click(`#prove li:nth-child(${i}) button`);
        if (scatto) setTimeout(() => p.screenshot({ path: `${suoni}/durante-${i}.png` }).catch(() => {}), scatto);
        await p.waitForSelector("#elenco:not([hidden])", { timeout: 100000 });
        await p.screenshot({ path: `${suoni}/dopo-${i}.png`, fullPage: true });
        console.log(`--- ${i}\n` + (await p.textContent(`#prove li:nth-child(${i})`)));
        const [d] = await Promise.all([p.waitForEvent("download"), p.click("#salva")]);
        await d.saveAs(`${suoni}/prova-${i}.zip`);
    }
    await Promise.all([
        una(1, async () => { const b = await carica("note.wav"); document.querySelector("#prove button").addEventListener("click", () => suona(b)); }, 30000),
        una(2, async () => { window.la = await carica("la.wav"); }, 30000),
        una(3, null, 6000),
        una(4, async () => { const b = bending(); document.querySelector("#prove li:nth-child(4) button").addEventListener("click", () => suona(b)); }, 9200),
    ]);
    console.log("errori:", errori);
    await browser.close();
    server.close();
})().catch((e) => { console.error(e); process.exit(1); });
