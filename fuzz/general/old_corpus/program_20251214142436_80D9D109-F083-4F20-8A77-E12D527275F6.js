function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
    function f4() {
        return f4;
    }
    function f5(a6) {
        [536870912];
        ("-2").substring([1000.0,-5.0,-Infinity]);
        return a2;
    }
    Object.defineProperty(this, "p20", { configurable: true, get: f4, set: f5 });
}
const v12 = new F0(F0, F0);
const v15 = new Float32Array(227);
for (const v16 of v15) {
    for (let v17 = 0; v17 < 25; v17++) {
        v12["p" + v17] = v17;
    }
}
