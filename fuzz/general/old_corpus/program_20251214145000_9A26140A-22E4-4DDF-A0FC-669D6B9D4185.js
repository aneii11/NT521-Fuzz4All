function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
    URIError(...Array(65524));
}
new F0();
