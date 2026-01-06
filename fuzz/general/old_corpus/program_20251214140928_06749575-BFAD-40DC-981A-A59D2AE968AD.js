function F1(a3) {
    if (!new.target) { throw 'must be called with new'; }
    Object.defineProperty(this, "constructor", { configurable: true, value: Symbol });
}
const v4 = new F1();
function f5(a6, a7) {
    return a6;
}
Object.defineProperty(v4, "constructor", { configurable: true, enumerable: true, value: f5 });
