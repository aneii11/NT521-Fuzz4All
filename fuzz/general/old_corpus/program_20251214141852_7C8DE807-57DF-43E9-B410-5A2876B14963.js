const v1 = Date.prototype;
const v2 = v1.setUTCDate;
try { v2.apply(v1); } catch (e) {}
