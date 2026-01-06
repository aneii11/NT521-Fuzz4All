function F0(a2, ...a3) {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = this.constructor;
    try { new v4(a3); } catch (e) {}
}
new F0(F0, F0);
let v7 = 7n;
v7--;
class C9 extends F0 {
}
new C9();
