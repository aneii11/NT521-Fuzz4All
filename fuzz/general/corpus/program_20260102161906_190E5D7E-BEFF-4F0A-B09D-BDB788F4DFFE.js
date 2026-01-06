let v2;
try { v2 = new Int16Array(3832); } catch (e) {}
for (const v3 of v2) {
    const v5 = {};
    try { v5.g = Math; } catch (e) {}
    const v6 = v5?.g;
    try { v6.clz32(v6); } catch (e) {}
}
