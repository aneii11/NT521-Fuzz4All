function F1(a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    a3 < a3;
    const v7 = this.constructor;
    try { new v7(); } catch (e) {}
}
new F1();
new F1("async");
