const v1 = Array();
function F2(a4) {
    if (!new.target) { throw 'must be called with new'; }
}
new F2(F2);
function F6(a8, a9, ...a10) {
    if (!new.target) { throw 'must be called with new'; }
    try { new this(this, a10); } catch (e) {}
    a9.length;
}
new F6(Array, F2);
F6.length = F6;
function f14() {
}
const v15 = f14?.constructor;
try { v15(v1); } catch (e) {}
for (let v17 = 0; v17 < 5; v17++) {
    class C18 extends f14 {
        toString(a20, a21, a22) {
        }
    }
}
function F23() {
    if (!new.target) { throw 'must be called with new'; }
}
function F25(a27, a28) {
    if (!new.target) { throw 'must be called with new'; }
    const v29 = this.constructor;
    try { new v29(F23); } catch (e) {}
}
const v31 = new F25(F23);
const v34 = new Float64Array(2408);
for (const v35 of v34) {
    v35 ^ v35;
}
new F25(v31);
