/**
 * ethers/v5-to-v6 — Transform 1: Remove ethers.utils namespace
 *
 * In ethers v6, all ethers.utils.* functions were promoted to the top-level
 * ethers namespace. This transform handles all known stable mappings.
 *
 * v5 → v6
 * ethers.utils.parseEther(x)          → ethers.parseEther(x)
 * ethers.utils.formatEther(x)         → ethers.formatEther(x)
 * ethers.utils.parseUnits(x, y)       → ethers.parseUnits(x, y)
 * ethers.utils.formatUnits(x, y)      → ethers.formatUnits(x, y)
 * ethers.utils.hexlify(x)             → ethers.hexlify(x)
 * ethers.utils.hexValue(x)            → ethers.toBeHex(x)
 * ethers.utils.hexZeroPad(x, n)       → ethers.zeroPadValue(x, n)
 * ethers.utils.hexStripZeros(x)       → ethers.stripZerosLeft(x)
 * ethers.utils.keccak256(x)           → ethers.keccak256(x)
 * ethers.utils.sha256(x)              → ethers.sha256(x)
 * ethers.utils.id(x)                  → ethers.id(x)
 * ethers.utils.arrayify(x)            → ethers.getBytes(x)
 * ethers.utils.hexlify(x)             → ethers.hexlify(x)
 * ethers.utils.isAddress(x)           → ethers.isAddress(x)
 * ethers.utils.getAddress(x)          → ethers.getAddress(x)
 * ethers.utils.isHexString(x)         → ethers.isHexString(x)
 * ethers.utils.toUtf8Bytes(x)         → ethers.toUtf8Bytes(x)
 * ethers.utils.toUtf8String(x)        → ethers.toUtf8String(x)
 * ethers.utils.base64                 → ethers.encodeBase64 / ethers.decodeBase64
 * ethers.utils.defaultAbiCoder        → ethers.AbiCoder.defaultAbiCoder()
 * ethers.utils.Interface(abi)         → new ethers.Interface(abi)
 * ethers.utils.RLP.encode(x)          → ethers.encodeRlp(x)
 * ethers.utils.RLP.decode(x)          → ethers.decodeRlp(x)
 */

import type { Transform } from "codemod:ast-grep";
import type TSX from "codemod:ast-grep/langs/tsx";

// Direct 1:1 mappings from ethers.utils.X → ethers.X
const DIRECT_MAPPINGS: Record<string, string> = {
  parseEther: "parseEther",
  formatEther: "formatEther",
  parseUnits: "parseUnits",
  formatUnits: "formatUnits",
  hexlify: "hexlify",
  keccak256: "keccak256",
  sha256: "sha256",
  id: "id",
  isAddress: "isAddress",
  getAddress: "getAddress",
  isHexString: "isHexString",
  toUtf8Bytes: "toUtf8Bytes",
  toUtf8String: "toUtf8String",
  concat: "concat",
  zeroPad: "zeroPadBytes",
  splitSignature: "Signature.from",
  joinSignature: "Signature.from",
  verifyMessage: "verifyMessage",
  verifyTypedData: "verifyTypedData",
  hashMessage: "hashMessage",
  serializeTransaction: "Transaction.from",
  computeAddress: "computeAddress",
  recoverAddress: "recoverAddress",
  namehash: "namehash",
  dnsEncode: "dnsEncode",
};

// Renamed mappings from ethers.utils.X → ethers.Y (different name)
const RENAMED_MAPPINGS: Record<string, string> = {
  hexValue: "toBeHex",
  hexZeroPad: "zeroPadValue",
  hexStripZeros: "stripZerosLeft",
  arrayify: "getBytes",
  hexDataSlice: "dataSlice",
  hexDataLength: "dataLength",
  base58: "encodeBase58",
};

const transform: Transform<TSX> = (root) => {
  const rootNode = root.root();
  const edits: ReturnType<typeof rootNode.replace>[] = [];

  // Pattern: ethers.utils.FUNC($$$ARGS)
  // Matches call expressions on the ethers.utils namespace
  for (const [v5Name, v6Name] of Object.entries(DIRECT_MAPPINGS)) {
    const calls = rootNode.findAll({
      rule: {
        pattern: `ethers.utils.${v5Name}($$$ARGS)`,
        kind: "call_expression",
      },
    });

    for (const call of calls) {
      const argsNode = call.getMatch("ARGS");
      const args = argsNode?.text() ?? "";
      edits.push(call.replace(`ethers.${v6Name}(${args})`));
    }
  }

  // Renamed mappings
  for (const [v5Name, v6Name] of Object.entries(RENAMED_MAPPINGS)) {
    const calls = rootNode.findAll({
      rule: {
        pattern: `ethers.utils.${v5Name}($$$ARGS)`,
        kind: "call_expression",
      },
    });

    for (const call of calls) {
      const argsNode = call.getMatch("ARGS");
      const args = argsNode?.text() ?? "";
      edits.push(call.replace(`ethers.${v6Name}(${args})`));
    }
  }

  // Special: ethers.utils.defaultAbiCoder.encode($$$ARGS)
  //       → ethers.AbiCoder.defaultAbiCoder().encode($$$ARGS)
  const abiCoderEncode = rootNode.findAll({
    rule: {
      pattern: "ethers.utils.defaultAbiCoder.encode($$$ARGS)",
      kind: "call_expression",
    },
  });
  for (const call of abiCoderEncode) {
    const argsNode = call.getMatch("ARGS");
    const args = argsNode?.text() ?? "";
    edits.push(call.replace(`ethers.AbiCoder.defaultAbiCoder().encode(${args})`));
  }

  // Special: ethers.utils.defaultAbiCoder.decode($$$ARGS)
  //       → ethers.AbiCoder.defaultAbiCoder().decode($$$ARGS)
  const abiCoderDecode = rootNode.findAll({
    rule: {
      pattern: "ethers.utils.defaultAbiCoder.decode($$$ARGS)",
      kind: "call_expression",
    },
  });
  for (const call of abiCoderDecode) {
    const argsNode = call.getMatch("ARGS");
    const args = argsNode?.text() ?? "";
    edits.push(call.replace(`ethers.AbiCoder.defaultAbiCoder().decode(${args})`));
  }

  // Special: new ethers.utils.Interface(abi) → new ethers.Interface(abi)
  const iface = rootNode.findAll({
    rule: {
      pattern: "new ethers.utils.Interface($$$ARGS)",
      kind: "new_expression",
    },
  });
  for (const call of iface) {
    const argsNode = call.getMatch("ARGS");
    const args = argsNode?.text() ?? "";
    edits.push(call.replace(`new ethers.Interface(${args})`));
  }

  // Special: ethers.utils.RLP.encode($$$ARGS) → ethers.encodeRlp($$$ARGS)
  const rlpEncode = rootNode.findAll({
    rule: { pattern: "ethers.utils.RLP.encode($$$ARGS)", kind: "call_expression" },
  });
  for (const call of rlpEncode) {
    const argsNode = call.getMatch("ARGS");
    const args = argsNode?.text() ?? "";
    edits.push(call.replace(`ethers.encodeRlp(${args})`));
  }

  // Special: ethers.utils.RLP.decode($$$ARGS) → ethers.decodeRlp($$$ARGS)
  const rlpDecode = rootNode.findAll({
    rule: { pattern: "ethers.utils.RLP.decode($$$ARGS)", kind: "call_expression" },
  });
  for (const call of rlpDecode) {
    const argsNode = call.getMatch("ARGS");
    const args = argsNode?.text() ?? "";
    edits.push(call.replace(`ethers.decodeRlp(${args})`));
  }

  if (edits.length === 0) return null;
  return rootNode.commitEdits(edits);
};

export default transform;
