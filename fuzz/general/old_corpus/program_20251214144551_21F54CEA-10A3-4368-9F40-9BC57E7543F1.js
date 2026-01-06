function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
const v2 = new F0();
function F5(a7, a8, a9, a10) {
    if (!new.target) { throw 'must be called with new'; }
    async function* f11(a12, a13, a14) {
        return a10;
    }
    const v15 = f11.constructor;
    try { v15(a10); } catch (e) {}
}
new F5(2282, -256, F0, v2);
