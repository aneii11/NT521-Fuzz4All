const v2 = [true,129];
const v6 = new Proxy(v2, { defineProperty: Object });
v6[1] = v6;
