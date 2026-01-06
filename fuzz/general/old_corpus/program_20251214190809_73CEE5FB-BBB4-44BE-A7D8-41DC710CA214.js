const v2 = new Float64Array(257);
for (const v3 in v2) {
    try { Promise(); } catch (e) {}
    +(v3 + 4096);
}
