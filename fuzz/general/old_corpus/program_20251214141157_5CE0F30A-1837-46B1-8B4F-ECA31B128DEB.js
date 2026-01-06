function f0() {
    return f0;
}
f0[Symbol.toPrimitive] = f0;
function f3() {
    return f0;
}
function f4() {
    return f0;
}
Object.defineProperty(f3, Symbol.toPrimitive, { configurable: true, get: f4 });
const v7 = new BigUint64Array(Symbol);
v7.constructor = Symbol;
