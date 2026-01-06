const v4 = new ArrayBuffer(8, { maxByteLength: 9 });
const v6 = new Uint8Array(v4);
v6[3] = v6;
