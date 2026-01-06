/Hd/idyvm;
new Int8Array();
new Uint8ClampedArray();
new Float64Array();
new Proxy(Int8Array, {});
function f16(a17) {
    function f19(a20) {
        function f22(a23, a24) {
        }
        new Promise(f22);
    }
    this.onmessage = f19;
    const v27 = 3329 ?? 3329;
    const v28 = a17(a17);
    const v29 = v28 << v28;
    function f30(a31, a32, a33, a34) {
        const v45 = {
            set d(a36) {
                const v40 = {
                    valueOf() {
                        a17 >>> this;
                        switch (a34) {
                        }
                        return a32;
                    },
                };
                let v41 = 10;
                for (; v41--;) {
                    {
                        for (let v43 = 0; v43 < 100; v43++) {
                            f19(-268435456n);
                        }
                    }
                }
            },
        };
        return v45;
    }
    f30(v27, 5, 8);
    f30(5, 3329, 8, v27);
    f30(a17, v27, v29, 8);
    f30(v27, 3329, 3329, v27);
    f30(v27, v29, v28, v29);
    f30(3329, 255, 3329, v27);
    f30(v27, v28, 255, a17);
}
const v55 = [Int8Array];
new Worker(f16, { arguments: v55, type: "function" });
