let v1 = 8;
function F3(a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    this.a = a6;
}
const v7 = new F3(-2147483649, 65537);
new F3(v1, -2147483649);
({"f":v1,"g":Object,} = v7);
