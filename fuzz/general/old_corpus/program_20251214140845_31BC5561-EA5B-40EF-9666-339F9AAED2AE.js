Symbol.iterator;
const v2 = {};
function f4() {
    return Uint8Array;
}
const v5 = f4();
const v6 = f4();
%OptimizeFunctionOnNextCall(f4);
f4();
new v6(v5);
