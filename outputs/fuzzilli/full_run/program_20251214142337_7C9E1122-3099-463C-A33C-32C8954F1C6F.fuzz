try {
    function F0(a2, a3, a4, a5) {
        if (!new.target) { throw 'must be called with new'; }
        this.b = this;
    }
    for (let i = 0; i < 5; i++) {
        const v6 = %WasmStruct();
        for (let v7 = 0; v7 < 25; v7++) {
            new F0();
        }
    }
} catch(e9) {
}
