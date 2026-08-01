export function naira(n: number): string {
  return "₦" + n.toLocaleString("en-NG");
}

// Compact: ₦42M, ₦9.8M, ₦820K
export function nairaCompact(n: number): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return "₦" + (m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)) + "M";
  }
  if (n >= 1_000) return "₦" + Math.round(n / 1000) + "K";
  return "₦" + n;
}
