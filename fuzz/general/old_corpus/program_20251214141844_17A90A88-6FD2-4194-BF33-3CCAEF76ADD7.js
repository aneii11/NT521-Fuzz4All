const v3 = new Float64Array(257);
for (const v4 in v3) {
    let v6;
    try { v6 = Promise(Promise); } catch (e) {}
    const v7 = 4 ?? v6;
    ~v7;
    ~(v7 + v7);
    const v12 = Promise.prototype.finally;
    const v13 = [v12];
    v13.entries();
    try { v13.reduceRight(); } catch (e) {}
    try { v12.apply(Float64Array, v13); } catch (e) {}
}
