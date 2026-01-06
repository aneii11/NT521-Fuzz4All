for (let i = 0; i < 50; i++) {
    function f1() {
        return 5;
    }
    const v3 = new f1();
    const v4 = {};
    try {
    const t0 = 70;
    t0(5, ...v3, v4);
    } catch (e) {}
}
