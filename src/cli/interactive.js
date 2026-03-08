import readline from "readline";
import os from "os";

const printUptime = () => {
  const uptime = process.uptime();
  console.log(`Uptime: ${uptime.toFixed(2)}s`);
};
const printCurrentDirectory = (cwd) => {
  console.log(`You are currently in: ${cwd}`);
};

const printCurrentDate = () => {
  const currentDate = new Date();
  console.log(`The current date is: ${currentDate.toISOString()}`);
};

const exit = () => {
  console.log("Goodbye!");
  process.exit(0);
};

const handleCommand = async (input) => {
  const [command] = input.split(" ");

  switch (command) {
    case "uptime":
      printUptime();
      break;
    case "cwd":
      printCurrentDirectory(os.homedir());
      break;
    case "date":
      printCurrentDate();
      break;
    case "exit":
      exit();
    default:
      console.log("Unknown command");
  }
};

const interactive = () => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "> ",
  });

  const updatePrompt = () => {
    rl.prompt();
  };

  rl.on("line", async (line) => {
    const input = line.trim();

    try {
      handleCommand(input);
    } catch (error) {
      console.error(error);
    }

    updatePrompt();
  });

  rl.on("SIGINT", () => {
    exit();
  });

  updatePrompt();
};

interactive();
