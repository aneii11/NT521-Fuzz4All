function F0() {
    if (!new.target) { throw 'must be called with new'; }
    function F3(a5) {
        if (!new.target) { throw 'must be called with new'; }
    }
    Reflect.construct(F3, Reflect, WeakMap);
}
new F0();
new F0();
new F0();
