function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    a4 >>> a4;
    this.e = a5;
}
const v7 = new F2(-787372.1807044942, F2);
const v8 = v7.e;
try { new v8(-128n); } catch (e) {}
