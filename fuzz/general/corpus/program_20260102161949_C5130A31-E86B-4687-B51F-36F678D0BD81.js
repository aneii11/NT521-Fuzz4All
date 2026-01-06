const v2 = new Float64Array(257);
for (const v3 in v2) {
    function f4(a5, a6, a7, a8) {
        function f9() {
            return 257;
        }
        for (let v10 = 0; v10 < 5; v10++) {
            f9();
        }
        return a6;
    }
    const v12 = f4(v3, v2, v2, f4);
    f4(257, v12, v12, v12);
    try { Promise(f4); } catch (e) {}
}
