function F0() {
    if (!new.target) { throw 'must be called with new'; }
    for (let v4 = 0; v4 < 50; v4++) {
        try { (2302)["subarray"](); } catch (e) {}
        let v9 = new Int32Array(1000);
        function f10(a11, a12, a13) {
            const v14 = a12 << a12;
            let v15 = 10;
            v15 >>> v9;
            for (;
                (() => {
                    const v17 = v15--;
                    v17 >> v17;
                    return v17;
                })();
                ) {
            }
            return v14;
        }
        f10();
        const v20 = f10();
        v9--;
        %OptimizeMaglevOnNextCall(f10);
        f10(v20, Int32Array);
    }
}
new F0();
