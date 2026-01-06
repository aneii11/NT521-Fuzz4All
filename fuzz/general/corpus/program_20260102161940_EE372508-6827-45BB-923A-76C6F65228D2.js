function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
const v2 = new F0();
const v5 = new Int16Array(3832);
for (const v6 of v5) {
    ~v6;
    -v6;
    ([v2,,]).pop();
}
