import { readFile } from "node:fs/promises";
import { calcDistanceToNextWaypoint } from "../calcDist";

const input = await readFile(new URL("../input.txt", import.meta.url), "utf8");

function main() {
  let currentWaypoint = "r";
  let totalDistance = 0;
  for (const nextWaypoint of input.trimEnd()) {
    totalDistance += calcDistanceToNextWaypoint(currentWaypoint, nextWaypoint);
    currentWaypoint = nextWaypoint;
  }

  console.log(totalDistance);
}

main();
