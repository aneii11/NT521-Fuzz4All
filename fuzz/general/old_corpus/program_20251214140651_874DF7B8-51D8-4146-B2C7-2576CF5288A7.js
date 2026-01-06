function f0(a1, a2) {
    return f0;
}
const v5 = new Uint8Array();
function F6(a8, a9) {
    if (!new.target) { throw 'must be called with new'; }
    const v10 = this.constructor;
    try { new v10(); } catch (e) {}
    const v13 = {
        valueOf() {
            Object.defineProperty(a8, 4096, { writable: true, configurable: true, get: Date, set: f0 });
            return this;
        },
    };
    this.d = v5;
}
new F6();
new F6();
