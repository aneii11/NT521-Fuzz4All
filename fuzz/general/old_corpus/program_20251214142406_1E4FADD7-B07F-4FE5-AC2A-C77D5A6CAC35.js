try {
    const v2 = Symbol.iterator;
    const v13 = {
        [v2]() {
            let v4 = 10;
            const v12 = {
                next() {
                    v4--;
                    const v8 = v4 == 0;
                    const v9 = { done: v8, value: v4 };
                    const v10 = v9.__lookupGetter__;
                    try { new v10(Int32Array); } catch (e) {}
                    return v9;
                },
            };
            return v12;
        },
    };
    const v14 = /KN/isvm;
    const v15 = {};
    for (let i = 0; i < 10; i++) {
        try { v14.test(v15, ...v13); } catch (e) {}
    }
} catch(e17) {
}
