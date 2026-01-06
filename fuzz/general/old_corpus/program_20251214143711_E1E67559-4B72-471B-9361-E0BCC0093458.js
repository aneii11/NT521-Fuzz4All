try {
    function f0() {
        return f0;
    }
    with (Array) {
        f0();
    }
} catch(e3) {
}
