try {
    function F2(...a4) {
        if (!new.target) { throw 'must be called with new'; }
        this.c = this;
        this.g = this;
    }
    new Float32Array(182);
    new Int32Array(257);
    new Map();
    new Int8Array(1);
    let v16 = 3335;
    new Float32Array(v16);
    const v20 = Symbol.iterator;
    const v32 = {
        [v20]() {
            let v22 = 10;
            const v31 = {
                next() {
                    v16 = v22--;
                    %SetAllocationTimeout(-1, 56);
                    const v29 = v22 == 0;
                    return { done: v29, value: v22 };
                },
            };
            return v31;
        },
    };
    let v33 = 10;
    for (; v33--;) {
        Reflect.construct(Int32Array, [v32,v33,182], Int8Array);
        const v39 = {};
        delete v32.d;
        try {
            Object(v33, v39);
        } catch(e45) {
        }
    }
    new F2(1073741825n, F2, F2);
    [-749135106,-4294967297,4294967296,2,-19800,115162663];
    new Int32Array(2246);
    const v54 = "toString" ? "toString" : "toString";
    v54 + v54;
    function f58() {
        return "toString";
    }
    /a[^a]I\P{Any}?/dyumg;
    const v60 = /[Z\x0f]/um;
    v60.f = v60;
    %MajorGCForCompilerTesting();
} catch(e61) {
}
