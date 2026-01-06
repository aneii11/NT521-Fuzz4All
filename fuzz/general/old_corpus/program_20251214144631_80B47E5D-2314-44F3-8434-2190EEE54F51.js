function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v5 = this?.constructor;
    let v6;
    try { v6 = v5.call(a4); } catch (e) {}
    try { new v5(v6); } catch (e) {}
    try { this.h = a3; } catch (e) {}
}
let v8;
try { v8 = new F1(); } catch (e) {}
let v9;
try { v9 = new F1(F1, v8); } catch (e) {}
const v10 = v9?.constructor;
try { new v10(-14); } catch (e) {}
