for (let v2 = 0; v2 < 50; v2++) {
    const v4 = Symbol.iterator;
    const v15 = {
        [v4]() {
            const v14 = {
                next() {
                    function f8(a9, a10, a11) {
                        for (let i = 0; i < 10; i++) {
                            try { a11.toString = f8; } catch (e) {}
                        }
                        return a9;
                    }
                    f8();
                    return { done: 10 };
                },
            };
            return v14;
        },
    };
    const v16 = /KN/isvm;
    v16.test({}, ...v15);
    const v19 = v2 ? "toString" : "d";
    v19 % v19;
}
