new Float32Array();
const v5 = Symbol.iterator;
const v17 = {
    [v5]() {
        let v7 = 10;
        const v16 = {
            next() {
                v7--;
                const v12 = %ConstructThinString("Long enough 1-byte string");
                with (v12) {
                }
                const v14 = v7 == 0;
                return { done: v14 };
            },
        };
        return v16;
    },
};
for (let i = 0; i < 10; i++) {
    Reflect.construct(Int32Array, [v17], Int8Array);
}
