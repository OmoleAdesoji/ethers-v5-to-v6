import { ethers, BigNumber } from "ethers";

// ethers.BigNumber.from
const a = ethers.BigNumber.from("1000000000000000000");
const b = ethers.BigNumber.from(42);
const c = ethers.BigNumber.from("0xff");

// Standalone BigNumber.from
const d = BigNumber.from("500");
const e = BigNumber.from(tokenAmount);

// isBigNumber
const check = ethers.BigNumber.isBigNumber(someValue);

// .toNumber()
const num = balance.toNumber();
const gasNum = gasLimit.toNumber();

// .toBigInt()
const bigintVal = someBN.toBigInt();
const another = balance.toBigInt();

// .isZero()
const isEmpty = balance.isZero();

// .isNegative()
const isNeg = delta.isNegative();
