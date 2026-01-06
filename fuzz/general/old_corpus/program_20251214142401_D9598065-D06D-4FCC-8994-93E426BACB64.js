const v0 = [861255691,168556377,15,1,536870887,2,10,-10];
const v1 = [v0,v0,v0,v0];
const v2 = [];
function f3(a4, a5, a6, a7) {
    try {
        a4.unshift(v1);
    } catch(e9) {
    }
    try { f3(v2); } catch (e) {}
    return a4;
}
Promise.any(v0);
new Promise(f3);
