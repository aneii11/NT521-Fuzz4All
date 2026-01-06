function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = new Int16Array(786);
    for (const v8 in v7) {
    }
    const v9 = Symbol.iterator;
    const v19 = {
        [v9]() {
            let v11 = 10;
            const v18 = {
                next() {
                    v11--;
                    const v15 = v11 == 0;
                    const v16 = { done: v15 };
                    try { v16(); } catch (e) {}
                    return v16;
                },
            };
            return v18;
        },
    };
    const v20 = /KN/isvm;
    new Array(8);
    v20.test({}, ...v19);
}
new F1(Symbol, F1);
new F1();
