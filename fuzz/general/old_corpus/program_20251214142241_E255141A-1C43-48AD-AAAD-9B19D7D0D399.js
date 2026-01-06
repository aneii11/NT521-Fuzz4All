function f0() {
    for (let v1 = 0; v1 < 5; v1++) {
        (v1 >> v1) * v1;
        class C4 {
        }
    }
    return f0;
}
const v5 = f0();
function F6(a8, a9) {
    if (!new.target) { throw 'must be called with new'; }
    f0();
    %OptimizeFunctionOnNextCall(f0);
    f0();
}
new F6(v5, v5);
