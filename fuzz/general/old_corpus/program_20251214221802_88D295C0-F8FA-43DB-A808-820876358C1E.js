const v1 = [0];
function F2(a4, a5, a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    new Float64Array(v1);
}
new F2();
