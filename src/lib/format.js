// Short rupee amounts for charts and cards: 950 -> ₹950, 1500 -> ₹1.5K, 250000 -> ₹2.5L.
// The limits sit where rounding would reach the next unit, so 99999 is ₹1.0L, not ₹100.0K.
export const formatINRShort = (n) => {
  if (n >= 99950) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 999.5) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${Math.round(n)}`;
};
