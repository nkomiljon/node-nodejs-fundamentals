const parseArgs = () => {
  const args = process.argv.slice(2);

  const reslut = args
    .map((arg, index) => {
      if (arg.startsWith("--")) {
        const key = arg.slice(2);
        const value = args[index + 1];
        return {
          [key]: value,
        };
      }
    })
    .filter(Boolean)
    .reduce((acc, cur) => ({ ...acc, ...cur }), {});

  return reslut;
};

const hexToRgb = (hex) => {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `\x1b[38;2;${r};${g};${b}m`;
};

const progress = () => {
  let progress = 0;
  const reset = "\x1b[0m";
  const { duration, interval, length, color } = parseArgs();
  const totalSteps = duration / interval;
  const barColor = color ? hexToRgb(color) : "";


  const timeOut = setInterval(() => {
    progress++;
    const percent = progress / totalSteps;
    const filledLength = Math.round(length * percent);
    const emptyLength = length - filledLength;
    const bar = `${barColor}${"█".repeat(filledLength)}${reset}`;
    const percentText = Math.round(percent * 100);
    const empty = " ".repeat(emptyLength);

    process.stdout.write(`\r[${bar}${empty}] ${percentText}%`);

    if (progress >= totalSteps) {
      clearInterval(timeOut);
      process.stdout.write("\nDone!\n");
    }
  }, interval);
};

progress();
