const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatINR(value) {
  const sign = value < 0 ? '-' : ''
  return `${sign}${inrFormatter.format(Math.abs(value))}`
}

export function formatQty(value) {
  return Number(value).toLocaleString('en-IN', { maximumFractionDigits: 4 })
}
