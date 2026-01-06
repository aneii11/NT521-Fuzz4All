function F1(a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    this.propertyIsEnumerable();
    const v7 = this.constructor;
    try { new v7(Date); } catch (e) {}
    this.a = a3;
}
const v9 = new F1(F1);
const t8 = v9.a;
new t8();
new F1();
