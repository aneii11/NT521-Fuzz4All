for (let v2 = 0; v2 < 50; v2++) {
    const v4 = Symbol.iterator;
    const v11 = {
        [v4]() {
            const v10 = {
                next() {
                    const v8 = { done: 10 };
                    try { v8(); } catch (e) {}
                    return v8;
                },
            };
            return v10;
        },
    };
    const v12 = /KN/isvm;
    v12.test({}, ...v11);
}
