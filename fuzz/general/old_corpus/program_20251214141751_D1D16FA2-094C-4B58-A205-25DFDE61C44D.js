function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v5 = this.constructor;
    try { new v5(this); } catch (e) {}
    a3 | a3;
    this.f = 3358;
}
const v8 = new F1(F1, 3358);
const v9 = new F1(3358, v8);
v9.f = v9;
const v12 = new Date("b");
v12.toTimeString();
