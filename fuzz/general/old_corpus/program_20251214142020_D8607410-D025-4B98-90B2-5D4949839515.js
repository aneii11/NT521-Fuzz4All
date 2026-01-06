const v2 = {};
v2[65536] = Float32Array;
const v5 = new Proxy(v2, {});
v5[65536] -= 5;
