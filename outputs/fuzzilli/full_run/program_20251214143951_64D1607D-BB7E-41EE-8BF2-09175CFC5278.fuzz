function F0(a2, a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
}
F0.prototype = F0;
const v5 = new F0(F0, F0, F0);
let v6;
try { v6 = v5.bind(v5, F0, v5, v5, v5); } catch (e) {}
const v7 = new F0(v5, v6, v6);
v7.prototype;
