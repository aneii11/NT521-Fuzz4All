const v2 = new BigUint64Array(229);
for (const v3 in v2) {
    let v4;
    try { v4 = v3(); } catch (e) {}
    const v5 = typeof v2;
    try { v5.match(BigUint64Array, v4); } catch (e) {}
    v5 === "object";
}
