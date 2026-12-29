# Unisane homepage · Option 3

## Review scope

The selected layout pairs a bakery portrait with two product links. The latest typography direction takes precedence over the heavier type in the concept. The on-screen product names and data come from actual captures. The visible contact action copies the address. English · India is a label because the site has one edition.

## Visual evidence

- Source visual truth path — `../deliverables/unisane-homepage/option-3/option3-reference.png`, 876 × 1796 px at 1×.
- Implementation screenshot path — in-session browser captures `homeCapture` and `phoneCapture`. Browser policy blocked the separate JPEG export. No screenshot file was added to the site.
- Full-view comparison — [local comparison](../deliverables/unisane-homepage/option-3/option3-review.html) with the site running at [port 3107](http://127.0.0.1:3107/). The source is on the left and the live page on the right. Both are 876 CSS px wide, displayed at 49% in one browser capture of 865 × 901 px. The implementation iframe is 1840 CSS px tall to include the full footer.
- Focused inspection — the full desktop capture at an 876 × 1796 viewport covered 861 × 1808 CSS px after the scrollbar and full document height. The 390 × 844 phone viewport produced a full-page capture. The screenshots were inspected at 1×, with menus closed, normal zoom and the images loaded. Additional checks covered 320, 768, 1212 and 1440 px.
- Interaction checks — opened Products, By industry, Resources, the phone menu and the footer Products menu. Escape closed the menu and returned focus. Contact us moved focus to the contact section. Followed the Business product link and returned via the logo. The browser reported no console errors or warnings during review.

## Findings and fixes

1. **P2, fixed** — The first phone headline wrapped to four lines at 320 px. The final shared heading fits three lines at 320 and 390 px. The two product links remain visible above the portrait.
2. **P2, fixed** — The first framing pass restored the sidebar and sale prices but still omitted the POS bill and the available stock column. The follow-up review below checks the full screen bounds.
3. **P2, fixed** — The concept’s heavy type competed with the established site style. The final comparison uses the Business H1 at weight 450 and H2 at 480. At 1212 px the two pages measured 68.478 px for H1, 19.392 px for the introduction and 38.178 px for H2. At 390 px they measured 37.44, 17 and 32 px respectively. The phone CTA uses the shared 14 px text and 48 px minimum height.
4. **P2, fixed** — The Business industries wrapped at the narrowest viewport when a scrollbar was present. Tighter separator spacing kept both sets of links on a single line with 305 CSS px available. The content width matched the viewport.

## Desktop and phone pairs

The earlier drafts clipped payment controls or left empty bands inside the laptop. The final layout uses the lower-left phone placement in [QuickBooks](https://digitalasset.intuit.com/render/content/dam/intuit/sbseg/en_us/solopreneur/sui-asset-qbsp.png) and matches each transaction across devices as in [Loyverse](https://loyverse.com/restaurants-pos). After the first review, both white frames changed to graphite.

- **Restaurant POS** — Rendered the existing Saffron Kitchen sample from `restaurant-landing-redesign/full-register/index.html` at both sizes with Photos selected and the menu photos loaded eagerly. Table 6, the nine-item count, the selected dishes and the ₹1,195 subtotal match. The phone shows the app’s scrollable menu and fixed View bill action.
- **Unisane Business** — The actual Trade captures from `trade-phase8/detail1440.png` and `detail390.png` show paid invoice INV/2026/000002. The Indigo notepad, spiral binding and paper sleeve total ₹130 with ₹0 due. Both lossless WebP files match their source pixels. The original desktop capture includes the small accounting status “Checking…”.
- **Framing** — All four screens retain their full 1440 × 900 or 390 × 844 proportions. The phone covers about 164 of the 200 source pixels in the desktop sidebar. The menu, line items and payment totals remain clear of the overlap. CSS supplies both frames.
- **Mobile readability** — At 390 px the phone capture grew from 64 × 139 to 304 × 658 CSS px. Up to 600 px, each product shows the complete phone screen and a 44 px high “View desktop screen” button. The shared viewer opens the same desktop capture fitted to the available width. Checked enlarge, pan to the POS payment controls, fit, Escape, close, focus return and zoom reset. The Billing page’s existing icon also opened and closed its preview.
- **Responsive review** — Measured both products at 320, 360, 390, 430, 600, 601, 760, 761, 1212 and 1440 px with no horizontal overflow or stretching. The paired composition resumes at 601 px. At 1440 px the screens still measure 530 × 331 and 128 × 276 CSS px. The product links remain outside the images.
- **Local verification** — The homepage retained one H1, all 21 destinations, the preview metadata and `noindex, follow`. Each of the seven asset responses matched its versioned file. The four product images total 290,670 bytes.

The previous performance measurements predate the redesign. Production verification remains on the [website checklist](docs/work/plans/product-website.md).

final result: passed
