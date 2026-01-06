function F0(a2, a3, ...a4) {
    if (!new.target) { throw 'must be called with new'; }
}
function F5(a7, a8, ...a9) {
    if (!new.target) { throw 'must be called with new'; }
    const v10 = this?.constructor;
    try { new v10(); } catch (e) {}
    try { a9.at(F0); } catch (e) {}
}
let v13;
try { v13 = new F5(); } catch (e) {}
let v14;
try { v14 = new F5(); } catch (e) {}
try { new F5(); } catch (e) {}
try { new F5(v14, F0, v13, v14); } catch (e) {}
