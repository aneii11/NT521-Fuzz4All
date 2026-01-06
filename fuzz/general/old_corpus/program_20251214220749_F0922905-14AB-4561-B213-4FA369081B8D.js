for (let i = 0; i < 50; i++) {
    class C0 {
    }
    function f1() {
        function f3() {
        }
        +(1 === f3);
    }
    C0.constructor = f1;
    const t9 = C0.constructor;
    t9();
}
