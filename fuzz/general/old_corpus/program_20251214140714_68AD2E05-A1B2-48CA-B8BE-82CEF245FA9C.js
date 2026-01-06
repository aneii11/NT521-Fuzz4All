function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
    this.f = a2;
}
F0.__defineSetter__;
Symbol.description;
function F8() {
    if (!new.target) { throw 'must be called with new'; }
    const v10 = this.constructor;
    try { new v10(); } catch (e) {}
}
new F8();
new F8();
new F8();
function f15(a16, a17, ...a18) {
    class C19 extends F8 {
    }
    new C19();
}
try { f15(); } catch (e) {}
