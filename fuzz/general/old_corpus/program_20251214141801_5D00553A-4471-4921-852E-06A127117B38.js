const v3 = [1.0600081022820442e+308,246.6898594789884,2.0,-914.0378696700284];
function f4() {
    return v3;
}
function F7(a9, a10) {
    if (!new.target) { throw 'must be called with new'; }
    const v11 = this.constructor;
    try { new v11(v3, this); } catch (e) {}
    a10 | a10;
    this.g = a9;
}
new F7();
const v15 = new F7(f4);
v15.g();
%MajorGCForCompilerTesting();
~65535;
try { (128).apply(); } catch (e) {}
