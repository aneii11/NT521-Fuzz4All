for (let v0 = 0; v0 < 50; v0++) {
    const v2 = Symbol.iterator;
    const v13 = {
        [v2]() {
            const v12 = {
                next() {
                    function f6(a7, a8, a9) {
                        for (let i = 0; i < 10; i++) {
                            try { a9.toString = f6; } catch (e) {}
                        }
                        return a7;
                    }
                    f6();
                    return { done: 10 };
                },
            };
            return v12;
        },
    };
    const v14 = /KN/isvm;
    v14.test({}, ...v13);
}
