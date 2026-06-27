const formatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

export function formatPrice(amount: number): string {
  return formatter.format(amount)
}

export function formatDiscount(original: number, sale: number): string {
  const pct = Math.round(((original - sale) / original) * 100)
  return `${pct}% off`
}
