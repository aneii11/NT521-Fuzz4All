try {
    const v4 = Symbol.iterator;
    const v13 = {
        [v4]() {
            let v6 = 10;
            const v12 = {
                next() {
                    v6--;
                    const v10 = v6 == 0;
                    return { done: v10 };
                },
            };
            return v12;
        },
    };
    let v14 = 10;
    for (let i = 0; i < 5; i++) {
        v14--;
        [v13];
    }
    const v20 = new Int16Array(786);
    for (const v21 in v20) {
    }
} catch(e22) {
}
