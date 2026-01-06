function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
const v2 = new F0();
const v6 = new BigUint64Array(229);
for (const v7 in v6) {
    function f8(a9, ...a10) {
        function F11(a13, a14, ...a15) {
            if (!new.target) { throw 'must be called with new'; }
        }
        new F11(-2.220446049250313e-16, a9, v7, v2);
        return F0;
    }
    f8.call();
}
