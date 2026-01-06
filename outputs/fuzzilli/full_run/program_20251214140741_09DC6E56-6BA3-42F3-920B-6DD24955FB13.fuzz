function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = this.constructor;
    try { v6(a5, WeakSet); } catch (e) {}
    a5.prototype = a5;
}
const v8 = new F2(F2, F2);
new F2(v8, "string");
