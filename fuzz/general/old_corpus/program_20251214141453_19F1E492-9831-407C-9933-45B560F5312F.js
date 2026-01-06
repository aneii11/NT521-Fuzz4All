const v2 = [3528,256,128,-7,34121];
const v5 = new Float64Array(9);
function F7(a9, a10, a11, a12) {
    if (!new.target) { throw 'must be called with new'; }
    this.g = v5;
    this.h = a11;
}
const v13 = new F7(-14050, v5, v2);
const v14 = new F7(F7, v13, v13);
function F15(a17, a18, a19) {
    if (!new.target) { throw 'must be called with new'; }
    this.b = a19;
}
function f20(a21, a22) {
    function f24(a25) {
        return v5;
    }
    return v14;
}
const v29 = [v14,9];
new Worker(f20, { arguments: v29, type: "function" });
