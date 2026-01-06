function F0(a2, a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    for (let v5 = 0; v5 < 1000; v5++) {
    }
    const v7 = new Int16Array();
    let v8 = 1073741825;
    function f9(a10, a11, a12) {
        let v13 = v7[0];
        let v14 = new.target;
        ({"byteLength":v13,"byteOffset":a11,"length":v8,...v14} = v7);
    }
    const v15 = new f9(F0, F0, v8);
    v15.constructor(v8, v15);
    %OptimizeMaglevOnNextCall(f9);
    f9();
    for (let [v19,v20,v21,v22] of "14") {
    }
}
new F0();
