for (let i = 0; i < 50; i++) {
    class C0 {
    }
    function f2() {
        return Symbol;
    }
    C0.constructor = f2;
    const t7 = C0.constructor;
    const v4 = new t7();
    v4();
    v4.isConcatSpreadable = v4;
}
const v7 = -7765 % -7765;
v7 << v7;
