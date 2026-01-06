const v1 = [7];
const v9 = {
    [Symbol]() {
        const v8 = {
            next() {
                10 == 0;
            },
        };
        return v8;
    },
};
function F10(a12, a13) {
    if (!new.target) { throw 'must be called with new'; }
}
const v14 = new F10(v1, F10);
new F10(v14, v1);
const v18 = { __proto__: v14, [v1]: v14 };
