export function money(value: number | null) {
  return value === null
    ? '—'
    : '₹' +
        value.toLocaleString('en-IN', {
          minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
          maximumFractionDigits: 2,
        })
}
