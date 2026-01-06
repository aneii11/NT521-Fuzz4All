const v2 = new Int8Array(3687);
for (const v3 of v2) {
    function f6() {
        return 1.2155165826049186e+308;
    }
    function f7(a8, a9, a10) {
        a10.g;
        return 1.2155165826049186e+308;
    }
    f7(1.2155165826049186e+308, 1.2155165826049186e+308, Int8Array);
    f7(1.0, 1.0, f6);
    f7(1.0, 1.0, f6);
}
