// Market Lane Stationery workspace captures. Keep the descriptions paired
// with the visible screen when an example uses a different shop or invoice.
export const newSaleScreen = {
  title: 'New sale in Trade',
  caption:
    'Choose items from the catalogue and check the basket before taking payment.',
  src: '/marketing/billing/new-sale.46122090124e.png',
  width: 1440,
  height: 900,
  alt: 'Trade’s New sale screen with a stationery catalogue, three items and a ₹130 cash checkout.',
}

export const paymentScreen = {
  title: 'Customer payment in Trade',
  caption:
    'Open a receipt to see how the customer paid and which invoice the payment covered.',
  src: '/marketing/billing/payments.51cdbf3db0ca.png',
  width: 1440,
  height: 900,
  alt: 'Trade’s Payments tab with a ₹130 cash receipt applied to invoice INV/2026/000002.',
}

export const returnScreen = {
  title: 'Customer return',
  caption:
    'Choose the original invoice before selecting the items the customer brought back.',
  src: '/marketing/billing/new-return.c4d5bc667972.png',
  width: 1440,
  height: 900,
  alt: 'Trade’s New return screen with an invoice search and two invoices to choose from.',
}

export const movementsScreen = {
  title: 'Stock received in Trade',
  caption:
    'Check the quantity that arrived at the main store against the supplier’s bill.',
  src: '/marketing/business/stock-movements.f260bef1501a.png',
  width: 1440,
  height: 900,
  alt: 'Trade stock movements at the main store, including receipts of copier paper, envelopes and erasers.',
}

export const stockHistoryScreen = {
  ...movementsScreen,
  title: 'Stock history in Trade',
  caption:
    'See when each item came in or went out, which location changed and by how much.',
}

export const itemOverviewScreen = {
  title: 'Item overview in Trade',
  caption:
    'Check how many pieces are on hand, reserved and available at each location.',
  src: '/marketing/inventory/item-overview.0e3fb1f97ade.png',
  width: 1440,
  height: 900,
  alt: 'Indigo notepad in Trade with nine pieces available at Main store, none reserved and an option to enable batch tracking.',
}

export const printScreen = {
  title: 'Print or share an invoice',
  caption:
    'After the sale, print a receipt, share the invoice PDF or download a copy.',
  src: '/marketing/billing/print-share.852ca284f00f.png',
  width: 390,
  height: 844,
  alt: 'Trade on a phone with Print, Share PDF and Download PDF available after a ₹10 cash sale.',
}
