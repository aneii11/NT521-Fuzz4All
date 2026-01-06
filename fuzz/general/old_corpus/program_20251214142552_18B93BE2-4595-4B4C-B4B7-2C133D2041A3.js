new Uint8Array();
for (let i = 0; i < 25; i++) {
    for (let i = 0; i < 10; i++) {
        function F2() {
            if (!new.target) { throw 'must be called with new'; }
        }
        try { F2.call(); } catch (e) {}
    }
}
%MajorGCForCompilerTesting();
