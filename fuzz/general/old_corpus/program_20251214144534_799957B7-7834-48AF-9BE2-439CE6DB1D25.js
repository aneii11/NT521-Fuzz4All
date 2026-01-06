const v2 = [1.7976931348623157e+308,1e-15,NaN];
const v4 = Symbol.isConcatSpreadable;
v2[v4] = 257;
v2.concat(v2, v4, v4, v2);
with ("z9") {
    function F7(a9, a10, a11, a12) {
        if (!new.target) { throw 'must be called with new'; }
        a10.fill();
    }
    new F7(length, v2);
}
