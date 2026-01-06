const v1 = ["string","string"];
function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    a4[1] = a4;
    const v6 = this.constructor;
    v6.caller = v6;
    try { new v6(a5, a5); } catch (e) {}
    this.a = a5;
}
new F2(v1, F2);
const v9 = new F2(F2, F2);
const t11 = v9.a;
new t11(v9, v1);
for (const v13 of [0.36154714052878734,9.005227240017398]) {
}
