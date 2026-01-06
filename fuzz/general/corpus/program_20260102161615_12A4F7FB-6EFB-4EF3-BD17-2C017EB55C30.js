for (let v0 = 0; v0 < 50; v0++) {
    -v0;
    const v3 = this.DisposableStack;
    let v4;
    try { v4 = v3.apply(); } catch (e) {}
    function f5(a6) {
        return v4;
    }
    try { v3["some"](); } catch (e) {}
    typeof f5;
}
