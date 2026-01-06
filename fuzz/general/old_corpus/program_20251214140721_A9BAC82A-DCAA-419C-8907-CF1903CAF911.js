function f0() {
    for (let v1 = 0; v1 < 5; v1++) {
        const v2 = v1 ** v1;
        v2 << v2;
    }
    return f0;
}
f0();
const v5 = f0();
function F6(a8, a9) {
    if (!new.target) { throw 'must be called with new'; }
    a9(F6, a9, a8.call(), this, f0);
    f0();
    %OptimizeFunctionOnNextCall(f0);
    f0();
}
new F6(v5, v5);
