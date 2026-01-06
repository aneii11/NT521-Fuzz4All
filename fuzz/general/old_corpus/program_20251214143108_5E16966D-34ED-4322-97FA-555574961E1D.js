function F0() {
    if (!new.target) { throw 'must be called with new'; }
    let v1 = this;
    for (let v2 = 0; v2 < 5; v2++) {
        for (let i5 = 0, i6 = 10;
            (() => {
                i5 < i6;
                function F8(a10, a11) {
                    if (!new.target) { throw 'must be called with new'; }
                }
                F8[1] = v2;
                Reflect.construct(SharedArrayBuffer, F8);
                return v1;
            })();
            (() => {
                v1--;
                const v18 = [1000.0,682.414576833075,-8.481129107516557,NaN,2.2250738585072014e-308,-989340.2943415464,-9.498102450587223e+307,-562.1510175272044];
                const v19 = /O/isdym;
                function f20() {
                    return v18;
                }
                function f21() {
                    return v2;
                }
                function f22(a23) {
                    function F24(a26, a27, a28, ...a29) {
                        if (!new.target) { throw 'must be called with new'; }
                    }
                    F24 >>> v2;
                    return i5;
                }
                Object.defineProperty(v19, "p29", { get: f21, set: f22 });
                for (let v31 = 0; v31 < 50; v31++) {
                    for (let v32 = 0; v32 < 32; v32++) {
                        v19["p" + v32] = v32;
                    }
                }
            })()) {
        }
    }
}
new F0();
