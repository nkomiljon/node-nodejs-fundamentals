import { Buffer } from "node:buffer";
const { scryptSync, createDecipheriv } = await import("node:crypto");
import { createReadStream, existsSync } from "fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync } from "fs";

const ERROR_MESSAGE = "FS operation failed";
const HASH_ALGORITHM = "SHA256";
const PATH = join(fileURLToPath(import.meta.url), "..", "./", "checksums.json");
const verify = async () => {
  const isFileExists = existsSync(PATH);
  if (!isFileExists) {
    throw new Error(ERROR_MESSAGE);
  }

  const checksums = JSON.parse(readFileSync(PATH, "utf8"));
  console.log(Object.entries(checksums));

 /// const hash = createHash(HASH_ALGORITHM);

  const key = scryptSync("password", "salt", 24);
  const iv = Buffer.alloc(16, 0); // Initialization vector.

  const decipher = createDecipheriv(HASH_ALGORITHM, key, iv);

  // Encrypted using same algorithm, key and iv.
  const encrypted =
    "e5f79c5915c02171eec6b212d5520d44480993d7d622a7c4c2da32f6efda0ffa";
  let decrypted = decipher.update(encrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");
  console.log(decrypted);
};

await verify();
