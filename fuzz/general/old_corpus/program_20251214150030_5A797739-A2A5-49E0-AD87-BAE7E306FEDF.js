function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
function F7(a9, a10) {
    if (!new.target) { throw 'must be called with new'; }
    const v11 = this.constructor;
    try { new v11(); } catch (e) {}
    new Float32Array(3555);
}
new F7();
new F7();
