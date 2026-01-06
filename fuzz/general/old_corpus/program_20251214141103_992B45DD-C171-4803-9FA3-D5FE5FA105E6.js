const v2 = new Float32Array(319);
new Int16Array(v2);
const v6 = Symbol.iterator;
const v17 = {
    [v6]() {
        let v8 = 10;
        const v16 = {
            next() {
                v8--;
                const v12 = v8 == 0;
                const v13 = { done: v12 };
                const v14 = v13?.__lookupGetter__;
                try { new v14(); } catch (e) {}
                return v13;
            },
        };
        return v16;
    },
};
const v18 = /KN/isvm;
const v19 = {};
for (let i = 0; i < 10; i++) {
    v18.test(v19, ...v17);
}
