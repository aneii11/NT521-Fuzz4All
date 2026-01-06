for (let v1 = 0; v1 < 50; v1++) {
    let v4;
    try { v4 = this["some"](); } catch (e) {}
    let v5 = Symbol.bind();
    function f6(a7, a8, ...a9) {
        try { eval(); } catch (e) {}
    }
    f6(this, "some", v1, v5, v4);
}
