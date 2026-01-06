const v0 = async (a1, a2) => {
    return v0;
};
function f3() {
    return v0;
}
function F4(a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    const v8 = v0.constructor;
    try { v8(a7, a6); } catch (e) {}
}
new F4(f3, F4);
