const v2 = ArrayBuffer.prototype.slice;
try { v2.call(); } catch (e) {}
