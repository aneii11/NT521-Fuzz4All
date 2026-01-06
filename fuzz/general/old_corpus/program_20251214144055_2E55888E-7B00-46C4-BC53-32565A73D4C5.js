function F0(a2, a3, ...a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v9 = new Int16Array(786);
    for (const v10 in v9) {
        function f11(a12, a13, a14, a15) {
            a14 & a14;
            return f11;
        }
        const v17 = f11();
        v17(v17, Uint8ClampedArray, Uint8ClampedArray, f11, Float64Array);
    }
    gc();
}
const v21 = new F0(F0, F0, F0);
const t14 = v21.constructor;
new t14();
