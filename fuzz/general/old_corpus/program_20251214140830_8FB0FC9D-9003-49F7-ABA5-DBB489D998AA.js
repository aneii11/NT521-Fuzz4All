const v1 = [-5020,9,-8401,-65536,9223372036854775807,-1435977519,4,-9223372036854775808];
function f2() {
    return v1;
}
f2.toString = f2;
const t5 = Intl.RelativeTimeFormat;
const v5 = new t5();
try { v5.format(Float32Array, f2); } catch (e) {}
