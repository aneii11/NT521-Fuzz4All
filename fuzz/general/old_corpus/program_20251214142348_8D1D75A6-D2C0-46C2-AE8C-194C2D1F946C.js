function f1() {
    return -1000000000000.0;
}
const v2 = [13,-65535,-1119750367,520700724,1024];
const v4 = Symbol.iterator;
const v13 = {
    [v4]() {
        let v6 = 10;
        const v12 = {
            next() {
                v6--;
                const v10 = v6 == 0;
                return { done: v10, value: v6 };
            },
        };
        return v12;
    },
};
let v15 = "NFD";
("p").normalize(v15);
v15 |= "p";
const v18 = class {
    static [255n];
    static [-1] = 255n;
    [v2];
}
try {
} catch(e19) {
}
const v20 = `
`;
eval(v20);
