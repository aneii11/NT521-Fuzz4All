try {
    function F0(a2, a3, a4) {
        if (!new.target) { throw 'must be called with new'; }
    }
    new F0();
    for (let i = 0; i < 5; i++) {
        gc({ execution: "async" });
    }
} catch(e10) {
}
