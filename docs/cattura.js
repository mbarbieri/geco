// Raccoglie il microfono in blocchi di 10 ms e li manda all'ascolto, con il numero del loro primo campione.
// Quel numero viene dallo stesso orologio che suona i clic: così ciò che si sente e ciò che si suona si confrontano.
class Cattura extends AudioWorkletProcessor {
    constructor(options) {
        super();
        this.size = options.processorOptions.blocco;
        this.block = new Float32Array(this.size);
        this.filled = 0;
        this.start = -1;
        this.next = -1;
        this.lost = 0;
        this.port.onmessage = ({ data }) => { this.out = data; };
    }

    process(inputs) {
        const input = inputs[0][0];
        const length = input ? input.length : 128;
        // Un salto dell'orologio è audio perso: si riempie di silenzio, così i tempi restano giusti.
        if (this.next >= 0 && currentFrame > this.next) {
            this.lost += currentFrame - this.next;
            this.add(null, currentFrame - this.next, this.next);
        }
        this.add(input, length, currentFrame);
        this.next = currentFrame + length;
        return true;
    }

    add(samples, length, frame) {
        for (let i = 0; i < length; i++) {
            if (this.filled === 0) this.start = frame + i;
            this.block[this.filled++] = samples ? samples[i] : 0;
            if (this.filled === this.size) {
                this.out?.postMessage({ inizio: this.start, campioni: this.block, persi: this.lost }, [this.block.buffer]);
                this.block = new Float32Array(this.size);
                this.filled = 0;
            }
        }
    }
}
registerProcessor("cattura", Cattura);
