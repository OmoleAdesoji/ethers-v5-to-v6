/**
 * ethers/v5-to-v6 — Transform 3: Migrate ethers.constants
 *
 * In ethers v6, constants were moved to named top-level exports.
 * Some numeric constants became native BigInt literals.
 *
 * v5 → v6
 * ethers.constants.AddressZero   → ethers.ZeroAddress
 * ethers.constants.HashZero      → ethers.ZeroHash
 * ethers.constants.MaxUint256    → ethers.MaxUint256
 * ethers.constants.MaxInt256     → ethers.MaxInt256
 * ethers.constants.MinInt256     → ethers.MinInt256
 * ethers.constants.NegativeOne   → -1n
 * ethers.constants.Zero          → 0n
 * ethers.constants.One           → 1n
 * ethers.constants.Two           → 2n
 * ethers.constants.WeiPerEther   → ethers.WeiPerEther
 * ethers.constants.EtherSymbol   → ethers.EtherSymbol
 */

import type { Transform } from "codemod:ast-grep";
import type TSX from "codemod:ast-grep/langs/tsx";

// Mapped to a new ethers.X export
const ETHERS_EXPORT_MAPPINGS: Record<string, string> = {
  AddressZero: "ZeroAddress",
  HashZero: "ZeroHash",
  MaxUint256: "MaxUint256",
  MaxInt256: "MaxInt256",
  MinInt256: "MinInt256",
  WeiPerEther: "WeiPerEther",
  EtherSymbol: "EtherSymbol",
};

// Mapped to native BigInt literals
const BIGINT_LITERAL_MAPPINGS: Record<string, string> = {
  NegativeOne: "-1n",
  Zero: "0n",
  One: "1n",
  Two: "2n",
};

const transform: Transform<TSX> = (root) => {
  const rootNode = root.root();
  const edits: ReturnType<typeof rootNode.replace>[] = [];

  for (const [v5Name, v6Name] of Object.entries(ETHERS_EXPORT_MAPPINGS)) {
    const nodes = rootNode.findAll({
      rule: {
        pattern: `ethers.constants.${v5Name}`,
        kind: "member_expression",
      },
    });
    for (const node of nodes) {
      edits.push(node.replace(`ethers.${v6Name}`));
    }
  }

  for (const [v5Name, literal] of Object.entries(BIGINT_LITERAL_MAPPINGS)) {
    const nodes = rootNode.findAll({
      rule: {
        pattern: `ethers.constants.${v5Name}`,
        kind: "member_expression",
      },
    });
    for (const node of nodes) {
      edits.push(node.replace(literal));
    }
  }

  if (edits.length === 0) return null;
  return rootNode.commitEdits(edits);
};

export default transform;
