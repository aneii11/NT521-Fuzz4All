const v3 = new BigUint64Array(229);
v3.toWellFormed = Uint8Array;
for (const v4 in v3) {
    try { v3.toWellFormed(v4); } catch (e) {}
}
