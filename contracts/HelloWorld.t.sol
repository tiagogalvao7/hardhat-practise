// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

import {HelloWorld} from "./HelloWorld.sol";
import {Test} from "forge-std/Test.sol";

// Solidity tests are compatible with foundry, so they
// use the same syntax and offer the same functionality.

contract HelloWorldTest is Test {
  // state variable of the contract HelloWorld
  HelloWorld helloWorld;

  function setUp() public {
    helloWorld = new HelloWorld();
  }

  // solidity tests are always with view functions
  function test_helloWorld() public view {
    bytes32 expected = keccak256(bytes("Hello World!"));
    bytes32 actual = keccak256(bytes(helloWorld.helloWorld()));
    require(actual == expected, "The message should be Hello World");
  }
}
