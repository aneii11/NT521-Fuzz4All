function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v5 = this.constructor;
    v5.arguments;
    try { new v5(false, false); } catch (e) {}
}
new F1();
