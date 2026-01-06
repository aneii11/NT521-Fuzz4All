function F0() {
    if (!new.target) { throw 'must be called with new'; }
    const v2 = [-469016098,2,536870887,-26398,9007199254740990,13];
    for (let i = 0; i < 10; i++) {
        function f3(a4, a5, a6, a7) {
            const v8 = { ...v2 };
        }
        f3();
        f3();
    }
    function f11() {
    }
    %OptimizeFunctionOnNextCall(f11);
}
new F0();
new F0();
const v14 = [5.0,2.220446049250313e-16,1000000000.0,514226.7752582694];
function F15(a17, a18, a19, a20) {
    if (!new.target) { throw 'must be called with new'; }
    with (v14) {
        if (a18) {
        }
    }
}
new F15(v14);
function F22(...a24) {
    if (!new.target) { throw 'must be called with new'; }
}
const v25 = new F0();
v25.d = v25;
