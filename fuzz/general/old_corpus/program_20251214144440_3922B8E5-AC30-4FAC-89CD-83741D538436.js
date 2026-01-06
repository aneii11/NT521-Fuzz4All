const v2 = new Int16Array();
Symbol.iterator;
const v5 = [1.204224809079962e+308,0.5959786520956977,-2.220446049250313e-16,-945.8027919309537,-2.0,1000000.0,-8.520448341471777,-3.0,0.10099909616086122];
function f8(a9) {
    for (let v10 = 0; v10 < 32; v10++) {
        const v12 = "p" + v10;
        v2[v12] = v10;
        function f13(a14, a15, a16, a17) {
            for (let v18 = 0; v18 < 5; v18++) {
                f13(a14, a15);
            }
        }
        try { f13(v5, a9, v12); } catch (e) {}
    }
}
Uint8Array[Symbol.toPrimitive] = f8;
-Uint8Array;
