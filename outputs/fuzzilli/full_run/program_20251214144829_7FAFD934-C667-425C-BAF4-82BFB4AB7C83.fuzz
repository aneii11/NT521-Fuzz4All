const v3 = new Int32Array();
const v4 = v3.constructor;
try { new v4(-38786n); } catch (e) {}
function F6(a8, a9) {
    if (!new.target) { throw 'must be called with new'; }
    const v10 = this.constructor;
    try { new v10(-38786n); } catch (e) {}
    a8 - a8;
    this.a = a8;
}
const v13 = new F6(18);
const v14 = v13.constructor;
new v14(18, v14);
new F6();
function F17(a19, a20, a21, ...a22) {
    if (!new.target) { throw 'must be called with new'; }
    a21.constructor();
}
new F17(v13, F17, F6);
const v26 = Temporal.PlainTime;
const v29 = v26.from({ hour: 25 });
try { v29.valueOf(); } catch (e) {}
