import { Keypair } from "@solana/web3.js";

async function main() {
  const keypair = Keypair.generate();

  // seeing if public key is dervied from private key 
  console.log(keypair.publicKey.toBytes())
  console.log(keypair.secretKey)
}

main();
