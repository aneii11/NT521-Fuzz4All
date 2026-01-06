const v2 = new Uint16Array();
const v4 = new Map();
function F5(a7, a8) {
    if (!new.target) { throw 'must be called with new'; }
    this.g = v2;
    this.h = a8;
}
const v9 = new F5(v2, 1024);
const v10 = new F5(1024, v2);
const v11 = new F5(v10, v2);
const v15 = Symbol.iterator;
const v24 = {
    [v15]() {
        let v17 = 10;
        const v23 = {
            next() {
                v17--;
                const v21 = v17 == 0;
                return { done: v21, value: v17 };
            },
        };
        return v23;
    },
};
[v4,1024];
v11["16"] = v2;
async function f27(a28, a29, a30, ...a31) {
    Uint8Array.of(11, 138, 105, 168, 105, 248).toBase64();
}
try { f27(v24, v11, v11, v10, v9, v10); } catch (e) {}
