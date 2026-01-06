try {
    function f1() {
        return f1;
    }
    function f2() {
        return f2;
    }
    const v5 = new Uint16Array(1655);
    try { new f2(0, WeakSet, f1, ...v5, 0); } catch (e) {}
    const v8 = %WasmStruct();
} catch(e9) {
}
