import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("HelloWorldModule", (m) => {
  const contract = m.contract("HelloWorld");
  return { contract };
});
