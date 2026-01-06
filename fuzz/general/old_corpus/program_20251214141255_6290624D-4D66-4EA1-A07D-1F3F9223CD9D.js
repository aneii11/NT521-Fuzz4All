function f1() {
    const v3 = Intl.Collator;
    v3("tg", { numeric: true, sensitivity: "accent" }).resolvedOptions();
    return f1;
}
class C10 {
}
const v11 = Symbol.iterator;
C10[v11] = f1;
function f12() {
    try { new Uint16Array(C10); } catch (e) {}
    return v11;
}
C10.constructor = f12;
const t14 = C10.constructor;
t14();
