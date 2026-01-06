function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v5 = %WasmArray();
    const v8 = new Int16Array(786);
    for (const v9 in v8) {
        new Date();
    }
    for (let i13 = 0;
        (() => {
            function F15(a17) {
                if (!new.target) { throw 'must be called with new'; }
                %SetAllocationTimeout(-1, 13);
            }
            new F15();
            return 0;
        })();
        ) {
    }
}
new F1();
new F1();
