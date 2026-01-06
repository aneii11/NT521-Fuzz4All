function F1(a3, a4, a5, ...a6) {
    if (!new.target) { throw 'must be called with new'; }
}
Object.defineProperty(F1, 2375, { writable: true, value: WeakSet });
Object.entries(F1);
