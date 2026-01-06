Symbol.iterator;
function F6(a8, a9, a10) {
    if (!new.target) { throw 'must be called with new'; }
    const v11 = this.constructor;
    v11.caller = v11;
    try { new v11(); } catch (e) {}
}
new F6();
new F6();
