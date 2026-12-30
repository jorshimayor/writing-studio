# Reproduce the “Stack too deep” results

Companion to the article *Why Does Solidity Say “Stack Too Deep” With 1,024 Slots?* on [jorshimayor.com](https://jorshimayor.com/blog). Use Node.js 24 and npm. In this directory run `npm ci`, then `npm test`. If npm 12.0.2 stops without naming an error, use `npm ci --no-audit`. No key, RPC URL, wallet or live funds are required.

| Script | What it does |
|---|---|
| `test.mjs` | Compiles with solc 0.8.30 for Cancun and runs the results on a local EthereumJS EVM. `Sum.sol` is the article's 16-term function and `RunningTotal.sol` is the loop version. |
| `glamsterdam.mjs` | Compiles the 16-term function with solc 0.9.0 for Osaka and for the experimental Amsterdam target, then searches the successful builds for `DUPN`, `SWAPN` and `EXCHANGE`. |

`results.txt` holds the saved output of `npm test`. The compiler errors and the stack underflow in the output are intentional. Each trace lists the program counter, the opcode, and the words from bottom to top before execution.

`examples.mjs` comes from the [Solidity Memory Playground](https://github.com/jorshimayor/solidity-memory-playground/blob/main/src/examples.js). Only its Stack arithmetic example runs here. The contracts are unaudited teaching examples.
