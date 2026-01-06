function f0() {
    return f0;
}
function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
}
Object.defineProperty(F1, "b", { configurable: true, enumerable: true, set: f0 });
const v5 = { ...F1 };
