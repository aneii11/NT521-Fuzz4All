function f1() {
    return Int32Array;
}
let v2;
try { v2 = f1.call(); } catch (e) {}
function F3(a5, ...a6) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = this.constructor;
    v7.bind(v2);
    try { new v7(); } catch (e) {}
}
new F3();
new F3();
