// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

contract RunningTotal {
    function run(uint256[16] calldata x)
        external pure returns (uint256)
    {
        uint256 sum;
        for (uint256 i; i < x.length; ++i) {
            sum += x[i];
        }
        return sum;
    }
}
