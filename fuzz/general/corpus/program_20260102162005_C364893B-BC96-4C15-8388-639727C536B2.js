function f2() {
    return Symbol;
}
const v3 = Symbol.iterator;
const v5 = {
    [v3]() {
    },
};
const v7 = [WeakSet];
const v13 = {
    ...v7,
    ...v5,
    ["symbol"](a10, a11) {
    },
    get g() {
        return this;
    },
};
({"c":f2,...BigInt64Array} = v13);
