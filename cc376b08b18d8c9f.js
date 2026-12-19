class _6g extends AudioWorkletProcessor {
constructor() {
super();
this.chunks = []; this.offset = 0; this.consumed = 0; this.underruns = 0; this.since = 0;
this.port.onmessage = e => { this.chunks.push(e.data); };
}
process(inputs, outputs) {
const out = outputs[0], left = out[0], right = out[1] || out[0];
for (let i = 0; i < left.length; i++) {
const chunk = this.chunks[0];
if (!chunk) { left[i] = 0; right[i] = 0; if (i === 0) this.underruns++; continue; }
left[i] = chunk[this.offset]; right[i] = chunk[this.offset + 1];
this.offset += 2; this.consumed++;
if (this.offset >= chunk.length) { this.chunks.shift(); this.offset = 0; }
}
this.since += left.length;
if (this.since >= 512) { this.port.postMessage({ consumed: this.consumed, underruns: this.underruns }); this.since = 0; }
return true;
}
}
registerProcessor('p0', _6g);