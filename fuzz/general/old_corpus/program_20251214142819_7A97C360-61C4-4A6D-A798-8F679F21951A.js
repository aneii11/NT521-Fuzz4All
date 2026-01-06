function f1() {
    return 4294967296;
}
function F4(a6, a7, a8) {
    if (!new.target) { throw 'must be called with new'; }
}
F4[Symbol.toPrimitive] = f1;
class C11 extends F4 {
    static {
        this[this] ||= -4294967297;
    }
    static [2147483648](a14, a15, a16, a17) {
    }
}
