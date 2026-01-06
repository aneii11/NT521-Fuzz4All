function F0(a2, ...a3) {
    if (!new.target) { throw 'must be called with new'; }
    function f4() {
        return f4;
    }
    f4.caller;
}
new F0();
