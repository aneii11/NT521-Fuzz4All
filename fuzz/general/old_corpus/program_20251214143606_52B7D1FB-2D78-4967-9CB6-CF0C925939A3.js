function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    this.c = a5;
    this.a = a4;
}
new F2(2);
new F2(-1261338205, 2);
