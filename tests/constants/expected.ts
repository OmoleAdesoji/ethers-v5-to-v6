import { ethers } from "ethers";

// Address constants
const zero = ethers.ZeroAddress;
const hashZero = ethers.ZeroHash;

// Numeric constants
const maxUint = ethers.MaxUint256;
const maxInt = ethers.MaxInt256;
const minInt = ethers.MinInt256;
const weiPerEther = ethers.WeiPerEther;

// Small numeric BigNumber constants → BigInt literals
const negOne = -1n;
const zeroVal = 0n;
const one = 1n;
const two = 2n;

// Usage in conditions
if (balance.gt(0n)) {
  console.log("has balance");
}

// Usage in comparisons
const isMaxed = allowance.eq(ethers.MaxUint256);

// Usage in function calls
function approve(spender: string, amount = ethers.MaxUint256) {
  return token.approve(spender, amount);
}
