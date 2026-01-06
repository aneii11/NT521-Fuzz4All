function f1() {
}
function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    this.h = a4;
}
new F2();
([F2]).flat();
const v10 = [4294967295,-268435456,65535,4294967296,1613043831,257,9,5,6,0];
function F11(a13, a14) {
    if (!new.target) { throw 'must be called with new'; }
    const v15 = this.__defineGetter__;
    try { new v15(a14); } catch (e) {}
}
new F11(F2, v10);
new F11(-9.76290736512964e+307);
gc({ execution: "async" }).then();
const v26 = new Int8Array(3687);
for (const v27 of v26) {
}
const v30 = new Float64Array(257);
const v31 = v30.constructor;
try { v31(F11, v30); } catch (e) {}
v30[218] = v30;
for (let v33 = 0; v33 < 5; v33++) {
    function f34() {
    }
    new Worker(f34, { type: "function" });
}
