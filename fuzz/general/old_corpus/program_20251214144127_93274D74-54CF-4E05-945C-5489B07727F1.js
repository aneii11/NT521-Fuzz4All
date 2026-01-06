function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
    URIError.captureStackTrace(Uint32Array);
}
new F0(F0);
new F0();
