const v1 = new Int16Array();
let v2 = 1073741825;
function f3(a4, a5, a6) {
    let v7 = v1[0];
    v7 | v7;
    let v9 = new.target;
    ({"byteLength":v7,"byteOffset":a5,"length":v2,...v9} = v1);
    return v7;
}
const v10 = new f3(v2, f3, v1);
v10.constructor();
%OptimizeMaglevOnNextCall(f3);
f3();
