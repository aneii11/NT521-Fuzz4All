function F0() {
    if (!new.target) { throw 'must be called with new'; }
    function f3(a4, a5, a6) {
        const v8 = Date.setTime;
        const v9 = (6)[0];
        (v9 >>> v9) + v8;
        return Date;
    }
    f3(6, 6, F0);
    %OptimizeMaglevOnNextCall(f3);
}
const v13 = new F0();
const v14 = v13.constructor;
new v14(v14, v13, v14, v14, v14);
new F0();
