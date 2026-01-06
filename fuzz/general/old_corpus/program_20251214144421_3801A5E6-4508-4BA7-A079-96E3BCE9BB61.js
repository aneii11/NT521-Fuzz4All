async function f0(a1) {
    const v3 = Symbol.asyncDispose;
    function F4(a6, a7, a8, a9) {
        if (!new.target) { throw 'must be called with new'; }
    }
    const v10 = class {
        [v3](a12, ...a13) {
            class C15 extends this.constructor {
                #n(a17, a18) {
                }
            }
            new C15();
        }
    }
    const v20 = new v10();
    await using v21 = v20;
}
function f22() {
}
for (let v23 = 0; v23 < 50; v23++) {
    f0();
}
new Int16Array();
