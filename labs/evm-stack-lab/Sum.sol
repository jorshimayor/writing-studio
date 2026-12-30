// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

contract Sum {
    function run(uint256[16] calldata x)
        external pure returns (uint256)
    {
        return x[0] + x[1] + x[2] + x[3]
             + x[4] + x[5] + x[6] + x[7]
             + x[8] + x[9] + x[10] + x[11]
             + x[12] + x[13] + x[14] + x[15];
    }
}
