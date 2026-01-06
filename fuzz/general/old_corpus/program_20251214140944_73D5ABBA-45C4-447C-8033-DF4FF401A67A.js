class C2 {
    #d = Float64Array;
}
function f3() {
}
const v5 = Symbol.iterator;
const v15 = {
    [v5]() {
        const v14 = {
            next() {
                const v8 = {};
                const v9 = {};
            },
            [Symbol]() {
                const v13 = {
                    next() {
                        const v12 = {};
                    },
                };
            },
        };
    },
};
const v17 = Symbol.iterator;
const v22 = {
    [v17]() {
        const v21 = {
            next() {
                const v20 = {};
            },
        };
        return v21;
    },
};
function f23() {
}
new WeakMap();
const v26 = [-40879,1057662613,-53300,4,5,-21003,14];
const v30 = [Object,{},v26];
const v33 = Reflect.apply(Object.defineProperty, Object, v30)?.getOwnPropertyDescriptors;
try { new v33(Symbol); } catch (e) {}
