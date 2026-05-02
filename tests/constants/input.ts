import { ethers } from "ethers";

// Address constants
const zero = ethers.constants.AddressZero;
const hashZero = ethers.constants.HashZero;

// Numeric constants
const maxUint = ethers.constants.MaxUint256;
const maxInt = ethers.constants.MaxInt256;
const minInt = ethers.constants.MinInt256;
const weiPerEther = ethers.constants.WeiPerEther;

// Small numeric BigNumber constants → BigInt literals
const negOne = ethers.constants.NegativeOne;
const zeroVal = ethers.constants.Zero;
const one = ethers.constants.One;
const two = ethers.constants.Two;

// Usage in conditions
if (balance.gt(ethers.constants.Zero)) {
  console.log("has balance");
}

// Usage in comparisons
const isMaxed = allowance.eq(ethers.constants.MaxUint256);

// Usage in function calls
function approve(spender: string, amount = ethers.constants.MaxUint256) {
  return token.approve(spender, amount);
}
