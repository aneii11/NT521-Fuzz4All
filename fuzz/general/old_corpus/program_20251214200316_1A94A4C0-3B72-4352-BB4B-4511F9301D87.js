function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
typeof F0 === "undefined";
