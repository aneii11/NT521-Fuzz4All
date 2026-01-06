function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = this.constructor;
    v6.caller = v6;
    for (let v7 = 0; v7 < 10; v7++) {
    }
    "m" << "m";
    try { new v6(a5, v6); } catch (e) {}
    this.a = a5;
}
new F2("string", F2);
const v11 = new F2(F2, F2);
const t12 = v11.a;
new t12();
