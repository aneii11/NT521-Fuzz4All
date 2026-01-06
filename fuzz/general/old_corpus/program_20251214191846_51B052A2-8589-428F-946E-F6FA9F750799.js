const v2 = {};
function f3() {
}
function F5(a7, a8, a9, a10) {
    if (!new.target) { throw 'must be called with new'; }
    const v11 = this.constructor;
    try { new v11(-10); } catch (e) {}
    const v13 = a7.constructor;
    v13[Symbol.toPrimitive] = f3;
    v13 >>> v13;
}
const v16 = new F5(0);
const t12 = v16.constructor;
new t12(Symbol);
const v19 = new F5(F5);
const t15 = v19.constructor;
new t15(v2);
