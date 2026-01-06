const v1 = %ConstructThinString("Long enoµgh 2-byte string");
const v4 = SharedArrayBuffer.prototype.slice;
try { v4.apply(v1); } catch (e) {}
