Uint8Array Base64 Helpers

The Base64 helpers provide built-in conversion between raw bytes and Base64 text via the typed array APIs:

- Uint8Array.prototype.toBase64(options?) → string
- Uint8Array.fromBase64(base64, options?) → Uint8Array

These APIs enable lossless encoding/decoding without relying on host-specific functions. Implementations may support options such as selecting the alphabet (standard base64 vs base64url) and handling of padding or whitespace.

Encoding bytes to Base64

const bytes = new Uint8Array([0xde, 0xad, 0xbe, 0xef]);
const b64 = bytes.toBase64();
// Example output: "3q2+7w=="

Decoding Base64 to bytes

const decoded = Uint8Array.fromBase64("3q2+7w==");
// decoded is a Uint8Array([0xde, 0xad, 0xbe, 0xef])

Round-trip with text using TextEncoder/TextDecoder

const enc = new TextEncoder();
const dec = new TextDecoder();
const original = "hello, world";
const data = enc.encode(original);
const base64 = data.toBase64();
const restored = Uint8Array.fromBase64(base64);
console.log(dec.decode(restored));

Interoperability with base64url

// Example option usage if supported by the engine:
// const urlB64 = data.toBase64({ alphabet: "base64url", pad: false });
// const back = Uint8Array.fromBase64(urlB64, { alphabet: "base64url", loose: true });

Error handling
- Decoding invalid Base64 data should throw or reject.
- For large inputs, conversion can be memory intensive; test slices and streaming patterns when possible.

