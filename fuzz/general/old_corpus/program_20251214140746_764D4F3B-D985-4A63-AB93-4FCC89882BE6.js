function F1(a3, ...a4) {
    if (!new.target) { throw 'must be called with new'; }
    a4.findLast(Array);
    const v6 = this.constructor;
    try { new v6(a4, F1, v6); } catch (e) {}
}
class C8 extends F1 {
}
new C8();
new C8();
