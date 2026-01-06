for (let i = 0; i < 50; i++) {
    function f1(a2, a3) {
        return 5;
    }
    const v5 = new Promise(f1);
    function f6() {
        return 5;
    }
    v5.constructor = f6;
    const v7 = v5.then(f1);
    try { v7(); } catch (e) {}
    const v11 = new Uint16Array(v5, 5, 5);
    const v12 = {};
    try {
    const t0 = 70;
    t0(5, ...v11, v12);
    } catch (e) {}
}
