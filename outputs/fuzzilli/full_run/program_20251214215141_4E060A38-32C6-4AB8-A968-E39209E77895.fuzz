function f0(a1, a2, a3) {
    function f5() {
        return f0;
    }
    function f6(a7) {
        return a3;
    }
    Object.defineProperty(arguments, 1, { configurable: true, get: f5, set: f6 });
    arguments[1] = arguments;
    return a2;
}
f0();
