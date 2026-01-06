function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
}
function F6(a8, a9, a10, a11) {
    if (!new.target) { throw 'must be called with new'; }
    for (let i = 0; i < 5; i++) {
        for (let i = 0; i < 10; i++) {
            function f12(a13, a14, a15) {
                try { a15(); } catch (e) {}
                ([a14])[0];
            }
            f12(f12, a8);
        }
    }
}
const v20 = new F6();
const t16 = v20.constructor;
new t16(F0);
