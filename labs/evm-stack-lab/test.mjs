import solc from 'solc'
import {examples} from './examples.mjs'
import {Interface,hexlify,getBytes} from 'ethers'
import {createEVM} from '@ethereumjs/evm'
import {Common,Mainnet} from '@ethereumjs/common'
const vm=await createEVM({common:new Common({chain:Mainnet,hardfork:'cancun'})})
let trace=[]
vm.events.on('step',s=>{if(['ADD','MUL','RETURN'].includes(s.opcode.name))trace.push([s.pc,s.opcode.name,s.stack.map(Number)])})
console.log(solc.version())
async function test(content,input,viaIR=false,enabled=false){
let out=JSON.parse(solc.compile(JSON.stringify({language:'Solidity',sources:{'Example.sol':{content}},settings:{evmVersion:'cancun',viaIR,optimizer:{enabled,runs:200},outputSelection:{'*':{'*':['abi','evm.deployedBytecode.object']}}}})))
let err=out.errors?.find(e=>e.severity=='error')
if(err){console.log(err.formattedMessage.slice(0,480));return}
let c=Object.values(out.contracts['Example.sol'])[0]
trace=[]
let result=await vm.runCode({code:getBytes('0x'+c.evm.deployedBytecode.object),data:getBytes(new Interface(c.abi).encodeFunctionData('run',[input])),gasLimit:10000000n})
console.log({viaIR,enabled,result:BigInt(hexlify(result.returnValue))})
if(typeof input=='number')console.log(JSON.stringify(trace))
}
for(let x of [7,9])await test(examples.find(e=>e.id=='stack').code,x)
const input=Array.from({length:16},(_,i)=>i+1)
const wrap=body=>'pragma solidity ^0.8.30; contract Sum { function run(uint256[16] calldata x) external pure returns(uint256) {\n'+body+'\n}}'
let body='return '+input.map(i=>'x['+(i-1)+']').join(' + ')+';'
for(let [ir,opt] of [[false,false],[false,true],[true,true]])await test(wrap(body),input,ir,opt)
await test(wrap('uint256 sum; for(uint256 i; i < x.length; ++i) sum += x[i]; return sum;'),input)
for(let n=12;n<16;n++){console.log('terms',n);await test(wrap('return '+input.slice(0,n).map(i=>'x['+(i-1)+']').join(' + ')+';'),input)}
for(let code of ['60078060050102','600760050102']){
let stack;vm.events.on('step',s=>stack=s.stack)
let r=await vm.runCode({code:getBytes('0x'+code+'00'),gasLimit:100000n});console.log(code,stack,r.exceptionError?.error)}
import fs from 'node:fs'
const read=name=>fs.readFileSync(new URL(name,import.meta.url),'utf8')
const code=read('Sum.sol')
await test(code,input)
await test(code.replace(' + x[15]',''),input)
await test(code,input,true,true)
await test(read('RunningTotal.sol'),input)
