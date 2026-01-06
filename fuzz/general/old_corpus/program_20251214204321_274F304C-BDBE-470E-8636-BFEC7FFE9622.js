Symbol.iterator;
function F2(a4, a5, a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    for (let i = 0; i < 50; i++) {
        function f8(a9, a10, a11) {
            [];
        }
        f8();
    }
}
new F2(F2, F2, F2, F2);
const v17 = new Int16Array(786);
for (const v18 in v17) {
}
