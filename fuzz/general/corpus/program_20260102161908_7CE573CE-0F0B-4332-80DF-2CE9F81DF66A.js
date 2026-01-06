const v3 = new Int8Array(3687);
for (const v4 of v3) {
    try { Reflect.construct(-10n); } catch (e) {}
}
