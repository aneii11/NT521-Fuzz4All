function F0(...a2) {
    if (!new.target) { throw 'must be called with new'; }
    %MajorGCForCompilerTesting();
    new BigUint64Array();
}
new F0();
new Uint16Array();
/y(\1a)/id["test"]();
