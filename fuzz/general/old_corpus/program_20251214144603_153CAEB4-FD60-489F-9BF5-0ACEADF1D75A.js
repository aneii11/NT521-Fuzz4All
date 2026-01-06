const v0 = [-469000630];
function f2() {
    return "n0";
}
["n0"];
function f5() {
    return v0;
}
const v7 = Symbol.iterator;
const v16 = {
    [v7]() {
        let v9 = 10;
        const v15 = {
            next() {
                v9--;
                const v13 = v9 == 0;
                return { done: v13, value: v9 };
            },
        };
        return v15;
    },
};
new Int8Array(422);
f5();
%PrepareFunctionForOptimization(f5);
f5();
f5();
%OptimizeMaglevOnNextCall(f5);
f5();
%MajorGCForCompilerTesting();
const v26 = Int8Array ? "n0" : "n0";
v26 + v26;
