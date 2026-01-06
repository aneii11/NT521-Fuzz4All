for (let v2 = 0; v2 < 50; v2++) {
    const v4 = Symbol.iterator;
    const v14 = {
        [v4]() {
            let v6 = 10;
            const v13 = {
                next() {
                    v6--;
                    const v10 = v6 == 0;
                    const v11 = { done: v10 };
                    try { v11(); } catch (e) {}
                    return v11;
                },
            };
            return v13;
        },
    };
    const v15 = /KN/isvm;
    v15.test({}, ...v14);
    const v18 = v2 ? "toString" : "d";
    v18 + v18;
}
