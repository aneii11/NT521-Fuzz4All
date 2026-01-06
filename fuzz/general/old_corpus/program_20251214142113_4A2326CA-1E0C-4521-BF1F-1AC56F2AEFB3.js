function F1(a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = new WeakRef(Uint32Array);
    v7.deref();
}
new F1();
