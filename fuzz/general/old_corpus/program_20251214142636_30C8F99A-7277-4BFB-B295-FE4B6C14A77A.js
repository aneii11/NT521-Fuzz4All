new Float32Array(182);
new Int32Array(257);
new Map();
new Int8Array(1);
new Float32Array(3335);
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
let v25 = 10;
for (; v25--;) {
    Reflect.construct(Int32Array, [v24,v25,182], Int8Array);
    const v31 = {};
}
