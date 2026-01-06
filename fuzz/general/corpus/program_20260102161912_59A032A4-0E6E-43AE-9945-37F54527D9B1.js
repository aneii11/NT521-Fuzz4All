function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    let v6 = 3509;
    const v7 = v6--;
    v7 & 512;
    const v11 = new Uint8Array(3447);
    for (const v12 of v11) {
        const v13 = { __proto__: Map, 5: v7 };
    }
}
const v14 = new F1();
const t11 = v14.constructor;
new t11();
new F1();
new F1();
