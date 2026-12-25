# Double charge finder

A small checkout, written in [Blood](https://blood-lang.org/) 0.0.23, that asks one question: can a card be charged twice?

![The page after the search: seven steps on the left, and a card statement showing the same $49 charge twice](docs/charged-twice.png)

Pages time out, people tap Pay again, and the first attempt may still be running on the server. Blood's `verify` library tries the possible sequences of events, shortest first.

| How the server protects itself | Result |
|---|---|
| No protection | Charged twice in 5 steps |
| Check whether the order is already paid | Charged twice in 7 steps, although its unit tests pass |
| One idempotency key per order | Safe in all 311 reachable states |

Built with [Claude Code](https://claude.com/claude-code). This is a model with up to three taps of Pay. It is not a real payment system, and it does not prove that one is safe.

**[Play with it in your browser](https://itsnjz.github.io/double-charge/)**, or open `dist/index.html`. It is one file, with the Blood code inside as 49 KB of WebAssembly.

## Files

- `src/checkout.blood`: the rules, as a state machine
- `src/search.blood`: what must never happen, and the search
- `src/checkout_tests.blood`: the tests
- `src/main.blood`: the command line report
- `src/web.blood` and `web/index.html`: the browser version

## Build it

You need Blood, LLVM (for `clang` and `wasm-ld`), Node, and on Windows the Visual Studio C++ Build Tools.

```sh
blood pkg fetch
blood test
blood run
node scripts/build-web.mjs
```

## Timing Blood on its own source

Blood's README says that checking a one-line change to its own compiler takes about 0.2 seconds. Measured on 25 December 2026 with the v0.0.23 source (4.2 million lines of `.blood` files), Windows 11 and a Ryzen 5 7600:

| `blood check` | Time |
|---|---|
| First check, nothing cached (other work was running) | 450 s |
| One-line change to a compiler function | 1.8 to 1.9 s |
| Nothing changed | 1.6 to 1.8 s |

In a profiled run of 1.88 s, reading the source files took 1.59 s and checking the change took 62 ms. A change in a different file took 3.5 s, and a deliberate type error took 11 s to report. Windows support is experimental.

## License

[MIT](LICENSE)
