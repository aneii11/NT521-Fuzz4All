const v2 = [-0.0];
const v3 = [Uint8Array,Uint8Array];
const v5 = new Uint16Array(14);
function F6(a8, a9) {
    if (!new.target) { throw 'must be called with new'; }
    const v10 = this.constructor;
    try { new v10(v5, a9); } catch (e) {}
    a8.fill(a9);
}
new F6(v2, Uint8Array);
new F6(v3);
