/**
 * ethers/v5-to-v6 — Transform 2: Remove ethers.providers namespace
 *
 * In ethers v6, providers were promoted to the top-level ethers namespace.
 *
 * v5 → v6
 * new ethers.providers.Web3Provider(x)       → new ethers.BrowserProvider(x)
 * new ethers.providers.JsonRpcProvider(x)    → new ethers.JsonRpcProvider(x)
 * new ethers.providers.WebSocketProvider(x)  → new ethers.WebSocketProvider(x)
 * new ethers.providers.AlchemyProvider(x)    → new ethers.AlchemyProvider(x)
 * new ethers.providers.InfuraProvider(x)     → new ethers.InfuraProvider(x)
 * new ethers.providers.EtherscanProvider(x)  → new ethers.EtherscanProvider(x)
 * new ethers.providers.StaticJsonRpcProvider → new ethers.JsonRpcProvider(x, y, {staticNetwork: true})
 * ethers.providers.TransactionResponse       → ethers.TransactionResponse (type)
 * ethers.providers.TransactionReceipt        → ethers.TransactionReceipt (type)
 * ethers.providers.Block                     → ethers.Block (type)
 * ethers.providers.Log                       → ethers.Log (type)
 * ethers.providers.Filter                    → ethers.Filter (type)
 */

import type { Transform } from "codemod:ast-grep";
import type TSX from "codemod:ast-greg/langs/tsx";

// Direct provider renames (constructor instantiation)
const PROVIDER_MAPPINGS: Record<string, string> = {
  JsonRpcProvider: "JsonRpcProvider",
  WebSocketProvider: "WebSocketProvider",
  AlchemyProvider: "AlchemyProvider",
  InfuraProvider: "InfuraProvider",
  EtherscanProvider: "EtherscanProvider",
  PocketProvider: "PocketProvider",
  AnkrProvider: "AnkrProvider",
  CloudflareProvider: "CloudflareProvider",
  FallbackProvider: "FallbackProvider",
  IpcProvider: "IpcProvider",
};

// Type references (not constructor calls — used as type annotations)
const TYPE_MAPPINGS: Record<string, string> = {
  TransactionResponse: "TransactionResponse",
  TransactionReceipt: "TransactionReceipt",
  TransactionRequest: "TransactionRequest",
  Block: "Block",
  Log: "Log",
  Filter: "Filter",
  FilterByBlockHash: "FilterByBlockHash",
  EventFilter: "EventFilter",
  Network: "Network",
  Networkish: "Networkish",
  Provider: "Provider",
  JsonRpcSigner: "JsonRpcSigner",
};

const transform: Transform<TSX> = (root) => {
  const rootNode = root.root();
  const edits: ReturnType<typeof rootNode.replace>[] = [];

  // Special: new ethers.providers.Web3Provider($$$ARGS)
  //       → new ethers.BrowserProvider($$$ARGS)
  // (renamed, not just namespace change)
  const web3Providers = rootNode.findAll({
    rule: {
      pattern: "new ethers.providers.Web3Provider($$$ARGS)",
      kind: "new_expression",
    },
  });
  for (const node of web3Providers) {
    const argsNode = node.getMatch("ARGS");
    const args = argsNode?.text() ?? "";
    edits.push(node.replace(`new ethers.BrowserProvider(${args})`));
  }

  // Special: new ethers.providers.StaticJsonRpcProvider($$$ARGS)
  //       → new ethers.JsonRpcProvider($$$ARGS) [staticNetwork handled at runtime]
  const staticProviders = rootNode.findAll({
    rule: {
      pattern: "new ethers.providers.StaticJsonRpcProvider($$$ARGS)",
      kind: "new_expression",
    },
  });
  for (const node of staticProviders) {
    const argsNode = node.getMatch("ARGS");
    const args = argsNode?.text() ?? "";
    edits.push(node.replace(`new ethers.JsonRpcProvider(${args})`));
  }

  // Direct provider constructor renames
  for (const [v5Name, v6Name] of Object.entries(PROVIDER_MAPPINGS)) {
    const nodes = rootNode.findAll({
      rule: {
        pattern: `new ethers.providers.${v5Name}($$$ARGS)`,
        kind: "new_expression",
      },
    });
    for (const node of nodes) {
      const argsNode = node.getMatch("ARGS");
      const args = argsNode?.text() ?? "";
      edits.push(node.replace(`new ethers.${v6Name}(${args})`));
    }
  }

  // Type reference mappings: ethers.providers.X → ethers.X
  // These appear in type annotations, not as new expressions
  for (const [v5Name, v6Name] of Object.entries(TYPE_MAPPINGS)) {
    const nodes = rootNode.findAll({
      rule: {
        pattern: `ethers.providers.${v5Name}`,
        kind: "member_expression",
      },
    });
    for (const node of nodes) {
      edits.push(node.replace(`ethers.${v6Name}`));
    }
  }

  if (edits.length === 0) return null;
  return rootNode.commitEdits(edits);
};

export default transform;
