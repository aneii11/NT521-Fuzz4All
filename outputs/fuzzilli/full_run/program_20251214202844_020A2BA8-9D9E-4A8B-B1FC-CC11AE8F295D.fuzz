function f1() {
    return BigInt64Array;
}
function F2(a4) {
    if (!new.target) { throw 'must be called with new'; }
    this.apply = f1;
    let v6;
    try { v6 = this.apply(BigInt64Array, F2, this, F2, BigInt64Array); } catch (e) {}
    function f7(a8) {
        return v6;
    }
    const v11 = new Int16Array(3832);
    for (const v12 of v11) {
        f7(f1);
    }
}
new F2();
