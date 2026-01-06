function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v5 = Symbol.iterator;
    const v18 = {
        [v5]() {
            let v7 = 10;
            const v17 = {
                next() {
                    v7--;
                    function f10() {
                        let v11 = arguments;
                        [v11,,f10,...v11] = v11;
                        return v5;
                    }
                    f10(this);
                    const v14 = v7 == 0;
                    const v15 = { done: v14 };
                    try { v15(); } catch (e) {}
                    return v15;
                },
            };
            return v17;
        },
    };
    const v19 = /KN/isvm;
    const v20 = {};
    for (let i = 0; i < 10; i++) {
        v19.test(v20, ...v18);
    }
}
new F1(Symbol, F1);
