const v2 = /k()?/gysu;
function F3(a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = this?.constructor;
    try { new v7(F3); } catch (e) {}
    a5--;
    try { this.f = v2; } catch (e) {}
    try { this.b = a5; } catch (e) {}
}
let v10;
try { v10 = new F3(); } catch (e) {}
const v11 = v10?.constructor;
try { new v11(); } catch (e) {}
try { new F3(); } catch (e) {}
try { new F3(v10, 7); } catch (e) {}
