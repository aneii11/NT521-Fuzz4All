function f0() {
    return f0;
}
async function f1(a2, a3) {
    const t4 = a3.constructor;
    t4();
    return a2;
}
f1(f0, f1);
