function f0() {
    return f0;
}
const v1 = [1000000000000.0,1000000000.0,-2.220446049250313e-16];
for (let i = 0; i < 5; i++) {
    Object.defineProperty(v1, 128, { configurable: true, enumerable: true, set: f0 });
}
