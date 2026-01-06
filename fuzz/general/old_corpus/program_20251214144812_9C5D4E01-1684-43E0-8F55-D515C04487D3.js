const v1 = new WeakMap();
const v4 = new Float64Array(2655);
function F5(a7, a8) {
    if (!new.target) { throw 'must be called with new'; }
    this.g = v4;
}
const v9 = new F5(v1, WeakMap);
v1.toString = v4;
function f10(a11, a12, a13) {
    delete this[a12];
    function f16(a17, a18) {
        return a11;
    }
    f16();
    return f16;
}
const v22 = [v9,v1];
new Worker(f10, { arguments: v22, type: "function" });
