import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
require("dotenv").config();

const { CELO_RPC_URL, PRIVATE_KEY } = process.env;

const config: HardhatUserConfig = {
  solidity: "0.8.30",

  networks: {
    celoSepolia: {
      url: `${CELO_RPC_URL}`,
      accounts: [`0x${PRIVATE_KEY}`],
      chainId: 11142220,
    }
  }
};

export default config;
