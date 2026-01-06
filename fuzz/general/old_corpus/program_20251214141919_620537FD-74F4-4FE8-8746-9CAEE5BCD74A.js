function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = new Int16Array(786);
    for (const v8 in v7) {
    }
    const v9 = Symbol.iterator;
    this.__proto__;
    const v20 = {
        [v9]() {
            let v12 = 10;
            const v19 = {
                next() {
                    v12--;
                    const v16 = v12 == 0;
                    const v17 = { done: v16 };
                    try { v17(); } catch (e) {}
                    return v17;
                },
            };
            return v19;
        },
    };
    const v21 = /KN/isvm;
    v21.test({}, ...v20);
    this.d = a5;
    let v24 = [-2,1329561573,16,-10];
    const v25 = [13];
    const v26 = /[x]/dyu;
    const v34 = {
        get g() {
            class C28 {
                [v25](a30, a31, a32, a33) {
                }
            }
            v24 = this;
            return v26;
        },
    };
}
const v35 = new F2(Int16Array, Int16Array);
new F2(Int16Array, v35);
