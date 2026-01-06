function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
new F0();
function F5(a7, a8) {
    if (!new.target) { throw 'must be called with new'; }
    const v10 = new Int16Array(786);
    for (const v11 in v10) {
    }
    const v12 = Symbol.iterator;
    this.__proto__;
    function F14(a16, a17, a18) {
        if (!new.target) { throw 'must be called with new'; }
    }
    new F14(a7, 786, Symbol);
    const v29 = {
        [v12]() {
            let v21 = 10;
            const v28 = {
                next() {
                    v21--;
                    const v25 = v21 == 0;
                    const v26 = { done: v25 };
                    try { v26(); } catch (e) {}
                    return v26;
                },
            };
            return v28;
        },
    };
    const v30 = /KN/isvm;
    const v31 = {};
    try { v30.test(v31, ...v29); } catch (e) {}
    this.d = this;
}
const v33 = new F5(Int16Array, Int16Array);
new F5(v33, F0);
