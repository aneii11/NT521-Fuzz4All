Symbol.iterator;
for (let i = 0; i < 50; i++) {
    function f3(a4, a5) {
    }
    const v7 = new Promise(f3);
    const v8 = v7.then(f3);
    try { v8(); } catch (e) {}
    const v12 = {};
    try {
    const t0 = 70;
    t0(5, ...5, v12);
    } catch (e) {}
}
