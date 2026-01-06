function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
}
new F0();
async function f6(a7, a8, a9) {
    const v11 = Symbol.asyncDispose;
    class C12 extends Object {
        [v11](a14, a15, a16, a17) {
        }
    }
    const v18 = new C12();
    await using v19 = v18;
}
f6();
%MajorGCForCompilerTesting();
