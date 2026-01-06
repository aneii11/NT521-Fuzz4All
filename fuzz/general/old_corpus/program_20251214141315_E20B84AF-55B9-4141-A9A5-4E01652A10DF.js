function f1() {
    function f2(a3, a4) {
        const t2 = Temporal.PlainDate;
        t2();
        return Promise;
    }
    return f2;
}
function f8(a9) {
    return Promise;
}
Object.defineProperty(Promise, "constructor", { enumerable: true, get: f1, set: f8 });
const v10 = Promise.constructor;
try { v10(v10, v10, f1); } catch (e) {}
