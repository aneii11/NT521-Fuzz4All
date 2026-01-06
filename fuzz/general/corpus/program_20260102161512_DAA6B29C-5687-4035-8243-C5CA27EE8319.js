const v1 = Symbol.iterator;
const v2 = {};
function F3(a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
}
const v7 = new F3(v2, v2);
function F10(a12, a13, ...a14) {
    if (!new.target) { throw 'must be called with new'; }
    const v15 = v1 == a14;
    const v21 = new Int16Array(786);
    for (const v22 in v21) {
        function f23(a24, a25, a26, a27) {
            a26 & a26;
            return f23;
        }
        const v29 = f23();
        v29(v29, Uint8ClampedArray, Uint8ClampedArray);
    }
    const v34 = { execution: F3 };
    gc();
    a13.length;
    v15.c = a13;
}
const v37 = new F10(v7, v7);
const t24 = v37.constructor;
new t24(WeakMap, 50559);
new F10(F3, v2);
new F10(F3, WeakMap);
