const v1 = new WeakSet();
Uint8Array[0] = v1;
try { new BigUint64Array(Uint8Array); } catch (e) {}
