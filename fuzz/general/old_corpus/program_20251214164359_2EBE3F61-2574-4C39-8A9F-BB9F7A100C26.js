function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = new Map();
    let v8 = 3509;
    const v9 = v8--;
    const v12 = new Uint8Array(3447);
    for (const v13 of v12) {
        const v14 = { __proto__: v7, 5: v9 };
    }
}
new F2();
new F2();
const v17 = new F2();
new F2(-2147483648, v17);
