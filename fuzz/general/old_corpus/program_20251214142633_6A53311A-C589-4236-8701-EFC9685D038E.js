const v1 = new Date();
const v3 = Symbol.iterator;
const v12 = {
    [v3]() {
        let v5 = 10;
        const v11 = {
            next() {
                v5--;
                const v9 = v5 == 0;
                return { done: v9, value: v5 };
            },
        };
        return v11;
    },
};
const v15 = new Array(238);
[v12,v12,v12,v1];
[v12,v15,v12,Array];
new Float64Array(2);
function f21() {
}
new WeakSet();
new WeakMap();
new Uint16Array();
new BigInt64Array(512);
const v35 = class {
    static 1;
    static [WeakMap];
}
new v35();
new v35();
new v35();
gc({ execution: "sync", type: "major" });
let v44 = -610973936n;
--v44;
