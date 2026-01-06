for (let i = 0; i < 50; i++) {
    function f0(a1, a2) {
        a1.bind(a1, a2, a2);
        return a1;
    }
    try { f0.call(f0); } catch (e) {}
    new Promise(f0);
}
