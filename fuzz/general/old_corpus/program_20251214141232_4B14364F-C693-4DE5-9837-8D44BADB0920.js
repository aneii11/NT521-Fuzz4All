const v2 = new Int32Array(Symbol, Symbol, Int32Array);
function f3() {
    return Symbol;
}
function f4(a5) {
    return f3;
}
Object.defineProperty(v2, Symbol.asyncDispose, { configurable: true, enumerable: true, get: f3, set: f4 });
