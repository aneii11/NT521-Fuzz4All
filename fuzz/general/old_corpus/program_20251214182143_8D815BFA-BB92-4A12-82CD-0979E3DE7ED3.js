const v2 = new Float64Array();
for (let i = 0; i < 100; i++) {
    class C3 {
        #d = v2;
    }
    C3.name?.__defineGetter__;
    const v6 = new C3();
    const v7 = v6?.__defineGetter__;
    try { v7(Uint8ClampedArray); } catch (e) {}
    function f9() {
    }
    v6.constructor = f9;
    const t12 = v6?.constructor;
    const v11 = t12();
    v11 ?? v11;
    v11 ?? v11;
}
