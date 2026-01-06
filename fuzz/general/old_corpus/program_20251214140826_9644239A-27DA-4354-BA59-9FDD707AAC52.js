const v2 = new Float64Array(257);
const v4 = new Set();
for (const v5 in v2) {
    try { new Promise(v4); } catch (e) {}
    const v9 = Promise.prototype.finally;
    const v10 = [v9];
    v10[0] = v10;
    try { v9.apply(Float64Array, v10); } catch (e) {}
}
