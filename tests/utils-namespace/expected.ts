import { ethers } from "ethers";

// Parsing
const wei = ethers.parseEther("1.0");
const formatted = ethers.formatEther(wei);
const units = ethers.parseUnits("1000", 6);
const fUnits = ethers.formatUnits(units, 6);

// Hashing
const hash = ethers.keccak256(ethers.toUtf8Bytes("hello"));
const sha = ethers.sha256(ethers.toUtf8Bytes("world"));
const id = ethers.id("Transfer(address,address,uint256)");

// Hex
const hex = ethers.hexlify(255);
const padded = ethers.zeroPadValue("0x1", 32);
const stripped = ethers.stripZerosLeft("0x000123");
const hexVal = ethers.toBeHex(255);
const bytes = ethers.getBytes("0xdeadbeef");

// Address
const isAddr = ethers.isAddress("0x123");
const checked = ethers.getAddress("0xd8da6bf26964af9d7eed9e03e53415d37aa96045");

// Encoding
const utf8Bytes = ethers.toUtf8Bytes("hello world");
const utf8Str = ethers.toUtf8String(utf8Bytes);

// ABI Coder
const encoded = ethers.AbiCoder.defaultAbiCoder().encode(["uint256", "address"], [100, "0x123"]);
const decoded = ethers.AbiCoder.defaultAbiCoder().decode(["uint256"], encoded);

// Interface
const iface = new ethers.Interface(["function transfer(address,uint256)"]);

// RLP
const rlpEncoded = ethers.encodeRlp(["0x01", "0x02"]);
const rlpDecoded = ethers.decodeRlp(rlpEncoded);

// Concat
const concatenated = ethers.concat([bytes, utf8Bytes]);
