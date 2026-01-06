const v1 = Symbol.iterator;
function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v8 = new Int16Array(786);
    for (const v9 in v8) {
    }
    Object[Symbol.iterator] = Symbol;
    v1 in Object;
    const v13 = Symbol.iterator;
    const v23 = {
        [v13]() {
            let v15 = 10;
            const v22 = {
                next() {
                    v15--;
                    const v19 = v15 == 0;
                    const v20 = { done: v19 };
                    try { v20(); } catch (e) {}
                    return v20;
                },
            };
            return v22;
        },
    };
    const v24 = /KN/isvm;
    const v25 = {};
    for (let i = 0; i < 10; i++) {
        v24.test(v25, ...v23);
    }
}
new F2(F2, Symbol);
new F2();
