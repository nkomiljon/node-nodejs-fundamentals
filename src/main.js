import readline from "readline";
import { handleCommand } from "./repl.js";
const WELCOME_MESSAGE = "Welcome to Data Processing CLI!";
const GOODBYE_MESSAGE = "Thank you for using Data Processing CLI!";

const printCurrentDirectory = (currentDir) => {
  console.log(`You are currently in ${currentDir}`);
};

const main = () => {
  let currentDir = process.cwd();

  console.log(WELCOME_MESSAGE);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "> ",
  });

  const updatePrompt = () => {
    printCurrentDirectory(currentDir);
    rl.prompt();
  };

  rl.on("line", async (line) => {
    const input = line.trim();

    if (line === ".exit") {
      console.log(GOODBYE_MESSAGE);
      rl.close();
    }

    try {
      currentDir = await handleCommand(input, currentDir);
      updatePrompt();
    } catch (error) {
      console.error(error);
    }
  });
  updatePrompt();
};

main();
