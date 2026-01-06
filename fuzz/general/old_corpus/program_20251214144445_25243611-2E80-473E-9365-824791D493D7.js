function f1() {
}
f1[Symbol.toPrimitive] = f1;
function f4() {
}
function F5(...a7) {
    if (!new.target) { throw 'must be called with new'; }
    const v8 = this.constructor;
    v8.d = v8;
    try { new v8(); } catch (e) {}
    try { a7.sort(f1); } catch (e) {}
}
const v11 = new F5(Infinity, f4, f1);
new F5(f4, Infinity, F5, f4, v11);
try { this.createExternalizableTwoByteString(); } catch (e) {}
