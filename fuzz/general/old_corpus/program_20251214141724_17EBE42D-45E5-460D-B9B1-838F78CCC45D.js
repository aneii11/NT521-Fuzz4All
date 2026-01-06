const v1 = [WeakMap,WeakMap,WeakMap];
for (let i = 0; i < 25; i++) {
    function F2(a4, a5) {
        if (!new.target) { throw 'must be called with new'; }
        const t4 = v1.constructor;
        t4(a4, this);
        for (let i = 0; i < 5; i++) {
        }
    }
    new F2();
}
