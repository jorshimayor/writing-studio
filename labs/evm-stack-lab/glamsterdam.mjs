// Compiles the 16-term function with Solidity 0.9.0 for Osaka and for the experimental
// Amsterdam target, then looks for the EIP-8024 instructions in any build that succeeds.
import solc from 'solc9'
console.log(solc.version())
const sum = [...Array(16).keys()].map(i => `x[${i}]`).join(' + ')
const content = `// SPDX-License-Identifier: MIT
pragma solidity 0.9.0;
contract Sum { function run(uint256[16] calldata x) external pure returns (uint256) { return ${sum}; } }`
const optimizer = { enabled: true, runs: 200 }
for (const [name, extra] of [['Default', {}], ['Optimiser on', { optimizer }], ['Optimiser and viaIR on', { viaIR: true, optimizer }]]) {
  for (const evmVersion of ['osaka', 'amsterdam']) {
    const out = JSON.parse(solc.compile(JSON.stringify({ language: 'Solidity', sources: { 'Sum.sol': { content } },
      settings: { experimental: true, evmVersion, ...extra, outputSelection: { '*': { '*': ['evm.deployedBytecode.opcodes'] } } } })))
    const error = out.errors?.find(e => e.severity === 'error')
    if (error) { console.log(name, evmVersion, error.message.includes('Stack too deep') ? 'Stack too deep' : error.message); continue }
    const found = out.contracts['Sum.sol'].Sum.evm.deployedBytecode.opcodes.match(/\b(DUPN|SWAPN|EXCHANGE)\b/g) ?? []
    console.log(name, evmVersion, 'Compiles, new instructions found:', found.length)
  }
}
