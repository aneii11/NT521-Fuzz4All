function f0(a1, a2, a3) {
    a1 >>> a1;
    function F5(a7, a8) {
        if (!new.target) { throw 'must be called with new'; }
    }
    new F5();
}
const v10 = new f0();
const t8 = v10.constructor;
t8();
%OptimizeMaglevOnNextCall(f0);
f0(v10, f0, f0);
