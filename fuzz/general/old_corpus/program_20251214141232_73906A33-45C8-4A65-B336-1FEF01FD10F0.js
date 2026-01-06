const v2 = SharedArrayBuffer.prototype.grow;
try { v2.call(v2); } catch (e) {}
