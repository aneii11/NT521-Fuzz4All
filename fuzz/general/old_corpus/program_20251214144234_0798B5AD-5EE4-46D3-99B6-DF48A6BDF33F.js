function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
const v5 = Symbol.iterator;
const v16 = {
    [v5]() {
        const v15 = {
            next() {
                const v14 = {
                    m(a9, a10, a11) {
                        class C13 extends F0 {
                            #g = this;
                        }
                        return Symbol;
                    },
                };
                return v14;
            },
        };
    },
};
const v18 = this.URIError;
try { v18(v5); } catch (e) {}
