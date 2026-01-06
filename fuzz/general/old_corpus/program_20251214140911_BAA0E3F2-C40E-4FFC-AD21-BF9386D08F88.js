function F1(a3, a4, a5, ...a6) {
    if (!new.target) { throw 'must be called with new'; }
    Object.defineProperty(a6, 2, { writable: true, value: Symbol });
}
new F1();
