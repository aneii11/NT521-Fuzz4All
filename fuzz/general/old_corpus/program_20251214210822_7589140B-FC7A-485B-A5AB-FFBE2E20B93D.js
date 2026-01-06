function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
F0 == F0;
function F3(a5, a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    this.g = this;
}
[0.39597028815965285,-929847.0746972951,2.0,-1000000000.0,-256.6247942308562,-5.0,3.0,-9.965888410675915e+307,1000000000.0];
const v11 = new Int8Array(3687);
for (const v12 of v11) {
}
for (let i = 0; i < 5; i++) {
    const v15 = [0.844694100789063,0.5932617253942702,-0.0,3.0,-576.3341460965166,0.9438870228609123,9.421737066240336,-5.0];
    const v16 = [9];
    new F3(v16, v16, v15);
    gc({ execution: "async" });
}
