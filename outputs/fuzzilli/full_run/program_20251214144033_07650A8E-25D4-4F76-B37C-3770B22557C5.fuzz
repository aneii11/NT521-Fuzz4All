for (let i = 0; i < 25; i++) {
    let v0 = 10;
    for (; v0--;) {
        function F2() {
            if (!new.target) { throw 'must be called with new'; }
        }
        try { F2.call(); } catch (e) {}
    }
}
%MajorGCForCompilerTesting();
