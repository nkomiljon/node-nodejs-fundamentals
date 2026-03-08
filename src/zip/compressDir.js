import { createReadStream, createWriteStream } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { createGzip } from "zlib";

const BASE_DIR = join(
  fileURLToPath(new URL(".", import.meta.url)),
  "..",
  "workspace/toCompress",
);
const INPUT_FILE_PATH = join(BASE_DIR);
const ERROR_MESSAGE = "FS operation failed";
const compressDir = async () => {
  // Write your code here
  // Read all files from workspace/toCompress/
  // Compress entire directory structure into archive.br
  // Save to workspace/compressed/
  // Use Streams API

  const readStream = createReadStream(INPUT_FILE_PATH);

  const writeStream = createWriteStream("workspace/compressed/archive.br");
  const zlibStream = createGzip();

  readStream.pipe(zlibStream).pipe(writeStream);

  writeStream.on("finish", () => console.log("Compression completed."));

  readStream.on("error", (error) =>
    console.error(`${ERROR_MESSAGE}: ${error}`),
  );
};

await compressDir();
