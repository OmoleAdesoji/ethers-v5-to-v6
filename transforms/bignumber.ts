/**
 * ethers/v5-to-v6 — Transform 4: BigNumber → BigInt
 *
 * In ethers v6, BigNumber was removed in favor of native JavaScript BigInt.
 *
 * v5 → v6
 * ethers.BigNumber.from(x)         → BigInt(x)
 * BigNumber.from(x)                → BigInt(x)  (when imported)
 * someBN.add(other)                → someBN + other   [AI handles — context-dependent]
 * someBN.sub(other)                → someBN - other   [AI handles]
 * someBN.mul(other)                → someBN * other   [AI handles]
 * someBN.div(other)                → someBN / other   [AI handles]
 * someBN.eq(other)                 → someBN === other [AI handles]
 * someBN.gt(other)                 → someBN > other   [AI handles]
 * someBN.lt(other)                 → someBN < other   [AI handles]
 * someBN.gte(other)                → someBN >= other  [AI handles]
 * someBN.lte(other)                → someBN <= other  [AI handles]
 * someBN.toNumber()                → Number(someBN)   [deterministic]
 * someBN.toString()                → someBN.toString() [same, skip]
 * someBN.toBigInt()                → someBN [BigInt already]
 * someBN.isZero()                  → someBN === 0n    [deterministic]
 * someBN.isNegative()              → someBN < 0n      [deterministic]
 * ethers.BigNumber.isBigNumber(x)  → typeof x === "bigint"
 *
 * Note: Arithmetic method chains (.add, .sub, etc.) are left for AI step
 * because they require tracking which variables hold BigNumber values.
 */

import type { Transform } from "codemod:ast-grep";
import type TSX from "codemod:ast-grep/langs/tsx";

const transform: Transform<TSX> = (root) => {
  const rootNode = root.root();
  const edits: ReturnType<typeof rootNode.replace>[] = [];

  // ethers.BigNumber.from($ARG) → BigInt($ARG)
  const ethBNFrom = rootNode.findAll({
    rule: {
      pattern: "ethers.BigNumber.from($ARG)",
      kind: "call_expression",
    },
  });
  for (const node of ethBNFrom) {
    const arg = node.getMatch("ARG")?.text() ?? "";
    edits.push(node.replace(`BigInt(${arg})`));
  }

  // BigNumber.from($ARG) → BigInt($ARG)  (standalone import usage)
  const bnFrom = rootNode.findAll({
    rule: {
      pattern: "BigNumber.from($ARG)",
      kind: "call_expression",
    },
  });
  for (const node of bnFrom) {
    const arg = node.getMatch("ARG")?.text() ?? "";
    edits.push(node.replace(`BigInt(${arg})`));
  }

  // ethers.BigNumber.isBigNumber($ARG) → typeof $ARG === "bigint"
  const isBigNumber = rootNode.findAll({
    rule: {
      pattern: "ethers.BigNumber.isBigNumber($ARG)",
      kind: "call_expression",
    },
  });
  for (const node of isBigNumber) {
    const arg = node.getMatch("ARG")?.text() ?? "";
    edits.push(node.replace(`typeof ${arg} === "bigint"`));
  }

  // $VAR.toNumber() → Number($VAR)
  // We match the full call and replace conservatively
  const toNumber = rootNode.findAll({
    rule: {
      pattern: "$VAR.toNumber()",
      kind: "call_expression",
    },
  });
  for (const node of toNumber) {
    const varText = node.getMatch("VAR")?.text() ?? "";
    // Only transform if it looks like a BigNumber result (heuristic: not a DOM node etc.)
    // We replace all .toNumber() calls — false negatives better than false positives
    edits.push(node.replace(`Number(${varText})`));
  }

  // $VAR.toBigInt() → $VAR  (already a bigint in v6)
  const toBigInt = rootNode.findAll({
    rule: {
      pattern: "$VAR.toBigInt()",
      kind: "call_expression",
    },
  });
  for (const node of toBigInt) {
    const varText = node.getMatch("VAR")?.text() ?? "";
    edits.push(node.replace(varText));
  }

  // $VAR.isZero() → $VAR === 0n
  const isZero = rootNode.findAll({
    rule: {
      pattern: "$VAR.isZero()",
      kind: "call_expression",
    },
  });
  for (const node of isZero) {
    const varText = node.getMatch("VAR")?.text() ?? "";
    edits.push(node.replace(`${varText} === 0n`));
  }

  // $VAR.isNegative() → $VAR < 0n
  const isNegative = rootNode.findAll({
    rule: {
      pattern: "$VAR.isNegative()",
      kind: "call_expression",
    },
  });
  for (const node of isNegative) {
    const varText = node.getMatch("VAR")?.text() ?? "";
    edits.push(node.replace(`${varText} < 0n`));
  }

  if (edits.length === 0) return null;
  return rootNode.commitEdits(edits);
};

export default transform;
