import { readFile } from "node:fs/promises";
import { calcDistanceToNextWaypoint } from "../calcDist";

const optimalWaypoints = "rvbgyo";
let input = await readFile(new URL("../input.txt", import.meta.url), "utf8");
input = input.trimEnd();

function main() {
  let longestPath = "";
  let totalDistance = 0;

  for (const waypoint of optimalWaypoints) {
    const pattern = new RegExp(`${waypoint}`, "g");
    longestPath += input.match(pattern)?.join("") || "";
  }

  let currentWaypoint = "r";
  for (const nextWaypoint of longestPath) {
    totalDistance += calcDistanceToNextWaypoint(currentWaypoint, nextWaypoint);
    currentWaypoint = nextWaypoint;
  }

  console.log(totalDistance);
}

main();
