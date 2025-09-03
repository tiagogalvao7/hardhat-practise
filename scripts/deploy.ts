import { network } from "hardhat";

const { ethers } = await network.connect({
  network: "hardhatOp",
  chainType: "op",
});

// for local network deploy
// const [sender] = await ethers.getSigners();

// declare contract
const HelloWorld = await ethers.getContractFactory("HelloWorld");
const helloWorld = await HelloWorld.deploy();

await helloWorld.waitForDeployment();
console.log(`Contract deployed at ${helloWorld.target}`);
