function f2(a3, a4) {
    return 512;
}
Object.defineProperty(Int16Array, "valueOf", { configurable: true, enumerable: true, value: f2 });
Math.log10(Int16Array);
