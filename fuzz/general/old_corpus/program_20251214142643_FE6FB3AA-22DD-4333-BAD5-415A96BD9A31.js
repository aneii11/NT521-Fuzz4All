const v2 = Symbol.iterator;
const v13 = {
    [v2]() {
        let v4 = 10;
        const v12 = {
            next() {
                v4--;
                const v8 = v4 == 0;
                const t0 = [-1053776586,-9223372036854775807,-599570934,47047,257];
                t0.__proto__ = [1465481982,-4];
                return { done: v8 };
            },
        };
        return v12;
    },
};
Reflect.construct(Uint8ClampedArray, [v13]);
