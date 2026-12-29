// Maple Stationery, October 2026. The replacement notebooks are still in stock.
export const sale = 10000
export const cost = 6500
export const rent = 800
export const collected = 6000
export const newStock = 3000
export const paid = 1200

export const profit = sale - cost - rent
export const bank = collected - paid - rent
export const receivables = sale - collected
export const assets = bank + receivables + newStock
