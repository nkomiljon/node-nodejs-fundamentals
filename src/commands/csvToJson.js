import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "stream/promises";
import { Transform } from "node:stream";

const parseArgs = (args) => {
  return args
    .map((arg, index) => {
      if (arg.startsWith("--")) {
        const key = arg.slice(2);
        const value = args[index + 1];
        return { [key]: value };
      }
    })
    .filter(Boolean)
    .reduce((acc, curr) => ({ ...acc, ...curr }), {});
};

const convertToJSON = (data) => {
  const lines = data.split("\n").map((line) => line.split("\r").join(""));
  const headers = lines[0].split(",");
  const json = lines.slice(1).map((line) => {
    const values = line.split(",");
    const obj = {};
    headers.forEach((header, index) => {
      obj[header] = values[index];
    });
    return obj;
  });

  return JSON.stringify(json, null, 2);
};

const transform = new Transform({
  writableObjectMode: true,
  transform(chunk, _, callback) {
    try {
      const json = convertToJSON(chunk.toString());
      callback(null, json);
    } catch (error) {
      callback(error);
    }
  },
});

export const csvToJson = async (cwd, filePath) => {
  const { input, output } = parseArgs(filePath);

  try {
    const readStream = createReadStream(input);
    const writeStream = createWriteStream(output);
    await pipeline(readStream, transform, writeStream);
  } catch (error) {
    console.error(`Operation failed: ${error.message}`);
  }

  return cwd;
};
