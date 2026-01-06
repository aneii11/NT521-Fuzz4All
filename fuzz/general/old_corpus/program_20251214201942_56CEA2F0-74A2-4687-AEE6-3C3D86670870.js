const v4 = new ArrayBuffer(129, { maxByteLength: 256 });
const v6 = new Uint32Array(v4);
v6[13] = v6;
