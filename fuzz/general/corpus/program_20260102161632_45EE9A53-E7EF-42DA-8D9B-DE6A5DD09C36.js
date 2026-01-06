try {
    const v3 = Symbol.iterator;
    const v12 = {
        [v3]() {
            let v5 = 10;
            const v11 = {
                next() {
                    v5--;
                    const v9 = v5 == 0;
                    return { done: v9, value: v5 };
                },
            };
            return v11;
        },
    };
    function F13(a15, ...a16) {
        if (!new.target) { throw 'must be called with new'; }
        this.g = this;
        this.h = this;
        this.b = this;
    }
    const v17 = new F13(F13, 2.2250738585072014e-308, F13, 2.2250738585072014e-308);
    new F13(v12);
    new F13(2.2250738585072014e-308);
    [-1333175726,-9007199254740990,-4294967297,41667];
    new Uint32Array(156);
    const v28 = {
        m(a25, a26, a27) {
        },
    };
    let v29 = 0;
    do {
        v17.b = v17;
        %SetAllocationTimeout(3783, 78);
        %MajorGCForCompilerTesting();
        v29++;
    } while (v29 < 8)
} catch(e35) {
}
