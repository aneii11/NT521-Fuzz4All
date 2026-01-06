try {
    function f1() {
    }
    const v3 = Symbol.iterator;
    const v8 = {
        [v3]() {
            return {};
        },
        get c() {
            return 1494026044;
        },
    };
    function F9(a11, a12) {
        if (!new.target) { throw 'must be called with new'; }
        this.h = this;
    }
    const v13 = new F9(1494026044, v8);
    new F9(f1);
    const v15 = new F9(v13, v13);
    [f1,v15];
    const v21 = [1073741823,-65536,-9007199254740990,1000,4,42442,11516,535443026];
    let v22 = 3n;
    const v25 = new Array();
    v22 >>= v22;
    async function f26(a27, a28, a29) {
        class C32 extends Object {
        }
        new C32();
        await Object;
    }
    f26(1742640837, v15);
    const v36 = {};
    %MajorGCForCompilerTesting();
    for (let v37 = 0; v37 < 5; v37++) {
        typeof v21 === "object";
        v25["p"] = v37;
    }
} catch(e42) {
}
