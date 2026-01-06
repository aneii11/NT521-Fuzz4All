const v3 = new Uint8ClampedArray(64);
function f4(a5, a6, a7) {
    return a5;
}
for (const v8 of v3) {
    const v9 = class extends f4 {
    }
    const v10 = new v9();
    const v11 = v10?.constructor;
    try { v11(v9, v9); } catch (e) {}
}
