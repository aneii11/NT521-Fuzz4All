class C1 extends Uint8Array {
}
const v2 = C1.prototype;
try { v2.setFromBase64(); } catch (e) {}
