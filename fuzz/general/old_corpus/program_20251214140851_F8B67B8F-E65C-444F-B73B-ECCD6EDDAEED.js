%SetAllocationTimeout(-1, 33);
function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = this.constructor;
    try { new v6(); } catch (e) {}
}
new F2(F2, 33);
