import chai, { expect } from "chai";
import chaiAsPromised from "chai-as-promised";
import { ethers } from "hardhat";

chai.use(chaiAsPromised);

describe("EverbitsIDO per-wallet cap", function () {
  it("reverts when contribution exceeds cap", async function () {
    const [deployer, user] = await ethers.getSigners();
    const IDOFactory = await ethers.getContractFactory("EverbitsIDO");
    const latestBlock = await ethers.provider.getBlock("latest");

    const params = {
      name: "Test",
      symbol: "TST",
      totalSupply: ethers.BigNumber.from(0),
      idoSupply: ethers.BigNumber.from(0),
      liquidityPercentage: ethers.BigNumber.from(0),
      softCap: ethers.BigNumber.from(0),
      hardCap: ethers.utils.parseEther("100"),
      startTimestamp: ethers.BigNumber.from(latestBlock.timestamp - 1),
      endTimestamp: ethers.BigNumber.from(latestBlock.timestamp + 3600),
      liquidityLockDuration: ethers.BigNumber.from(0),
      maxContributionPerWallet: ethers.utils.parseEther("5"),
    };

    const ido = await IDOFactory.deploy(
      ethers.constants.AddressZero,
      deployer.address,
      params,
      { gasLimit: 30000000 }
    );
    await ido.deployed();

    await expect(
      ido.connect(user).contribute(ethers.utils.parseEther("3"))
    ).to.not.be.reverted;

    await expect(
      ido.connect(user).contribute(ethers.utils.parseEther("3"))
    ).to.be.revertedWith("Exceeds max per wallet");
  });
});

