function F0(a2, ...a3) {
    if (!new.target) { throw 'must be called with new'; }
}
const v4 = new F0(F0, F0, F0, F0, F0, F0);
const v7 = new Uint8Array(3447);
for (const v8 of v7) {
}
v4 ^ 47811;
function f11(a12, a13, a14) {
    const v16 = Intl.DateTimeFormat;
    const v19 = {
        get dateStyle() {
            return Intl;
        },
    };
    return v16("dz", v19);
}
try { f11(v7, v4, 3447); } catch (e) {}
