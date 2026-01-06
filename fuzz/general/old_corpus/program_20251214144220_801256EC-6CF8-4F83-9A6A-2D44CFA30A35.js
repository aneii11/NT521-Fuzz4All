const v4 = new Float64Array(2408);
function f5() {
    return 2408;
}
const v7 = Symbol.iterator;
const v16 = {
    [v7]() {
        let v9 = 10;
        const v15 = {
            next() {
                v9--;
                const v13 = v9 == 0;
                return { done: v13, value: v9 };
            },
        };
        return v15;
    },
};
function F19(a21, a22, a23, a24) {
    if (!new.target) { throw 'must be called with new'; }
}
const v25 = new F19(undefined, v4, 64, undefined);
const v26 = new F19(Float64Array, v16, 9.779794776456448, v4);
new f5();
const v28 = %GetHoleNaN();
v25[Float64Array];
for (const v31 of v4) {
    v26 in v25;
}
9.779794776456448 in v4;
let v34 = 0;
do {
    try { v28(Float64Array, f5, F19); } catch (e) {}
    const v37 = %ConstructThinString("Long enoµgh 2-byte string");
    try {
        f5();
    } catch(e39) {
    }
    v34++;
} while (v34 < 8)
