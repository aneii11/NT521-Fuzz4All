const v1 = [-65535n];
function f2() {
    const v4 = new Int8Array();
    return v4;
}
function F5(a7, a8) {
    if (!new.target) { throw 'must be called with new'; }
    const v10 = a7().constructor;
    try { new v10(v1); } catch (e) {}
}
new F5(f2);
