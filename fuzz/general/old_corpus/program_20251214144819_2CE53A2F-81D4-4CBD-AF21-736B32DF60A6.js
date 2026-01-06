function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
const v3 = new F0();
const v4 = new F0();
const v5 = new F0();
v5.b;
new Uint8ClampedArray(242);
/\x60/syvm;
function F11(a13, a14, a15) {
    if (!new.target) { throw 'must be called with new'; }
    const v16 = a14?.constructor;
    try { new v16(); } catch (e) {}
    a15.b = a15;
}
new F11(v4, v3, v5);
const v19 = new F11(v3, v5, v4);
v19.f = v19;
new Float64Array(2);
function F23() {
    if (!new.target) { throw 'must be called with new'; }
}
function F27(a29) {
    if (!new.target) { throw 'must be called with new'; }
}
try {
const t0 = 237219828;
t0(F27);
} catch (e) {}
const v34 = [536870887,-4294967295];
try { v34.flatMap(); } catch (e) {}
const v38 = new Int16Array(3832);
try { v38.findIndex(false); } catch (e) {}
try {
    for (const v40 of v38) {
        v40 >>> v40;
    }
} catch(e42) {
} finally {
}
const v44 = 0n + 0n;
v44 | v44;
async function f46(a47, a48, a49) {
}
[/a{1,2}?/syum,127n];
const v56 = new Uint8Array(16, Uint8Array, Uint8Array);
for (const v57 in v56) {
    function f59() {
    }
    %OptimizeFunctionOnNextCall(f59);
    f59();
}
