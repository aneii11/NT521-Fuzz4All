const v2 = new Int16Array(786);
for (const v3 in v2) {
    function f7() {
        return Int16Array;
    }
    function f8(a9, a10, a11) {
        const v12 = new a11();
        return v12.__proto__;
    }
    f8(1.2155165826049186e+308, 1.2155165826049186e+308, Int8Array);
    f8(1.0, 1.0, f7);
}
