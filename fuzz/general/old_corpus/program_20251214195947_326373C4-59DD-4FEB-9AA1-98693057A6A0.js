const v2 = new Int8Array();
function f4() {
    return 1.2155165826049186e+308;
}
function f5(a6, a7, a8) {
    try { a8.find(a7); } catch (e) {}
    let v10 = 10;
    for (;
        (() => {
            const v11 = v10--;
            function F12(a14, ...a15) {
                if (!new.target) { throw 'must be called with new'; }
            }
            return v11;
        })();
        ) {
    }
    return 1.2155165826049186e+308;
}
f5(1.2155165826049186e+308, 1.2155165826049186e+308, v2);
f5(1.0, 1.0, f4);
%OptimizeMaglevOnNextCall(f5);
f5();
