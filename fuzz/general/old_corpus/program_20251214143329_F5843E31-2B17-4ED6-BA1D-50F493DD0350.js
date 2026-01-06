const v1 = Date.prototype;
const v2 = v1.setUTCMinutes;
try { v2.apply(v1); } catch (e) {}
