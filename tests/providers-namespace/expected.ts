import { ethers } from "ethers";

// Provider instantiation
const provider = new ethers.BrowserProvider(window.ethereum);
const jsonRpc = new ethers.JsonRpcProvider("https://mainnet.infura.io/v3/KEY");
const ws = new ethers.WebSocketProvider("wss://mainnet.infura.io/ws/v3/KEY");
const static_ = new ethers.JsonRpcProvider("https://mainnet.infura.io/v3/KEY");
const alchemy = new ethers.AlchemyProvider("homestead", "KEY");
const infura = new ethers.InfuraProvider("homestead", "KEY");

// Type annotations
function processReceipt(receipt: ethers.TransactionReceipt) {
  return receipt.status;
}

function handleTx(tx: ethers.TransactionResponse) {
  return tx.hash;
}

function processBlock(block: ethers.Block) {
  return block.number;
}

function filterLogs(filter: ethers.Filter) {
  return provider.getLogs(filter);
}

async function getNetwork(): Promise<ethers.Network> {
  return provider.getNetwork();
}
