function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
    const v5 = %ConstructSlicedString("Long enough 1-byte string", 2);
    v5.match(v5);
}
new F0(F0);
