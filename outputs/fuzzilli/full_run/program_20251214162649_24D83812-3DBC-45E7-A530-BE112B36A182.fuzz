function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
function F5(a7) {
    if (!new.target) { throw 'must be called with new'; }
}
const v8 = new F5(-4294967297);
function f9(a10, a11) {
    return -4294967297;
}
function F12() {
    if (!new.target) { throw 'must be called with new'; }
    function f14(a15, a16) {
        a16[Symbol.toPrimitive] = f9;
        const v19 = { b: a16, f: F0, [a16]: -4294967297, __proto__: a16 };
        v19.length = v19;
        return v19;
    }
    f14(1463, f14(232, v8));
}
new F12();
