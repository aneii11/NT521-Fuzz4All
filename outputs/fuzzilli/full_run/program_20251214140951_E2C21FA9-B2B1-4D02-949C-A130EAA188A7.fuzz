function F0(a2, ...a3) {
    if (!new.target) { throw 'must be called with new'; }
    const t2 = a2.constructor;
    t2(a3);
    try { new a2(a2); } catch (e) {}
}
new F0(F0);
