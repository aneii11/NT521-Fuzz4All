function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
    function F4(a6, a7, a8, a9) {
        if (!new.target) { throw 'must be called with new'; }
        this.a = a7;
    }
    const v10 = new F4();
    %MajorGCForCompilerTesting();
    for (const v11 in v10) {
        /[a(?:b)a+b1]/yg;
    }
}
const v13 = new F0();
new F0(F0, v13);
new F0();
