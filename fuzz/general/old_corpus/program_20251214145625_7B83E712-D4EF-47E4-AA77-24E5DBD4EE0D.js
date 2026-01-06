const v3 = /ab|c(?<!)/sdv;
const v17 = {
    [Symbol]() {
        const v16 = {
            next() {
                const v15 = {
                    ["RuntimeError"](a12, a13) {
                        class C14 {
                            [v3] = this;
                        }
                    },
                };
                return this;
            },
        };
    },
};
