JavaScript await using Declarations

The await using declaration is part of the Explicit Resource Management proposal. It enables deterministic cleanup of asynchronously disposable resources when control leaves the scope, similar to try/finally but expressed declaratively.

Resources opt into this protocol by defining one of the special methods:
- [Symbol.dispose]() for synchronous cleanup, used with using
- [Symbol.asyncDispose]() for asynchronous cleanup, used with await using

Semantics
- Scope-bound: A resource declared with await using is disposed automatically when the declaration’s scope exits, even on exceptions.
- Ordering: Multiple declarations in the same statement are disposed in reverse order of declaration.
- Async context: await using may appear inside an async function or anywhere that allows await (e.g., top-level in ES modules or inside an async IIFE).
- Disposal result: The disposer may return a Promise; disposal completes after the Promise settles.

Basic Example

class AsyncResource {
  constructor(name) { this.name = name; this.open = true; }
  async [Symbol.asyncDispose]() {
    // asynchronous cleanup logic
    await Promise.resolve();
    this.open = false;
  }
}

async function demo() {
  await using r = new AsyncResource('r');
  // use r while in-scope
}
demo();

Multiple Resources and Ordering

async function f() {
  await using a = new AsyncResource('a'),
               b = new AsyncResource('b');
  // b is disposed first, then a
}

Using inside an async IIFE (no top-level await needed)

(async () => {
  await using res = new AsyncResource('x');
  // work with res
})();

Mixing synchronous and asynchronous disposables

class SyncRes { [Symbol.dispose]() { /* sync cleanup */ } }
class AsyncRes { async [Symbol.asyncDispose]() { /* async cleanup */ } }

async function g() {
  using s = new SyncRes();
  await using t = new AsyncRes();
}

