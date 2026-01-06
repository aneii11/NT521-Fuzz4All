const v0 = /(?<a>(?<b>(?<c>(?<d>.).).).)/idmg;
function F1() {
    if (!new.target) { throw 'must be called with new'; }
    function f3() {
        return v0;
    }
    function f4(a5) {
        v0.exec();
        return F1;
    }
    Object.defineProperty(this, "f", { configurable: true, enumerable: true, get: f3, set: f4 });
    this.f = v0;
}
new F1();
