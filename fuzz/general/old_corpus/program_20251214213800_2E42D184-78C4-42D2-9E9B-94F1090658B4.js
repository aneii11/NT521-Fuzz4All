const v8 = [];
const v16 = `
    function f17(a18, a19) {
        const v37 = {
            [Symbol]() {
                const v36 = {
                    next() {
                        for (let v23 = 0; v23 < 28; v23++) {
                            eval(a18);
                        }
                    },
                    type: v16,
                    [Symbol]() {
                    },
                    __proto__: this,
                    ...this,
                    [v8](a28, ...a29) {
                        function* f30(a31, a32, a33) {
                            [a28,f17];
                        }
                        f30();
                    },
                };
            },
        };
    }
    const v39 = this.TypeError;
    try { v39(); } catch (e) {}
    class C43 {
        static m(a45, a46, a47) {
        }
    }
    new Worker(f17, { type: "function" });
`;
eval(v16);
