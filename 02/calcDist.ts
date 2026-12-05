const waypoints = "roygbv";

export function calcDistanceToNextWaypoint(
  currentWaypoint: string,
  nextWaypoint: string,
) {
  const curr = waypoints.indexOf(currentWaypoint);
  const next = waypoints.indexOf(nextWaypoint);

  const dist = next - curr < 0 ? next - curr + 6 : next - curr;
  return dist || waypoints.length;
}
