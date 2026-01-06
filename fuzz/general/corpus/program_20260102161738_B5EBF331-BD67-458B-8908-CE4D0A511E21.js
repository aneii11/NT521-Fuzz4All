function f0() {
}
const t2 = "sq";
t2[f0] = "sq";
let v6 = { maxByteLength: 1073741824 };
new Uint8Array();
const v12 = %WasmStruct();
v6 %= v6;
const t8 = "sq";
t8.toString = f0;
function f13(a14) {
    function f16(a17) {
        Object.prototype;
        Object.defineProperty(a17, 10, { writable: true, enumerable: true, get: f0 });
    }
    this.onmessage = f16;
    new Proxy(Uint8Array, {});
    const v26 = new BigUint64Array();
    for (let v27 = 0; v27 < 25; v27++) {
        v26["p" + v27] = v27;
    }
}
const v32 = [];
new Worker(f13, { arguments: v32, type: "function" });
async function* f36(a37, a38, a39, a40) {
    class C42 extends Uint8Array {
        [Symbol](a44, a45, a46, a47) {
            return a44;
        }
    }
    await C42;
    yield* null;
    return 2104;
}
try { f36(); } catch (e) {}
const v73 = {
    [Symbol]() {
        let v52 = 10;
        const v60 = {
            next() {
                v52--;
                const v56 = {
                    apply: Symbol,
                    deleteProperty: Symbol,
                    getPrototypeOf: Symbol,
                    has: Symbol,
                    set: f36,
                };
                Proxy();
                return { done: 0, value: v52 };
            },
        };
        return v60;
    },
    get f() {
        function F62(a64, ...a65) {
            if (!new.target) { throw 'must be called with new'; }
            const v69 = { execution: "async", type: "major" };
            gc();
            this.g = a64;
            this.h = null;
        }
        F62();
        F62(F62, Symbol, Uint8Array, "o");
        return f36;
    },
};
new WeakSet();
function f76(a77, a78, a79, a80) {
    %MajorGCForCompilerTesting();
    return a78;
}
new Promise(f76);
function F84(a86, a87, a88) {
    if (!new.target) { throw 'must be called with new'; }
    this.c = a86;
    this.h = Promise;
}
new F84("o", f13, 1073741824);
Promise === "object";
with ("object") {
}
