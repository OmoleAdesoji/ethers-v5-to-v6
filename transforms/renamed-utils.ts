/**
 * ethers/v5-to-v6 — Transform 5: Renamed utility functions
 *
 * Some top-level ethers functions were renamed (not just moved from utils).
 *
 * v5 → v6
 * ethers.utils.solidityKeccak256(types, values) → ethers.solidityPackedKeccak256(types, values)
 * ethers.utils.solidityPack(types, values)      → ethers.solidityPacked(types, values)
 * ethers.utils.soliditySha256(types, values)    → ethers.solidityPackedSha256(types, values)
 * ethers.getDefaultProvider(network)            → ethers.getDefaultProvider(network) [same]
 * ethers.utils.formatBytes32String(x)           → ethers.encodeBytes32String(x)
 * ethers.utils.parseBytes32String(x)            → ethers.decodeBytes32String(x)
 * ethers.utils.base58.decode(x)                 → ethers.decodeBase58(x)
 * ethers.utils.base58.encode(x)                 → ethers.encodeBase58(x)
 * ethers.utils.base64.decode(x)                 → ethers.decodeBase64(x)
 * ethers.utils.base64.encode(x)                 → ethers.encodeBase64(x)
 */

import type { Transform } from "codemod:ast-grep";
import type TSX from "codemod:ast-grep/langs/tsx";

const transform: Transform<TSX> = (root) => {
  const rootNode = root.root();
  const edits: ReturnType<typeof rootNode.replace>[] = [];

  // ethers.utils.solidityKeccak256 → ethers.solidityPackedKeccak256
  const solidityKeccak = rootNode.findAll({
    rule: { pattern: "ethers.utils.solidityKeccak256($$$ARGS)", kind: "call_expression" },
  });
  for (const node of solidityKeccak) {
    const args = node.getMatch("ARGS")?.text() ?? "";
    edits.push(node.replace(`ethers.solidityPackedKeccak256(${args})`));
  }

  // ethers.utils.solidityPack → ethers.solidityPacked
  const solidityPack = rootNode.findAll({
    rule: { pattern: "ethers.utils.solidityPack($$$ARGS)", kind: "call_expression" },
  });
  for (const node of solidityPack) {
    const args = node.getMatch("ARGS")?.text() ?? "";
    edits.push(node.replace(`ethers.solidityPacked(${args})`));
  }

  // ethers.utils.soliditySha256 → ethers.solidityPackedSha256
  const soliditySha = rootNode.findAll({
    rule: { pattern: "ethers.utils.soliditySha256($$$ARGS)", kind: "call_expression" },
  });
  for (const node of soliditySha) {
    const args = node.getMatch("ARGS")?.text() ?? "";
    edits.push(node.replace(`ethers.solidityPackedSha256(${args})`));
  }

  // ethers.utils.formatBytes32String → ethers.encodeBytes32String
  const formatBytes32 = rootNode.findAll({
    rule: { pattern: "ethers.utils.formatBytes32String($ARG)", kind: "call_expression" },
  });
  for (const node of formatBytes32) {
    const arg = node.getMatch("ARG")?.text() ?? "";
    edits.push(node.replace(`ethers.encodeBytes32String(${arg})`));
  }

  // ethers.utils.parseBytes32String → ethers.decodeBytes32String
  const parseBytes32 = rootNode.findAll({
    rule: { pattern: "ethers.utils.parseBytes32String($ARG)", kind: "call_expression" },
  });
  for (const node of parseBytes32) {
    const arg = node.getMatch("ARG")?.text() ?? "";
    edits.push(node.replace(`ethers.decodeBytes32String(${arg})`));
  }

  // ethers.utils.base58.decode → ethers.decodeBase58
  const base58Decode = rootNode.findAll({
    rule: { pattern: "ethers.utils.base58.decode($ARG)", kind: "call_expression" },
  });
  for (const node of base58Decode) {
    const arg = node.getMatch("ARG")?.text() ?? "";
    edits.push(node.replace(`ethers.decodeBase58(${arg})`));
  }

  // ethers.utils.base58.encode → ethers.encodeBase58
  const base58Encode = rootNode.findAll({
    rule: { pattern: "ethers.utils.base58.encode($ARG)", kind: "call_expression" },
  });
  for (const node of base58Encode) {
    const arg = node.getMatch("ARG")?.text() ?? "";
    edits.push(node.replace(`ethers.encodeBase58(${arg})`));
  }

  // ethers.utils.base64.decode → ethers.decodeBase64
  const base64Decode = rootNode.findAll({
    rule: { pattern: "ethers.utils.base64.decode($ARG)", kind: "call_expression" },
  });
  for (const node of base64Decode) {
    const arg = node.getMatch("ARG")?.text() ?? "";
    edits.push(node.replace(`ethers.decodeBase64(${arg})`));
  }

  // ethers.utils.base64.encode → ethers.encodeBase64
  const base64Encode = rootNode.findAll({
    rule: { pattern: "ethers.utils.base64.encode($ARG)", kind: "call_expression" },
  });
  for (const node of base64Encode) {
    const arg = node.getMatch("ARG")?.text() ?? "";
    edits.push(node.replace(`ethers.encodeBase64(${arg})`));
  }

  if (edits.length === 0) return null;
  return rootNode.commitEdits(edits);
};

export default transform;
