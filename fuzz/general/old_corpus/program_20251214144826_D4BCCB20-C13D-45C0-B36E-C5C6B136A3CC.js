function F0() {
    if (!new.target) { throw 'must be called with new'; }
    this.d = 1073741824;
    this.e = 1073741824;
}
const v3 = new F0();
const v4 = new F0();
new F0();
function F6(a8) {
    if (!new.target) { throw 'must be called with new'; }
    this.c = F0;
    this.d = a8;
}
new F6(v3);
new F6(v3);
const v11 = new F6(v3);
new Array(64);
new Float32Array(1734);
v11.d;
let v19 = 0;
do {
    try { v4.setUTCDate(); } catch (e) {}
    let v21 = 0;
    while (v21 < 2) {
        v21++;
    }
    v19++;
} while (v19 < 4)
