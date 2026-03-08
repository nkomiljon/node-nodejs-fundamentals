import { spawn } from "child_process";

const execCommand = () => {
  const { stdout, stdin } = process;

  const command = process.argv[2];

  const child = spawn(command, {
    shell: true,
    env: process.env,
  });

  child.stdout.pipe(stdout);
  stdin.pipe(child.stdin);
  child.on("close", (code) => {
    if (code === 0) {
      console.log("Child process completed successfully.");
    } else {
      console.error(`Child process exited with code ${code}.`);
    }
  });
  child.on("error", (error) => console.error(error));
};

execCommand();
