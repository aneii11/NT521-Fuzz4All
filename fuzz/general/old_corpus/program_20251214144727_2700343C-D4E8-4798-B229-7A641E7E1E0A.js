function F4(a6, ...a7) {
    if (!new.target) { throw 'must be called with new'; }
    with ("o") {
        function f8(a9, a10) {
            return this;
        }
    }
}
function f11(a12, a13, a14) {
    return F4;
}
const v16 = Intl.DisplayNames;
try { new v16(f11, F4); } catch (e) {}
