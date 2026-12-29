// Public Trade terms in INR paise, mirrored from config/trade-offers.ts.
// Keep this site independent of the app and its payment provider.
export const standard = {
  name: 'Standard',
  monthly: 59900,
  yearly: 599000,
  people: 3,
  locations: 2,
}

export const plus = {
  name: 'Plus',
  monthly: 99900,
  yearly: 999000,
  people: 8,
  locations: 5,
}

export const teamMember = {
  label: 'Extra team member',
  monthly: 14900,
  yearly: 149000,
}
export const stockLocation = {
  label: 'Extra stock location',
  monthly: 19900,
  yearly: 199000,
}

export type Period = 'monthly' | 'yearly'

export function fullPeriodTotal(base: number) {
  const gst = Math.round((base * 18) / 100)
  return { base, gst, total: base + gst }
}

export function comparePlans(
  period: Period,
  person: boolean,
  location: boolean,
) {
  const price =
    standard[period] +
    (person ? teamMember[period] : 0) +
    (location ? stockLocation[period] : 0)
  const standardQuote = fullPeriodTotal(price)
  const plusQuote = fullPeriodTotal(plus[period])
  return {
    people: standard.people + Number(person),
    locations: standard.locations + Number(location),
    standardQuote,
    plusQuote,
    difference: plusQuote.base - standardQuote.base,
    differenceWithGst: plusQuote.total - standardQuote.total,
  }
}
