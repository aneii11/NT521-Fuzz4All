function F3(a5, a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    try { new this(3, a5, 3); } catch (e) {}
    a7.length;
}
new F3("NFKC", "128", "NFKC");
new F3("NFKC", "NFKC", "NFKC");
