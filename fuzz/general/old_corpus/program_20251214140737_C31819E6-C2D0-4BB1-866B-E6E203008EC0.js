const v4 = new SharedArrayBuffer(10, { maxByteLength: 10 });
const v6 = new Uint8Array(v4);
v6[9];
