import { readdirSync, statSync, writeFileSync, readFileSync } from "fs";
import path from "path";
const ERROR_MESSAGE = "FS operation failed";

const __dirname = import.meta.dirname;
const FILE_NAME = "snapshot.json";
const FILE_PATH = `${__dirname}\\.\\${FILE_NAME}`;

const scanWorkspace = (rootDir) => {
  const data = {
    rootPath: "",
    entries: [],
  };
  data.rootPath = rootDir;
  const dir = readdirSync(rootDir, { withFileTypes: true });

  if (!dir) {
    throw new Error(ERROR_MESSAGE);
  }

  for (let i = 0; i < dir.length - 1; i++) {
    const fullPath = path.join(rootDir, dir[i].name);
    console.log(fullPath);

    if (dir[i].isDirectory()) {
      data.entries.push({
        path: dir[i].name,
        type: "directory",
      });
      scanWorkspace(`${rootDir}\\${dir[i].name}`);
    } else {
      const filePath = `${rootDir}\\${dir[i].name}`;
      const fileSize = statSync(filePath).size;
      const content = readFileSync(filePath, "utf-8");
      const entries = {
        path: dir[i].name,
        type: "file",
        size: fileSize,
        content: content,
      };
      data.entries.push(entries);
    }
  }

  return data;
};

const snapshot = async () => {
  console.log(path.resolve(__dirname));

  const data = scanWorkspace(path.resolve(__dirname));
  writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
};

await snapshot();
