for (let i = 0; i < 50; i++) {
    function f2(a3, a4) {
        try { a3(Symbol); } catch (e) {}
        try { a3(); } catch (e) {}
        a4.f = a4;
    }
    f2(0, 0);
    new Promise(f2);
}
