const v2 = new Uint8ClampedArray();
const v3 = v2.fill;
try { v3(Uint8ClampedArray, v3); } catch (e) {}
function F7(a9, a10) {
    if (!new.target) { throw 'must be called with new'; }
    a10.f;
    const v12 = this.constructor;
    try { new v12(F7, Symbol); } catch (e) {}
}
new F7(v3, v3);
new F7(-33139n, 118261.4975818689);
