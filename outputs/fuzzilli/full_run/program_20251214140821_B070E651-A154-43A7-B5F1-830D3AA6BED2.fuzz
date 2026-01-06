function F0() {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = new BigUint64Array();
    function f5() {
        return v4;
    }
    v4.toString = f5;
    try { v4.copyWithin(-1, v4); } catch (e) {}
}
new F0();
