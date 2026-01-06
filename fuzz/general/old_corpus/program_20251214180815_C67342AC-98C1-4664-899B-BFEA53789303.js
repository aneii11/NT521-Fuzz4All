function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = this.__lookupSetter__;
    function f7(a8) {
        return a8;
    }
    Object.defineProperty(v6, 0, { set: f7 });
    const v10 = ([-1.0,7.927873403499962,-5.068580031056014e+307,-1000000000000.0,1.3774395934717703e+308,-1000000000.0,-1000000000.0,1000.0,3.4324409583111155]).shift;
    try { v10.apply(v6); } catch (e) {}
}
new F0(F0, F0, F0, F0);
