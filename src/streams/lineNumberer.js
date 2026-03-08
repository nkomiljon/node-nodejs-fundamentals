import { Transform } from "stream";

const lineNumberer = () => {
  const transform = new Transform({
    transform(chunk, _, callback) {
      const res = chunk.toString();
      console.log(res);

      const str = chunk.toString();
      const lines = str.replace(/\n/g, " ");
      console.log("lines: ", lines);

      callback();
    },
  });

  process.stdin.pipe(transform).pipe(process.stdout);
};

lineNumberer();
