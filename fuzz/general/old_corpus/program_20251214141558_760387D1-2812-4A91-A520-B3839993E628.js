function F1() {
    if (!new.target) { throw 'must be called with new'; }
    for (let v3 = 0; v3 < 10; v3++) {
        for (let v5 = 0; v5 < 5; v5++) {
            function f6(a7, a8, a9, a10) {
                try { f6(a8, v3); } catch (e) {}
            }
            f6(v5, v3);
        }
        this["p" + v3] = v3;
    }
}
new F1();
