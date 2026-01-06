function f0() {
    new Int8Array();
    for (const v6 of Array(1000)) {
    }
    function f7(a8, a9, a10, a11) {
    }
    f7();
    function F13(a15) {
        if (!new.target) { throw 'must be called with new'; }
    }
    try { new F13(...Uint16Array); } catch (e) {}
}
%OptimizeFunctionOnNextCall(f0);
f0();
for (const v20 in Int16Array) {
}
