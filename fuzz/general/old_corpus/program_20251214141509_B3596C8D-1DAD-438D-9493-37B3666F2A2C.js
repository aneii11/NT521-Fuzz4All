function f3() {
    return Int8Array;
}
function f4(a5, a6, a7) {
    -a5;
    a7.e = a7;
    function f9() {
        return f9;
    }
    for (let i = 0; i < 5; i++) {
        Object.defineProperty(Intl, 3, { value: 1.7976931348623157e+308 });
        for (let v12 = 0; v12 < 5; v12++) {
            f9();
        }
    }
    return f4;
}
f4(1.2155165826049186e+308, 1.2155165826049186e+308, Int8Array);
f4(1.0, 1.0, f3);
%OptimizeMaglevOnNextCall(f4);
f4(1.0, 1.0, f3);
