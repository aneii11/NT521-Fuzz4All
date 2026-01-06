let v1 = 4096n;
let v2 = 1.0;
function F3(a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    [v1,v2] = "2";
    eval(a6);
}
new F3("2", "2");
new F3(v2, v2);
