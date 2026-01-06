const v1 = Symbol.iterator;
const v14 = {
    [v1]() {
        let v3 = 10;
        const v13 = {
            next() {
                v3--;
                const v7 = v3 == 0;
                const v8 = { done: v7 };
                const v11 = new Float32Array(3555);
                for (const v12 in v11) {
                }
                return v8;
            },
        };
        return v13;
    },
};
const v15 = /KN/isvm;
const v16 = {};
for (let i = 0; i < 5; i++) {
    v15.test(v16, ...v14);
}
