import { readFileSync } from "fs";
import { cpus } from "os";
import { join } from "path";
import { fileURLToPath } from "url";
import { Worker } from "worker_threads";

const cpuCount = cpus().length;

function splitIntoChunks(arr, n) {
  const chunkSize = Math.ceil(arr.length / n);
  const chunks = [];

  for (let i = 0; i < n; i++) {
    chunks.push(arr.slice(i * chunkSize, (i + 1) * chunkSize));
  }

  return chunks.filter((c) => c.length > 0);
}

function runWorker(chunk) {
  const WORKER_PATH = join(
    fileURLToPath(new URL(".", import.meta.url)),
    "worker.js",
  );
  return new Promise((resolve, reject) => {
    const worker = new Worker(WORKER_PATH);

    worker.postMessage(chunk);

    worker.on("message", (sortedChunk) => {
      resolve(sortedChunk);
      worker.terminate();
    });

    worker.on("error", reject);
  });
}

function kWayMerge(sortedChunks) {
  const indices = new Array(sortedChunks.length).fill(0);
  const result = [];

  while (true) {
    let min = Infinity;
    let minChunk = -1;

    for (let i = 0; i < sortedChunks.length; i++) {
      if (indices[i] < sortedChunks[i].length) {
        const val = sortedChunks[i][indices[i]];
        if (val < min) {
          min = val;
          minChunk = i;
        }
      }
    }

    if (minChunk === -1) break;

    result.push(min);
    indices[minChunk]++;
  }

  return result;
}

const main = async () => {
  const FILE_PATH = import.meta.dirname + "/data.json";
  const data = JSON.parse(readFileSync(FILE_PATH, "utf8"));

  const chunks = splitIntoChunks(data, cpuCount);

  const workerPromises = chunks.map((chunk) => runWorker(chunk));

  const sortedChunks = await Promise.all(workerPromises);

  const finalSorted = kWayMerge(sortedChunks);

  console.log(finalSorted);
};

await main();
