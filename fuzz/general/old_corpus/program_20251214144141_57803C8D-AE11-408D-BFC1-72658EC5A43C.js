function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
function F3(a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = this.constructor;
    try { new v7(F0); } catch (e) {}
    const v9 = a5?.constructor;
    try { new v9(); } catch (e) {}
}
new F3(65535, F0);
const v12 = new F3(65535);
new F3(v12);
function F14(a16, a17, a18, a19) {
    if (!new.target) { throw 'must be called with new'; }
    a16.e = a16;
}
new F14(F0);
new F3();
