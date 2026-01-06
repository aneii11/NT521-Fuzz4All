function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
function F3(a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = this.constructor;
    try { new v7(F0); } catch (e) {}
    const v9 = a5?.constructor;
    try { v9(); } catch (e) {}
}
const v11 = new F3(65535);
new F3(v11);
new F3();
Symbol.asyncDispose;
class C16 {
}
gc();
[14,536870912,-1950381972,-17187,-16502,4294967296,-536870912];
