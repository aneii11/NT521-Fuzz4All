const v0 = [];
function f5() {
    return v0;
}
function f8() {
    return "number";
}
const v11 = Symbol.iterator;
const v20 = {
    [v11]() {
        let v13 = 10;
        const v19 = {
            next() {
                v13--;
                const v17 = v13 == 0;
                return { done: v17, value: v13 };
            },
        };
        return v19;
    },
};
let v21;
try { v21 = new f5(6, ...v20, ..."number", ...v20, ...28546, f8); } catch (e) {}
async function* f22(a23, a24, a25) {
    const v27 = Symbol.asyncDispose;
    const v34 = {
        [v27](a29, a30, ...a31) {
            try {
                super.o(a29, f8, a25, a25, v21);
            } catch(e33) {
            }
            return a30;
        },
    };
    await using v35 = v34;
    const v36 = [-13,-13,f5,a24];
    yield* v36;
    return v36;
}
