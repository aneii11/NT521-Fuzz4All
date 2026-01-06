const v5 = [-3.0,[-1024],1073741823,-1892381656];
function f7() {
    return v5;
}
function F9(a11, a12, a13) {
    if (!new.target) { throw 'must be called with new'; }
    this.g = 1;
}
new F9(-1892381656, 3, 1073741823);
const v16 = Symbol.iterator;
const v25 = {
    [v16]() {
        let v18 = 10;
        const v24 = {
            next() {
                v18--;
                const v22 = v18 == 0;
                return { done: v22, value: v18 };
            },
        };
        return v24;
    },
};
class C26 extends F9 {
    constructor(a28, a29) {
        super(3, a28, 1073741823);
    }
    #n(a31, a32, a33) {
        `5${a33}number`;
        return a31;
    }
    static [1073741823];
}
new C26(1, 1);
new C26(3, 1);
