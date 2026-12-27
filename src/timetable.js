export const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

// Two classes overlap when each one starts before the other ends.
// A class that starts exactly when another ends is fine.
export function findOverlaps(target, classes) {
  return classes.filter(
    (other) =>
      other.id !== target.id &&
      other.day === target.day &&
      other.start < target.end &&
      target.start < other.end,
  )
}
