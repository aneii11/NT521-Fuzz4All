const v1 = {};
const v3 = new Proxy(Array, v1);
v1[v3] = v3;
