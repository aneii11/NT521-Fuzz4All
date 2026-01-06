function F1(a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    this.h = "resolvedOptions";
}
const v6 = new F1();
const v7 = new F1("resolvedOptions", v6, "resolvedOptions");
function f8(a9, a10, a11, a12) {
    const v13 = { ...a9, __proto__: F1 };
    return a11;
}
f8(v7);
f8(v6);
f8(F1);
