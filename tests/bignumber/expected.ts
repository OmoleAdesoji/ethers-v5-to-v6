import { ethers, BigNumber } from "ethers";

// ethers.BigNumber.from
const a = BigInt("1000000000000000000");
const b = BigInt(42);
const c = BigInt("0xff");

// Standalone BigNumber.from
const d = BigInt("500");
const e = BigInt(tokenAmount);

// isBigNumber
const check = typeof someValue === "bigint";

// .toNumber()
const num = Number(balance);
const gasNum = Number(gasLimit);

// .toBigInt()
const bigintVal = someBN;
const another = balance;

// .isZero()
const isEmpty = balance === 0n;

// .isNegative()
const isNeg = delta < 0n;
