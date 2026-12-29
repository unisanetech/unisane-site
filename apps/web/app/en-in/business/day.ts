// Sunrise Supplies sample from Trade. Amounts are in rupees.
export const business = 'Sunrise Supplies'
export const buyer = 'Sharma Hardware'
export const invoice = 'INV-0018'
export const issued = 18
export const total = 1800
export const receipt = 900
export const supplier = 'Central Fittings'
export const boxes = 10
export const perBox = 12
export const purchase = 9600

export const hinge = {
  name: 'Steel hinges',
  code: 'SH-100',
  photo: 'hinge',
  stock: boxes * perBox - issued,
  unit: 'pcs',
  rate: total / issued,
} as const

export const handle = {
  name: 'Brass door handles',
  code: 'BH-08',
  photo: 'handle',
  stock: 8,
  minimum: 20,
  unit: 'pcs',
  rate: 350,
} as const

export const catalogue = [
  hinge,
  handle,
  {
    name: 'Wood screws',
    code: 'WS-12',
    photo: 'screws',
    stock: 3,
    minimum: 10,
    unit: 'boxes',
  },
] as const
