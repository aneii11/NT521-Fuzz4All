function f1() {
    return Map;
}
function F3(a5, ...a6) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = this.constructor;
    try { new v7(f1); } catch (e) {}
    a5.prototype = a5;
    this.a = 0.7154035549937728;
}
new F3(f1);
new F3(Map);
new F3(Map);
new F3(F3);
const v15 = Temporal.PlainDate;
try { new v15("n", "n", Temporal); } catch (e) {}
