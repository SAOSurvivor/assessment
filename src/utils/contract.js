const ethers = require('ethers');
const { EthMainnet } = require('../config/constant');

const provider = new ethers.JsonRpcProvider(EthMainnet);

const getBalance = async (address) => {
  if (!address) {
    throw new Error('Address parameter is required');
  }

  if (!ethers.isAddress(address)) {
    throw new Error('Invalid Ethereum address');
  }

  const [balanceBig, blockNumber] = await Promise.all([
    provider.getBalance(address),
    provider.getBlockNumber(),
  ]);

  return {
    address,
    balanceEth: parseFloat(ethers.formatEther(balanceBig)),
    blockNumber,
    provider: 'Ethereum Mainnet (QuickNode)',
  };
};

module.exports = { getBalance };
