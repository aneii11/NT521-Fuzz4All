function f3() {
    return -1000000000.0;
}
async function f18(a19, a20, a21, a22) {
    for (const v23 in "function") {
    }
    const v25 = Symbol.asyncDispose;
    class C26 {
        [v25](a28, a29, a30, a31) {
            for (const v35 of Array()) {
            }
        }
    }
    const v36 = new C26();
    await using v37 = v36;
    await f3;
    %SetAllocationTimeout(9962, 3);
    return f18;
}
f18();
