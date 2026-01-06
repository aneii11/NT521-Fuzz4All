function f0() {
    Math.cos();
    return Math;
}
for (let i = 0; i < 50; i++) {
    class C3 {
    }
    C3[Symbol.iterator] = f0;
    function f6() {
        try { new Uint16Array(C3); } catch (e) {}
        return f0;
    }
    C3.constructor = f6;
    const t13 = C3.constructor;
    t13();
}
