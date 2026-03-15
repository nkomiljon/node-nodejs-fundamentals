import { up, cd, ls } from "./navigation.js";
import { csvToJson } from "./commands/csvToJson.js";
import { jsonToCsv } from "./commands/jsonToCsv.js";
import { count } from "./commands/count.js";

export const handleCommand = async (input, currentDir) => {
  const [command, ...args] = input.split(" ");
  switch (command) {
    case "up":
      return await up(currentDir);
    case "cd":
      return await cd(currentDir, args[0]);
    case "ls":
      return await ls(currentDir, args[0]);

    // commands
    case "csv-to-json":
      return await csvToJson(currentDir, args);
    case "json-to-csv":
      return await jsonToCsv(currentDir, args);
    case "count":
      return await count(currentDir, args);
    default:
      console.log("Invalid input");
  }

  return currentDir;
};
