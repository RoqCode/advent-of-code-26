import readInputToArray from "../utils/readInputFile.ts";

async function main() {
  try {
    const ids = await readInputToArray(new URL("./input.txt", import.meta.url));

    const c: Record<string, number> = {};
    ids.forEach((id) => (c[id] ? (c[id] += 1) : (c[id] = 1)));
    const sorted = Object.entries(c).sort(([, a], [, b]) => b - a);

    console.log(
      "Result Part 1:",
      parseInt(sorted[0][0]) * parseInt(sorted[1][0]) * parseInt(sorted[2][0]),
    );

    console.log(
      "Result Part 2:",
      parseInt(sorted[sorted.length - 1][0]) *
        parseInt(sorted[sorted.length - 2][0]) *
        parseInt(sorted[sorted.length - 3][0]),
    );
  } catch (e) {
    console.error("Error parsing input file: ", e);
  }
}

main();
