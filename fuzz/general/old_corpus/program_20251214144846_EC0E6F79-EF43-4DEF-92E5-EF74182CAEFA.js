const v1 = new Float64Array();
let v3 = 3335;
const v5 = Symbol.iterator;
const v18 = {
    [v5]() {
        let v7 = 10;
        const v17 = {
            next() {
                const t0 = Intl.DateTimeFormat;
                t0(this);
                for (const v12 of v1) {
                }
                v3 = v7--;
                const v15 = v7 == 0;
                return { done: v15 };
            },
        };
        return v17;
    },
};
for (let i = 0; i < 10; i++) {
    Reflect.construct(Int32Array, [v18]);
}
