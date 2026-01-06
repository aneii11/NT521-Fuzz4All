function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = this.constructor;
    try { new v4(); } catch (e) {}
}
let v6;
try { v6 = F0.call(); } catch (e) {}
new F0(v6, F0);
const v8 = new F0(v6, v6);
new F0();
const v10 = [-302.31610371566603,-1000000000.0,-4.0,-1.7605140765764737,-2.220446049250313e-16,0.3185298170783183,-4.0,0.39295251641841356];
const v12 = new Date();
v12.setFullYear(v10);
function F14(a16, a17) {
    if (!new.target) { throw 'must be called with new'; }
    function f18() {
        for (; v6;) {
            class C20 extends Uint8Array {
            }
            new C20();
        }
        class C22 {
        }
        return Date;
    }
    f18();
    %OptimizeFunctionOnNextCall(f18);
}
F0.prototype = F14;
const v24 = new F14();
const t30 = v24.constructor;
new t30();
new F14(v8, v10);
