const v0 = {};
function F1(a3) {
    if (!new.target) { throw 'must be called with new'; }
    try {
        v0.setFullYear();
    } catch(e5) {
        e5.stack;
    }
}
const v7 = new F1();
gc();
function F10(a12, a13, a14) {
    if (!new.target) { throw 'must be called with new'; }
}
new F10();
function f16() {
    const t16 = v7.constructor;
    new t16();
}
function F19(a21, ...a22) {
    if (!new.target) { throw 'must be called with new'; }
}
function f23() {
}
const v24 = {};
v24.set = f16;
const v26 = new Proxy(F19, v24);
v26.valueOf = f23;
