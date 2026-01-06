const v2 = new Float32Array(227);
for (let v3 of v2) {
    let v4 = v3++;
    const v5 = v4--;
    try { Temporal.compare(v3, v4, Temporal, v5); } catch (e) {}
}
