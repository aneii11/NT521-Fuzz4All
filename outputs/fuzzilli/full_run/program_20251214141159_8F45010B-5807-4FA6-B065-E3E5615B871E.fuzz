try {
    const v2 = new Int16Array(64);
    let v3 = 1073741825;
    function f4(a5, a6, a7) {
        let v8 = v2[0];
        let v9 = new.target;
        ({"byteLength":v8,"byteOffset":a6,"length":v3,...v9} = v2);
    }
    const v10 = new f4();
    const v11 = v10.constructor();
    %OptimizeMaglevOnNextCall(f4);
    f4(v3, v11, v10);
} catch(e13) {
}
