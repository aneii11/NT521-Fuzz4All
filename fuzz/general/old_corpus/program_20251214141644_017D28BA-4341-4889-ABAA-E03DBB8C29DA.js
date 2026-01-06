function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = new Int16Array(786);
    for (const v8 in v7) {
    }
    const v9 = Symbol.iterator;
    this.__proto__;
    function F11(a13, a14, a15) {
        if (!new.target) { throw 'must be called with new'; }
    }
    new F11(F2, F11, 786);
    new F11(F11, Int16Array);
    const v27 = {
        [v9]() {
            let v19 = 10;
            const v26 = {
                next() {
                    v19--;
                    const v23 = v19 == 0;
                    const v24 = { done: v23 };
                    try { v24(this, Int16Array, v24, F2, v9); } catch (e) {}
                    return v24;
                },
            };
            return v26;
        },
    };
    const v28 = /KN/isvm;
    v28.test({}, ...v27);
    this.d = a5;
}
const v31 = new F2();
new F2(v31, Int16Array);
