function F0() {
    if (!new.target) { throw 'must be called with new'; }
    this.b = -256;
    this.a = -256;
}
const v3 = new F0();
const v6 = %ConstructConsString("n", "ConsStringConcatenation");
for (const v7 in v3) {
}
