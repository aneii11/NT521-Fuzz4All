const v2 = new Int8Array(3687);
for (const v3 of v2) {
    function f4() {
        arguments.length = arguments;
        delete arguments[9];
        return Int8Array;
    }
    f4();
}
