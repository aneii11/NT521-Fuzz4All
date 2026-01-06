function f0() {
    return f0;
}
function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
}
Object.defineProperty(F1, "roundingMode", { writable: true, value: f0 });
const t7 = Temporal.PlainTime;
const v7 = new t7();
try { v7.round(F1); } catch (e) {}
