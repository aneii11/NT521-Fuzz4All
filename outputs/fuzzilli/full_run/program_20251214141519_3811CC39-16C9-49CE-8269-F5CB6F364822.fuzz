function F0() {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = new Int16Array(6);
    function f5(a6, a7, a8) {
        return v4[0];
    }
    f5();
    %OptimizeMaglevOnNextCall(f5);
}
new F0();
new F0();
new F0();
