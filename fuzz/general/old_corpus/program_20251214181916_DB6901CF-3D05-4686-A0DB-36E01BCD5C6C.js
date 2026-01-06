const v1 = new WeakMap();
const v4 = new Float64Array(2655);
function F5(a7, a8) {
    if (!new.target) { throw 'must be called with new'; }
    this.g = v4;
}
const v9 = new F5(WeakMap, Float64Array);
v9.toJSON = v4;
v1.toString = v4;
function f10(a11, a12, a13) {
    return v1;
}
const v16 = [v9,v1];
new Worker(f10, { arguments: v16, type: "function" });
