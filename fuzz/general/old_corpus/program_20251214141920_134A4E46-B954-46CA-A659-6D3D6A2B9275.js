function F0() {
    if (!new.target) { throw 'must be called with new'; }
    this.f = -5381;
    this.a = -5381;
}
new F0();
const v6 = new Uint16Array(256);
function F12(a14, a15, a16, a17) {
    if (!new.target) { throw 'must be called with new'; }
    this.a = a15;
    this.h = a15;
    this.f = a15;
}
const v18 = new F12("findIndex", F0, Uint16Array, 54438);
const v19 = new F12(-1541869516n, Uint16Array, "take", "findIndex");
const v20 = new F12(v19, Uint16Array, v19, -1541869516n);
%MajorGCForCompilerTesting();
for (const v22 in v18) {
    try { v22(54438, -1541869516n, v22, 268435440, v22); } catch (e) {}
    /[a(?:b)a+b1]/yg;
}
v6[v18];
const t21 = "take";
delete t21[13] >>> null;
function f28() {
    return v20;
}
