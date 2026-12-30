const starter = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

contract Playground {`
export const examples=[
  {id:'copy', title:'Storage to memory', hint:'Change a copy of a fixed array', args:['99'], focus:1,
  code: `${starter}
    uint256[3] numbers = [10, 20, 30];

    function run(uint256 value)
        external view returns (uint256)
    {
        uint256[3] memory temp = numbers;
        temp[0] = value;
        return numbers[0];
    }
}`},
  {id:'storage', title:'Storage reference', hint:'Write through a local storage alias',args:['99'], focus:1,
  code: `${starter}
    uint256[3] numbers = [10, 20, 30];

    function run(uint256 value)
        external returns (uint256)
    {
        uint256[3] storage ref = numbers;
        ref[0] = value;
        return numbers[0];
    }
}`},
  {id:'memory', title:'Memory reference',hint:'Share an array between two names',args:['99'],focus:2,
  code:`${starter}
    function run(uint256 value)
        external pure returns (uint256)
    {
        uint256[3] memory a = [uint256(10), 20, 30];
        uint256[3] memory b = a;
        b[0] = value;
        return a[0];
    }
}`},
  {id:'calldata',title:'Read from calldata',hint:'Read an element directly from the input',args:['[10, 20, 30]'],focus:1,
  code:`${starter}
    function run(uint256[] calldata values)
        external pure returns (uint256)
    {
        uint256 first = values[0];
        return first;
    }
}`},
  {id:'decode',title:'Calldata to memory',hint:'Make a writable copy of the input',args:['[10, 20, 30]'],focus:1,
  code:`${starter}
    function run(uint256[] calldata values)
        external pure returns (uint256)
    {
        uint256[] memory temp = values;
        temp[0] = 99;
        return temp[0];
    }
}`},
  {id:'stack',title:'Stack arithmetic',hint:'Follow the value of a local variable',args:['7'],focus:1,
  code:`${starter}
    function run(uint256 value)
        external pure returns (uint256)
    {
        uint256 a = value;
        uint256 b = a;
        b = b + 5;
        return a * b;
    }
}`},
  {id:'persist',title:'Memory to storage',hint:'Assign a new array to persistent state',args:['[4, 5, 6]'],focus:1,
  code:`${starter}
    uint256[3] numbers = [10, 20, 30];

    function run(uint256[3] memory input)
        external returns (uint256)
    {
        numbers = input;
        input[0] = 99;
        return numbers[0];
    }
}`}
]

