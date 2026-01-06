for (let i = 0; i < 50; i++) {
    class C2 {
    }
    const v3 = C2.constructor;
    v3.call();
    v3();
}
