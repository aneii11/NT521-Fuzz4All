const v0 = [-1.0,-1000000000000.0];
for (let i = 0; i < 50; i++) {
    const v1 = {};
    function f3(a4) {
        function F5() {
            if (!new.target) { throw 'must be called with new'; }
            try { this(); } catch (e) {}
        }
        new F5();
    }
    Proxy[Symbol.toPrimitive] = f3;
    const v11 = new Proxy(v0, v1);
    v11[Proxy] = v0;
}
