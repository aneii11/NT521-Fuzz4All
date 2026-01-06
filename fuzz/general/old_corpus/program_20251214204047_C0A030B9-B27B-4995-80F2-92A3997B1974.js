const v1 = [1.7976931348623157e+308,1000.0,-1000000000.0];
function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = this.constructor;
    try { new v6(v1, v1); } catch (e) {}
    a5[1];
    a5.c = v1;
}
new F2(9007199254740991, v1);
new F2(v1, 9007199254740991);
