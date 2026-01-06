const v3 = new Float64Array(7);
function F4(...a6) {
    if (!new.target) { throw 'must be called with new'; }
    this.a = Float64Array;
    this.b = a6;
}
const v7 = new F4();
const v8 = new F4(v7, v3, 739511709);
const v9 = new F4(F4, v8, v7);
const v11 = new Uint8Array();
for (let v12 = 0; v12 < 50; v12++) {
    const v13 = v11.constructor;
    class C14 extends v13 {
        static {
            let v16;
            try { v16 = v13(739511709, v12, v7, v9); } catch (e) {}
            function f17(a18, a19, a20) {
                function f22(a23, a24, a25) {
                    a23(257);
                    arguments[0];
                }
                f22(f22);
                const v32 = new Uint16Array(176);
                for (const v33 of v32) {
                    for (let i = 0; i < 10; i++) {
                    }
                }
                Object.defineProperty(v7, C14, { writable: true, get: f17 });
            }
            try { f17(v8, v16, v16); } catch (e) {}
        }
        static {
        }
        static get h() {
        }
    }
}
