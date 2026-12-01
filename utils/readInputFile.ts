import { readFile } from "node:fs/promises";

export default async function readInputToArray(
  path: string | URL,
): Promise<string[]> {
  const text = await readFile(path, "utf8");
  return text.trimEnd().split(/\r?\n/);
}
