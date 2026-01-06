function F2(a4, ...a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = (37789n).constructor;
    try { v6.asUintN(F2, 10000); } catch (e) {}
}
new F2(10000, F2, 37789n, 10000);
