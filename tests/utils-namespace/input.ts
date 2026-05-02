import { ethers } from "ethers";

// Parsing
const wei = ethers.utils.parseEther("1.0");
const formatted = ethers.utils.formatEther(wei);
const units = ethers.utils.parseUnits("1000", 6);
const fUnits = ethers.utils.formatUnits(units, 6);

// Hashing
const hash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("hello"));
const sha = ethers.utils.sha256(ethers.utils.toUtf8Bytes("world"));
const id = ethers.utils.id("Transfer(address,address,uint256)");

// Hex
const hex = ethers.utils.hexlify(255);
const padded = ethers.utils.hexZeroPad("0x1", 32);
const stripped = ethers.utils.hexStripZeros("0x000123");
const hexVal = ethers.utils.hexValue(255);
const bytes = ethers.utils.arrayify("0xdeadbeef");

// Address
const isAddr = ethers.utils.isAddress("0x123");
const checked = ethers.utils.getAddress("0xd8da6bf26964af9d7eed9e03e53415d37aa96045");

// Encoding
const utf8Bytes = ethers.utils.toUtf8Bytes("hello world");
const utf8Str = ethers.utils.toUtf8String(utf8Bytes);

// ABI Coder
const encoded = ethers.utils.defaultAbiCoder.encode(["uint256", "address"], [100, "0x123"]);
const decoded = ethers.utils.defaultAbiCoder.decode(["uint256"], encoded);

// Interface
const iface = new ethers.utils.Interface(["function transfer(address,uint256)"]);

// RLP
const rlpEncoded = ethers.utils.RLP.encode(["0x01", "0x02"]);
const rlpDecoded = ethers.utils.RLP.decode(rlpEncoded);

// Concat
const concatenated = ethers.utils.concat([bytes, utf8Bytes]);
