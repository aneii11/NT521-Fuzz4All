const v2 = new Float32Array(227);
for (const v3 of v2) {
    try { Temporal(); } catch (e) {}
    const v6 = %GetUndefinedNaN();
    Number.isNaN(v6);
    new Object(v6);
}
