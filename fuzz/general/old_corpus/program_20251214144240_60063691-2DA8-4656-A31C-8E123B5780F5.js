let v0 = 3;
function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    this[16] %= v0;
}
const v6 = new F2();
const v9 = new Float32Array(227);
for (const v10 of v9) {
    const v12 = Temporal.PlainTime;
    let v13 = new v12();
    let v14 = /\ud808\udf45*/isy;
    ({"a":v13,"b":v0,"f":F2,...v14} = v6);
    Temporal.toString = v12;
    for (let v15 = 0; v15 < 25; v15++) {
    }
    try { v12.compare(); } catch (e) {}
}
