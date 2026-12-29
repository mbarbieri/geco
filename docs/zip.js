// Un archivio zip senza compressione, e un file WAV a 16 bit.
const TABELLA = Uint32Array.from({ length: 256 }, (_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1;
    return n;
});

function crc(bytes) {
    let c = ~0;
    for (const b of bytes) c = TABELLA[(c ^ b) & 255] ^ (c >>> 8);
    return ~c >>> 0;
}

export function wav(audio, frequenza) {
    const testa = new DataView(new ArrayBuffer(44));
    const scrivi = (dove, testo) => [...testo].forEach((c, i) => testa.setUint8(dove + i, c.charCodeAt(0)));
    scrivi(0, "RIFF"); testa.setUint32(4, 36 + audio.byteLength, true); scrivi(8, "WAVEfmt ");
    testa.setUint32(16, 16, true); testa.setUint16(20, 1, true); testa.setUint16(22, 1, true);
    testa.setUint32(24, frequenza, true); testa.setUint32(28, frequenza * 2, true); testa.setUint16(32, 2, true); testa.setUint16(34, 16, true);
    scrivi(36, "data"); testa.setUint32(40, audio.byteLength, true);
    const file = new Uint8Array(44 + audio.byteLength);
    file.set(new Uint8Array(testa.buffer));
    file.set(new Uint8Array(audio.buffer, audio.byteOffset, audio.byteLength), 44);
    return file;
}

/** files: { nome: Uint8Array } */
export function zip(files, data = new Date()) {
    const parti = [], indice = [];
    const ora = (data.getHours() << 11) | (data.getMinutes() << 5) | (data.getSeconds() >> 1);
    const giorno = ((data.getFullYear() - 1980) << 9) | ((data.getMonth() + 1) << 5) | data.getDate();
    let dove = 0, lungo = 0;
    for (const [nome, bytes] of Object.entries(files)) {
        const n = new TextEncoder().encode(nome);
        const comune = (v, o) => {
            v.setUint16(o, 20, true); v.setUint16(o + 2, 0x800, true); v.setUint16(o + 6, ora, true); v.setUint16(o + 8, giorno, true);
            v.setUint32(o + 10, crc(bytes), true); v.setUint32(o + 14, bytes.length, true); v.setUint32(o + 18, bytes.length, true); v.setUint16(o + 22, n.length, true);
        };
        const l = new DataView(new ArrayBuffer(30));
        l.setUint32(0, 0x04034B50, true); comune(l, 4);
        const c = new DataView(new ArrayBuffer(46));
        c.setUint32(0, 0x02014B50, true); c.setUint16(4, 20, true); comune(c, 6); c.setUint32(42, dove, true);
        parti.push(l.buffer, n, bytes);
        indice.push(c.buffer, n);
        dove += 30 + n.length + bytes.length;
        lungo += 46 + n.length;
    }
    const f = new DataView(new ArrayBuffer(22));
    const quanti = Object.keys(files).length;
    f.setUint32(0, 0x06054B50, true); f.setUint16(8, quanti, true); f.setUint16(10, quanti, true); f.setUint32(12, lungo, true); f.setUint32(16, dove, true);
    return new Blob([...parti, ...indice, f.buffer], { type: "application/zip" });
}
