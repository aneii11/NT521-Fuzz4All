function F0() {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = new Int16Array(182);
    function F5(a7, a8, ...a9) {
        if (!new.target) { throw 'must be called with new'; }
    }
    const v14 = new ArrayBuffer(748, { maxByteLength: 748 });
    const v16 = new Uint32Array(v14);
    for (const v17 of v4) {
        v17 << v17;
        new F5();
    }
    let v20 = -2;
    v20--;
    this.e = v20;
    const v22 = %WasmStruct();
    try {
        v16.map(v22);
    } catch(e24) {
    }
}
new F0();
new F0();
function F27(a29, ...a30) {
    if (!new.target) { throw 'must be called with new'; }
}
