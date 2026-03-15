import { createReadStream } from "node:fs";
import { pipeline } from "stream/promises";
import { Transform } from "stream";

let lines = 0;
let words = 0;
let characters = 0;
let lastCharIsWhitespace = true;

const transform = new Transform({
  transform(chunk, _, callback) {
    try {
      const content = chunk.toString();
      characters += content.length;

      for (let i = 0; i < content.length; i++) {
        const char = content[i];

        if (char === "\n") {
          lines++;
        }

        const isWhitespace = /\s/.test(char);
        if (!isWhitespace && lastCharIsWhitespace) {
          words++;
        }

        lastCharIsWhitespace = isWhitespace;
      }
      callback();
    } catch (error) {
      callback(error);
    }
  },
  flush(callback) {
    const finalLines = characters > 0 && !lines ? 1 : lines;

    const output =
      `Lines: ${finalLines}\n` +
      `Words: ${words}\n` +
      `Characters: ${characters}\n`;

    this.push(output);
    callback();
  },
});
export const count = async (cwd, filePath) => {
  console.log(filePath);
  const file = filePath[1];
  console.log(file);

  const readStream = createReadStream(file);

  try {
    await pipeline(readStream, transform, process.stdout);
  } catch (error) {
    console.error(`Operation failed: ${error.message}`);
  }

  return cwd;
};
