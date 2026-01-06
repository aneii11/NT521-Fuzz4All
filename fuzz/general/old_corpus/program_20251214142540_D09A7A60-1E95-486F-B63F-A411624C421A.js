function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
    for (let i = 0; i < 10; i++) {
        let v5 = 10;
        for (; v5--;) {
            for (let v7 = 0; v7 < 5; v7++) {
                const t6 = 9007199254740991;
                t6[v7] = v7;
            }
        }
    }
}
const v8 = new F0(F0, F0);
const v11 = new Float32Array(227);
for (const v12 of v11) {
    const v15 = new Uint8Array(3447);
    for (const v16 of v15) {
    }
    try { Temporal.PlainTime(v12, v8, 3447, Temporal); } catch (e) {}
}
