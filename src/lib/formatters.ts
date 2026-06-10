export function formatCompactNumber(value: number) {
  return new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatCurrency(value: number) {
  if (value >= 10000000) {
    return `INR ${(value / 10000000).toFixed(value % 10000000 === 0 ? 0 : 1)} Cr`;
  }

  if (value >= 100000) {
    return `INR ${(value / 100000).toFixed(value % 100000 === 0 ? 0 : 1)} L`;
  }

  return `INR ${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(value)}`;
}
