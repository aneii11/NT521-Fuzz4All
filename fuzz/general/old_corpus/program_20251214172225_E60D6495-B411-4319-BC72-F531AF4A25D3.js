function F1() {
    if (!new.target) { throw 'must be called with new'; }
    this.a = -10;
}
const v4 = new F1();
function F6(a8, a9, a10) {
    if (!new.target) { throw 'must be called with new'; }
    const v11 = this.constructor;
    try { new v11(-536870912); } catch (e) {}
    const v13 = a8.a;
    v13 - v13;
}
const v15 = new F6(v4);
v15.constructor;
