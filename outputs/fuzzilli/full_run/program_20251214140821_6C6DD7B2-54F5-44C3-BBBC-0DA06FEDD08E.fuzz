function f0() {
    for (let v1 = 0; v1 < 5; v1++) {
        let v2 = v1 ** v1;
        v2++;
        v2 << v2;
    }
    return f0;
}
const v5 = f0();
const v6 = f0();
function F7(a9, a10) {
    if (!new.target) { throw 'must be called with new'; }
    const v11 = a9.call(v6, a9, v5);
    a10(v5, v11, v5, v11);
    f0();
    %OptimizeFunctionOnNextCall(f0);
    f0();
}
new F7(v6, v6);
