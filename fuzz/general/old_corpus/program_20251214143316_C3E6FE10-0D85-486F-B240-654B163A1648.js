const v2 = new Float64Array(257);
for (const v3 in v2) {
    try { Promise.apply(v2, Promise, v3, v3, Promise); } catch (e) {}
    Object[v3];
}
