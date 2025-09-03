import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("HelloWorld", function () {
  it("Should return Hello world message!", async function () {
    const instance = await ethers.deployContract("HelloWorld");
    const actual = await instance.helloWorld();
    const expected = "Hello World!";
    
    expect(actual === expected, "Should be equal");
  })
});
