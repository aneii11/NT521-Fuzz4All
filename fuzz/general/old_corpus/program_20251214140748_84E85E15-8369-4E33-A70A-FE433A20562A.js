function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    try { new this(); } catch (e) {}
    const t3 = ("9007199254740991").constructor;
    new t3();
}
new F1();
new F1();
