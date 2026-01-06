try {
    function F0(a2, ...a3) {
        if (!new.target) { throw 'must be called with new'; }
        new Worker();
    }
    new F0();
} catch(e7) {
}
for (let i = 0; i < 5; i++) {
    %MajorGCForCompilerTesting();
}
