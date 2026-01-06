function f1() {
    return 4294967296;
}
function F3(a5, a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
}
F3[Symbol.toPrimitive] = f1;
class C10 extends F3 {
    static {
        this[this] ||= -4294967297;
    }
    static [4294967296](a13, a14, a15, a16) {
    }
}
