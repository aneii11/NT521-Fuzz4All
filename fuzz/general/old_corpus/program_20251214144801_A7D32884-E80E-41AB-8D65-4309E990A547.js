const v1 = Date.now();
const v2 = Date(v1);
function F3(a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = this.constructor;
    try { new v7(); } catch (e) {}
    v2.h /= v1;
}
const v9 = new F3(v2, v1);
new F3(v9, Date);
