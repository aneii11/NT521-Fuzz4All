const v4 = new ArrayBuffer(1024, { maxByteLength: 1024 });
const v6 = new Uint8Array(v4);
v6[3] ^= 5;
