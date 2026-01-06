async function f1(a2, a3, a4, a5) {
    return a5;
}
const v6 = f1.constructor;
try { v6(Uint8Array); } catch (e) {}
