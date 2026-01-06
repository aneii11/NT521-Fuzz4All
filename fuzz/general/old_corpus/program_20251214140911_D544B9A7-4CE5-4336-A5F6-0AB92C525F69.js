const v2 = Symbol.iterator;
function F3(a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    const v8 = new Int16Array();
    for (const v9 in v8) {
    }
    Object[Symbol.iterator] = Symbol;
    v2 in Object;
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
    v24.test({}, ...v23);
}
new F3();
new F3();
