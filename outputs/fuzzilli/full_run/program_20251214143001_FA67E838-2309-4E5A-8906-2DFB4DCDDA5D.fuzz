function f1(a2, a3) {
    return f1;
}
function F5(a7, a8) {
    if (!new.target) { throw 'must be called with new'; }
    const v10 = {
        valueOf() {
            Object.defineProperty(a7, 4096, { writable: true, configurable: true, get: Date, set: f1 });
            return this;
        },
    };
    try { v10.valueOf(); } catch (e) {}
}
new F5(12);
