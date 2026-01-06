function F1(a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    a4 - a4;
    const v7 = this.constructor;
    try { new v7(F1, this); } catch (e) {}
    this.c = WeakSet;
}
new F1();
new F1();
new F1();
