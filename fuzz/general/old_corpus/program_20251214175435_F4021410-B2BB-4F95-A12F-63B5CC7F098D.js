for (let v1 = 0; v1 < 10; v1++) {
    for (let v2 = 0; v2 < 10; v2++) {
        function f3(a4, a5, a6, a7) {
            try { a6.p(); } catch (e) {}
            return Symbol;
        }
        new Promise(f3);
    }
}
