const v1 = new Int8Array();
const v4 = new Uint32Array();
function f5(a6, ...a7) {
    function f8() {
        function f10(a11) {
            %MajorGCForCompilerTesting();
            [] = v1;
            v1[a7] = a11;
        }
        this.onmessage = f10;
        const v13 = Symbol.toPrimitive;
        const v20 = {
            [v13]() {
                v13 instanceof Int8Array;
                let [v16,v17,v18,v19] = v4;
                return 1073741823;
            },
        };
    }
    new Worker(f8, { type: "function" });
}
f5();
