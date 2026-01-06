for (let i = 0; i < 50; i++) {
    class C0 {
    }
    const v1 = C0?.constructor;
    try { v1(); } catch (e) {}
}
