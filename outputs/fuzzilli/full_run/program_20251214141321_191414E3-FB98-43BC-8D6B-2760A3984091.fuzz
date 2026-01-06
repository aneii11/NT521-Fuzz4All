function F0(a2, a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = new Float64Array();
    let v8 = 3335;
    const v10 = Symbol.iterator;
    const v23 = {
        [v10]() {
            let v12 = 10;
            const v22 = {
                next() {
                    const t0 = Intl.DateTimeFormat;
                    t0();
                    for (const v17 of v6) {
                    }
                    v8 = v12--;
                    const v20 = v12 == 0;
                    return { done: v20 };
                },
            };
            return v22;
        },
    };
    for (let i = 0; i < 10; i++) {
        Reflect.construct(Int32Array, [v23]);
    }
}
new F0(F0, F0, F0);
