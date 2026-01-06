const v1 = Symbol.iterator;
const v10 = {
    [v1]() {
        let v3 = 10;
        const v9 = {
            next() {
                v3--;
                const v7 = v3 == 0;
                return { done: v7 };
            },
        };
        return v9;
    },
};
function f11() {
    return v1;
}
function f12() {
}
for (let v13 of v10) {
    v13--;
    function f15(a16, a17, a18, a19) {
        a16 >> a16;
        const v29 = {
            toString(a22, a23, a24, a25) {
                for (const v26 in this) {
                }
                return a25;
            },
            ...v1,
            set g(a28) {
            },
        };
        try { v29(v13, a16, f15); } catch (e) {}
        return v29;
    }
    f15();
    f15(f15());
    f15(f15());
}
const v38 = new Uint16Array(2710);
for (const v39 of v38) {
}
