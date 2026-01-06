const v1 = Symbol.iterator;
const v10 = {
    [v1]() {
        let v3 = 10;
        const v9 = {
            next() {
                v3--;
                const v7 = v3 == 0;
                return { done: v7, value: v3 };
            },
        };
        return v9;
    },
};
new BigInt64Array(10);
function f14() {
    return f14;
}
const v16 = [1e-15,0.9873191735321514,8.801072333846905e+307,1000000000000.0,-2.0,-2.220446049250313e-16,-4.919606681860489e+306,-5.0,0.27155351742183953,726772.9258161017];
const v17 = [v16,-9007199254740991,v10,v16,v10];
function f19() {
    return v10;
}
function f20() {
    "9223372036854775807" <= BigInt64Array;
    function f22(a23, a24, a25) {
        %MajorGCForCompilerTesting();
    }
    new Promise(f22);
    const v29 = new Int8Array(f20, f20, Int8Array);
    function F30(a32, a33) {
        if (!new.target) { throw 'must be called with new'; }
        v29(F30, this, a33);
    }
    for (const v35 in v29) {
        let v36;
        try { v36 = f22(v35, v29, Int8Array); } catch (e) {}
        function f37(a38, a39) {
            const v96 = {
                m(a41, a42) {
                    Uint8Array[a39] += Uint8Array.of(235, 156, 20, 72, 22, 10, 87, 118, 244, 189, 27, 215, 147, 11, 63, 142, 169, 75, 88, 147, 173, 121, 193, 250, 24, 227, 163, 245, 142, 61, 74, 114, 130, 206, 61, 230, 60, 173, 122, 125, 240, 157, 219, 174, 167, 11, 172, 203, 127).toBase64();
                },
            };
            return v96;
        }
        f37(v17, f37(f19, f37(F30, f37)));
        f37(v36, Symbol);
        f37(F30, BigInt64Array);
        f37(v10, Symbol);
    }
    class C103 extends f20 {
    }
    return Int8Array;
}
f20();
f20();
%OptimizeFunctionOnNextCall(f20);
f20();
