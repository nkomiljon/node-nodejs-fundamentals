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

const convertToCSV = (data) => {
  const json = JSON.parse(data);
  console.log(json);
  const headers = Object.keys(json[0]);
  const body = json.map((obj) => Object.values(obj));

  return `${headers.join(",")}\n${body.map((row) => row.join(",")).join("\n")}`;
};

const transform = new Transform({
  writableObjectMode: true,
  transform(chunk, _, callback) {
    try {
      const csv = convertToCSV(chunk.toString());
      callback(null, csv);
    } catch (error) {
      callback(error);
    }
  },
});

export const jsonToCsv = async (cwd, filePath) => {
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
