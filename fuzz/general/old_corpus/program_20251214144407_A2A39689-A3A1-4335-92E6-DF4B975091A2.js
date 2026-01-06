function F3(a5, a6, ...a7) {
    if (!new.target) { throw 'must be called with new'; }
    const v8 = this.constructor;
    v8.prototype = v8;
}
const v9 = new F3(4294967295, F3, 199);
const v10 = new F3();
function F11(a13, a14, a15) {
    if (!new.target) { throw 'must be called with new'; }
    a14.name = a14;
    const v16 = this.constructor;
    try { new v16(a14, "n"); } catch (e) {}
}
new F11(199, v9);
new F11(4294967295, v10);
