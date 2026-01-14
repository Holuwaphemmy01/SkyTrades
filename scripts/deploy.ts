import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // Common Sepolia Addresses (You may want to verify these)
  // Uniswap V2 is not officially on Sepolia, these are often community forks or mocks
  // If you need specific addresses, please update them here.
  const UNISWAP_V2_ROUTER = "0xC532a74256D3Db42D0Bf7a0400fEfDbad7694008".toLowerCase(); 
  const UNISWAP_V2_FACTORY = "0x7E0987E5b3a30e3f2828572Bb659A548460a3003".toLowerCase(); 
  const TREASURY = deployer.address; // Use deployer as treasury for now

  console.log("Using Router:", UNISWAP_V2_ROUTER);
  console.log("Using Factory:", UNISWAP_V2_FACTORY);
  console.log("Using Treasury:", TREASURY);

  const LaunchpadFactory = await ethers.getContractFactory("LaunchpadFactory");
  const factory = await LaunchpadFactory.deploy(
    UNISWAP_V2_ROUTER,
    UNISWAP_V2_FACTORY,
    TREASURY
  );

  await factory.deployed();

  console.log("LaunchpadFactory deployed to:", factory.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
