import { ethers } from "ethers";

// Provider instantiation
const provider = new ethers.providers.Web3Provider(window.ethereum);
const jsonRpc = new ethers.providers.JsonRpcProvider("https://mainnet.infura.io/v3/KEY");
const ws = new ethers.providers.WebSocketProvider("wss://mainnet.infura.io/ws/v3/KEY");
const static_ = new ethers.providers.StaticJsonRpcProvider("https://mainnet.infura.io/v3/KEY");
const alchemy = new ethers.providers.AlchemyProvider("homestead", "KEY");
const infura = new ethers.providers.InfuraProvider("homestead", "KEY");

// Type annotations
function processReceipt(receipt: ethers.providers.TransactionReceipt) {
  return receipt.status;
}

function handleTx(tx: ethers.providers.TransactionResponse) {
  return tx.hash;
}

function processBlock(block: ethers.providers.Block) {
  return block.number;
}

function filterLogs(filter: ethers.providers.Filter) {
  return provider.getLogs(filter);
}

async function getNetwork(): Promise<ethers.providers.Network> {
  return provider.getNetwork();
}
