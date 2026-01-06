const v2 = new Float64Array(257);
for (const v3 in v2) {
    const v5 = v3[0].match();
    try { Promise.catch(v5); } catch (e) {}
}
const v9 = new Float64Array(257);
for (const v10 in v9) {
    try { Promise.apply(Float64Array, Float64Array, v10); } catch (e) {}
}
