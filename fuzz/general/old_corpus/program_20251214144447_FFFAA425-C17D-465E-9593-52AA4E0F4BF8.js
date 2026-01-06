function F0(a2, ...a3) {
    if (!new.target) { throw 'must be called with new'; }
}
function F4(a6, a7, a8) {
    if (!new.target) { throw 'must be called with new'; }
}
const v9 = new F4(F4, F0, F0);
const v10 = new F4();
class C11 extends F0 {
    static [v9](a13, a14) {
    }
    static [v10](a16, a17, a18, a19) {
    }
}
