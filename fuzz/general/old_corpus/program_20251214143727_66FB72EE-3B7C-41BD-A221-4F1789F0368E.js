const v0 = [2.220446049250313e-16,1000.0,1.0,-1000.0];
const v1 = [v0,v0,v0,v0,v0];
try { Symbol(); } catch (e) {}
const v5 = Symbol.iterator;
const v14 = {
    [v5]() {
        let v7 = 10;
        const v13 = {
            next() {
                const v9 = v7--;
                const v11 = v9 == 0;
                return { done: v11, value: v9 };
            },
        };
        return v13;
    },
};
let v15;
try { v15 = v1(); } catch (e) {}
const v16 = Symbol.iterator;
Symbol.for(v16.description);
const v27 = {
    [v16]() {
        let v20 = 10;
        const v26 = {
            next() {
                v20--;
                const v24 = v20 == 0;
                return { done: v24, value: v20 };
            },
        };
    },
};
let v28 = -2.2250738585072014e-308;
v28--;
function f30() {
    return "boolean";
}
const v31 = [f30,"boolean",v0];
v31[2] = v31;
-4096;
const v35 = new Float32Array(4096);
v35.length;
([1.0,-40632.47771660646,5.155394046531899e+307,-4.0,0.8160717942266791,-1.0,-1000000.0,1.7976931348623157e+308,-348427.9723549546]).unshift();
("4").padEnd(WeakSet, v15);
