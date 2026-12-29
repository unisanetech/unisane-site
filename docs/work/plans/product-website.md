---
id: PLAN-20261226-product-website
owner: site-maintainers
scope: workspace
role: plan
lifecycle: active
authority: supporting
provenance: proposed
view: target
status: draft
---

# Unisane product website

## Homepage and navigation · T-d77a5fea

- [x] Review the agency routes, POS marketing pages and Zoho product discovery on desktop and mobile.
- [x] Map the 13 POS pages and nine restaurant resources. Keep the current public host until migration.
- [x] Replace the agency homepage, header, footer, titles and social previews.
- [x] Show Restaurant POS and Business in the first section. Give owners direct paths by business type.
- [x] Link real resources, pricing and contact options. Keep offers and account entry with each product.
- [x] Check keyboard and phone navigation, visible contact address, examples and links. Tested the menu at 320 and 390 pixels and the desktop menu at 1280 pixels.
- [x] Run the production build, type, lint, source, asset and local readiness checks. The local CI sequence passed for ten pages.
- [x] Run `pnpm check:cold-checkout` against a disposable copy of the staged site tree. The fresh install kept the lockfile unchanged and passed all seven CI commands.
- [ ] Record the clean-checkout result in Skopos once the source is committed. Its registered check requires a clean working tree in this repository.

## Shared footer

- [x] Use one `unisane-footer` across the homepage, nine Business pages and 22 POS and restaurant resource pages. Keep the logo, company details, language and Back to top in consistent positions. Preserve each product’s contact options.
- [x] Replace the company dropdowns with visible links for both products. Keep the Business demo, features, audiences, pricing, restaurant tools and photo credits reachable.
- [x] Keep Business links focused on Business. Common questions opens the current page’s FAQ. Link directly to Restaurant POS and keep restaurant resources on the company and POS pages.
- [x] Use one set of POS destinations for the menu and footer. Preserve all 22 links, the current page and configured operator access. Link back to the company homepage and Business.
- [x] Check the rendered links in all 32 local review pages for duplicate or missing destinations. Run the ten POS navigation tests.
- [x] Pass the ten-page production build and local readiness checks, including the new duplicate link check. Inspect the homepage footer at 390 and 1280 px and confirm Back to top restores focus to the main content. Confirm section targets, a single H1, canonicals and noindex in the company build and the local POS review copy.
- [ ] Verify the combined preview at phone, tablet and desktop widths, including product switches and Back to top.
- [ ] Verify the fresh POS export with the shared footer on the combined host before release.

## Shared header and product selector

- [x] Replace the separate POS menus with the same `unisane-header` used by the company and Business pages. The company site serves `/navigation/header.js` and `/navigation/header.css`. Each publication renders its own page links once and retains its own contact or account actions.
- [x] Align the logo, selector, menu labels and actions on one row. Use 44 px controls, a 1,200 px maximum width and the same mobile menu through 900 px. Remove the empty gap left by the phone toggle on desktop.
- [x] Check all 32 rendered headers for unique, local links. Verify a single H1, canonical and noindex on the ten newly built pages and 22 existing POS preview pages.
- [x] Pass the ten POS navigation tests. Check all 32 local pages at 320, 390 and 1440 px for control alignment, header height, borders, shadows and horizontal overflow. Open the selector on every page at 390 and 1440 px. Check home, Business, POS and restaurant pricing at 900, 901 and 1024 px.
- [x] Switch from POS to Business and back on a small phone. Check nested Escape and focus return, open Billing from Features, and confirm Contact us reaches the contact section while the header stays borderless on Billing and POS.
- [ ] Publish the header and footer scripts and stylesheets on the company host before the next POS cutover. Confirm all four assets resolve with the correct content types on the combined domain, then test switching products in both directions.

- [x] Use one sticky header across the company homepage and nine Business pages. Place the product selector next to the kite logo, keep Contact us on the right and leave the header free of borders and shadows at every scroll position.
- [x] Show Restaurant POS and Unisane Business with the homepage illustrations and a short description. Use the restaurant landing page for the POS switch. Keep the general POS overview, demo, features, pricing, resources and photo credits linked in the homepage footer.
- [x] Use Who it’s for throughout. Highlight the active section and mark the current page in desktop and mobile navigation. Give phones a single icon-only menu, expandable groups and a direct product switch.
- [x] Render both navigation layouts for all ten paths and check current links, contact controls, the restaurant destination and homepage coverage of every Business page. Run focused ESLint, source safety, asset inventory and symbol checks.
- [x] Build the production site and refresh the local readiness baseline. Compare all ten HTML pages with the previous production build. Titles, H1s, descriptions, canonical URLs, social metadata and `noindex, follow` match. Every previous link destination remains available on its page. Sitemap generation is unchanged.
- [x] Test desktop and mobile navigation on all ten pages at 320, 390 and 1440 px, plus home and Billing at 761 px. Check menu bounds, current links, nested Escape, focus return, contact and horizontal overflow. Fix the phone menu retaining its old scroll position and expanded section after navigating. Retest the Billing and Contact us flows.
- [x] Align the POS header and footer with the approved kite wordmark. Remove the duplicate See pricing action and the scroll divider. The local POS preview combines the newly rendered header with a copy of the prior export.
- [x] Verify the combined local preview at 390 and 1440 px on all ten company and Business pages and the 22 POS and resource pages. All 64 checks showed a sticky header at the top with no bottom border, no shadow and no horizontal overflow before and after scrolling. The POS checks cover the local visual preview.
- [ ] Rebuild and verify the POS export from committed inputs before release. The preview copy does not certify the new POS source.
- [ ] Coordinate the separately deployed POS header and return links with the company launch. Keep the live site unchanged until then.

## Kite branding and mobile navigation

- [x] Use the approved four-colour kite and lowercase wordmark in the shared header and footer on all ten pages. Size the SVG at 150 px on desktop, 128 px on mobile and 116 px at 375 px and below.
- [x] Show only the hamburger on mobile. Keep the native disclosure, the accessible name “Menu” and a 44 × 44 px tap target.
- [x] Keep both sticky headers free of dividers and shadows, including after scrolling. Remove the scroll listeners that used to toggle the divider.
- [x] Add SVG, PNG and ICO favicons, an Apple touch icon, a Safari pinned tab and the standard and maskable manifest icons. Use the new share image on the company homepage and retain all nine Business page images.
- [x] Verify both logos, the mobile control, icon links, canonical paths, social metadata and `noindex, follow` in all ten local HTML responses. Match the nine versioned assets and the favicon to the approved files. Check the manifest and refresh the asset inventory and symbol references.
- [x] Check the local production build on all ten routes at 320 × 568, 390 × 844 and 1440 × 900. Both home links displayed the approved SVG at the intended size. The header stayed fixed. The later borderless header replaces the original scroll divider. No horizontal overflow or browser warnings or errors appeared.
- [x] Check the mobile hamburger and desktop Products or Features menu on every page. Verify the 44 × 44 px mobile control, dropdown bounds, Escape and focus return. Check both header layouts around the 375, 520, 760 and 900 px breakpoints. Test navigation from a scrolled page, outside dismissal, Contact us, Business demo and the logo links.
- [x] Verify production icon links on every page, including the generated ICO URL. Match the served ICO and all nine versioned brand files to the approved artwork. Check the manifest's 192 px, 512 px and maskable icons.
- [ ] Confirm the tab, pinned tab and installed home screen icons on physical devices.

## Marketing artwork

- [x] Give each page its own hero and supporting illustrations. Check the rest of the site and Restaurant POS before placing artwork. Use a new scene for each placement, including on the same page. A crop, reflection or colour change still counts as reuse.
- [x] Give Billing a merchant checking a payment and gift bags with ribbon that match the sample bill. Give Home a bakery owner at the counter and Purchases a manager checking a delivery. Separate the Business and Purchases social images.
- [x] Use a distinct item photo for each page. Keep an item recognisable when it moves from the catalogue into a basket, invoice or stock record in the same example. Keep shared logos, navigation icons and controls consistent.
- [x] Use a different Trade capture for each enlarged view. Check that captions and alternative text match the visible screen. Open the 21 replacement previews and check Escape and focus return.
- [x] Compare the ten built pages. Each has its own social preview. Each main content image element and item photo key belongs to a single page. Different photos can share an optimised sprite sheet. All public raster files have distinct decoded pixels. Titles, descriptions, headings, canonical links, alternates, FAQ questions and main links match the previous build.
- [x] Check all ten routes for overflow. Review Home, Billing and Purchases at 15 widths from 320 to 1440 pixels. Verify the production build, local CI, generated references and asset inventory.

## Shared marketing controls

- [x] Use one billing period choice on Pricing. Retire the last duplicate dropdown and its unused shared select code after simplifying the marketing examples.
- [x] Exercise the filters, customer and item choices, supplier bills, delivery outcomes, ledger reports, date ranges, billing periods and invoice choices in the browser.
- [x] Give Accounting tabs one straight active underline. Use the same pressed buttons for invoice amounts, inventory locations and stock filters. Keep the controls stable during selection.
- [x] Use clean page URLs and buttons for movement within a page. Check the skip control, menus, contact section and links between product examples. Reject hash links and missing section targets during site verification.
- [x] Make Explore demo the primary action on the Business homepage, four software pages and three business type pages. Keep See pricing secondary. Check that each button moves focus to its own example and leaves the URL unchanged.
- [ ] Revisit Get started when new workspaces can be created and a signup destination is confirmed.

## Trade pages under Unisane Business

- [x] Trace the original keyword map and the nine published route definitions in Trade. The research documents search intent, with no verified volume ranking.
- [x] Preserve the overview, four software pages, three business types and pricing. Use each page’s original topic, example, useful details and questions.
- [x] Connect homepage, Business menus, related pages and footer. Keep the sample GST invoice available.
- [x] Start each page with its main content directly under the header. Omit breadcrumbs on desktop and mobile.
- [x] Test canonicals, headings, internal links and the sitemap. The default local build is noindex.
- [x] Check the shop and godown selector, stock history and invoice item totals in the browser.

| Buyer need                           | Canonical path               |
| ------------------------------------ | ---------------------------- |
| Small business billing and inventory | /en-in/business              |
| GST and non-GST invoices             | /en-in/business/billing      |
| Stock across a shop and godown       | /en-in/business/inventory    |
| Supplier orders, receipts and bills  | /en-in/business/purchases    |
| Books, bank matching and profit      | /en-in/business/accounting   |
| Retail shop billing                  | /en-in/business/retail       |
| Wholesale billing and pack prices    | /en-in/business/wholesalers  |
| Distributor billing and dispatch     | /en-in/business/distributors |
| Plan comparison                      | /en-in/business/pricing      |

Source snapshot `unisane-platforms` at `3097b1080d8852ea5e7cda61592fa789da8f3a35`, Trade’s `trade-homepage-design-brief.md`, `trade-public-site-and-pricing.md`, `config/public-market.ts`, public page content, sample records, invoice PDF and marketing images. The POS mark, illustrations and local Geist font follow the same snapshot. The site bundles the font licence and a subset of the variable font for the English (India) pages. Recheck glyph coverage before adding languages. The site has no build or runtime dependency on the source checkout.

## Inventory software redesign

- [x] Compare Restaurant POS, the Business homepage, the original inventory topics and current Trade Items and Stock screens.
- [x] Show three photographed items, shop and godown quantities and a low stock warning in the hero. Keep the full Items screen available to enlarge. Remove the sidebar, editor, search, reset and floating stock button.
- [x] Link Explore demo to three independent examples. Check 36 pens at the shop and 48 available after reserving 24 of 72 in the godown. Low stock shows 12 notebooks against a minimum of 16. Zero on hand shows copier paper. Check the tape transfer with no rolls received, some received and all eight received.
- [x] Show how deliveries and billed sales affect the shop balance. Keep Excel and CSV imports, stock counts and approval, cartons, individual pieces, batches and expiry dates in the initial HTML.
- [x] Replace three older Help Centre images. Open Items, Item overview, Utilities and Stock movements at phone size. Check image zoom, Escape and focus return. Recheck both Distributor previews.
- [x] Compare the page title, H1, description, canonical, alternate, social previews, six questions and answers, eleven existing section targets and eight main links with the previous production build.
- [x] Check 32 widths from 320 to 1440 pixels for clipped content, aligned cards and button wrapping. Test keyboard access to the demo and follow the pricing link on mobile. Run the production build, local CI, asset inventory and generated reference checks.

Lake Road Stationers has 12 A5 notebooks in the shop and 64 in the godown. The shop started with 24, received 8 and sold 20. The separate transfer example starts with five of eight rolls of packing tape received. The examples use six item photos and change only the figures on this page. Enlarged views use Trade workspace captures with their own sample data.

- [x] Show a populated partial receipt on Distributors with Trade’s current transfer screen and sample records. Keep the separate packing tape transfer on Inventory.

### Inventory links after the visual review

- [x] Remove the “Explore more” row after the FAQs. Use the Business homepage link style under each stock result. Link stock by location to Retail’s shelf stock, low stock alerts to the goods receipt on Purchases and stock transfers to the Godown transfers row on Distributors. Keep Billing beside the stock history example and Pricing in the hero.
- [x] Compare the server-rendered preview before and after the change. The title, headings, description, canonical URL, India alternate, social tags, six FAQ answers, eleven section targets and all six distinct link destinations match. The eight main links still work as ordinary page URLs without fragments.
- [x] Follow the four contextual links and verify focus on the three linked examples. Test the stock controls, keyboard access and transfer preview at 320 px. Check the 44 px links under each result at nine widths from 320 to 1358 px. Focused lint, source safety, asset inventory and generated reference checks passed.

## Billing software redesign

- [x] Compare the original billing topics, Trade’s New sale screen, payment rules and sample GST invoice with the simplified Business and Inventory pages.
- [x] Show the two sale items with photos, their quantities and prices, UPI received and balance due. Show a shopkeeper checking the payment and the gift order. Offer the full Trade screen on demand. Remove the working catalogue, checkout, reset and floating button from Billing.
- [x] Direct Explore demo and the Pricing FAQ to the three independent billing examples. Verify focus and clean URLs. Update both demo descriptions to explain what visitors can change.
- [x] Check the GST-inclusive notebook amount, ₹0, ₹500 and ₹900 payment choices, the fully paid state and one to four rolls returned. Keep the original ₹754 tax invoice separate from the non-GST sale.
- [x] Use a dedicated Trade phone capture for the Billing print menu. Check all five enlarged views, zoom, Escape and focus return. Check the hero, examples and controls at 32 widths from 320 to 1440 pixels.
- [x] Compare the rendered title, H1, description, canonical, alternates, social previews, nine questions and all nine main links. Keep the twelve page and section IDs. Retire only the two rate field IDs. Verify the sitemap entry and original PDF checksum.
- [x] Run the production build, local CI, asset inventory and generated reference checks. The initial page has 14 buttons outside dialogs, down from 48.
- [x] Retest the Business payment, Inventory table and partial receipt on mobile.

Orchid Paper Co. sells 20 kraft gift bags at ₹30 each and four rolls of ribbon at ₹75 each to Meera’s Gift Shop. The ₹900 bill shows ₹500 received by UPI and ₹400 due. The examples change only local values. The ₹85 notebook comes from the separate Petal Home & Stationery GST invoice. Its original PDF and preview remain fixed when a visitor adjusts the quantity.

Use Trade’s New sale, Payments and New return desktop captures. The phone preview shows the Print, Share PDF and Download PDF options after a separate ₹10 cash sale. Keep the cashier and printer from Restaurant POS off this page.

### Billing links after the visual review

- [x] Remove the “Explore more” row below the FAQs. Reuse Inventory’s link style under each result. Link GST billing to notebook stock history, Customer payment to the balance sheet showing customer receivables and Sales return to the Purchase return example. Keep Pricing in the hero and the PDF with the tax invoice.
- [x] Compare the server-rendered preview before and after the change. The title, headings, description, canonical, India alternate, social tags, nine FAQ answers and twelve content IDs match. Removing the duplicate pricing link leaves eight links to the same eight destinations. The served ₹754 sample PDF matches the original file byte for byte.
- [x] Follow all three links on mobile and verify focus without URL fragments. Check that the full balance sheet focus outline is visible at 320 px. Test independent quantity, payment and return controls. Check alignment, 44 px link targets and horizontal overflow at ten widths from 320 to 1440 px. Focused lint, source safety, asset inventory and generated reference checks passed.

## Purchase management software redesign

- [x] Compare the purchase search topics with Trade’s purchase order, goods receipt, supplier bill, payment and return flows. Keep partial deliveries, bill matching, advances, overdue bills and supplier credits visible in the page copy and eight questions.
- [x] Replace the full New bill editor, floating order button, reset actions and linked forms with a compact order record and independent examples. Send Explore demo to the examples with keyboard focus and a clean URL. Keep See pricing as the secondary action.
- [x] Show the receiving manager and cartons only on Purchases. Use four distinct supplier photos for copier paper, pens, tape and notebooks. Retire the six older Help Centre screenshots.
- [x] Check every receipt quantity from 0 to 10 boxes, bill quantities from 1 to 8 rolls at ₹45 and return quantities from 1 to 12 notebooks at ₹35. Verify the buttons stop at their limits and changing one result leaves the others intact.
- [x] Check the ₹2,500 supplier bill with ₹0, ₹1,000 and ₹2,500 paid. Keep a pending claim separate from confirmed supplier credit.
- [x] Check 35 widths from 320 to 1440 pixels and all three enlarged views, zoom, Escape and focus return. Verify the four photo keys and three preview images are unique across pages.
- [x] Compare all ten built pages. Keep the Purchases title, H1, metadata, canonical path, alternates, social image, eight FAQ questions, eight main links and twelve IDs. Update the final FAQ answer to describe the new examples. Verify the sitemap entry, production build, local CI, generated references and asset inventory. The initial page has 14 buttons outside dialogs, down from 28.

Willow Home Store ordered 30 packs of A4 copier paper from Cedar Paper Co. on PO-0048. Of the 18 received, 10 are on CP-318 and 8 await a bill. Another 12 have yet to arrive. CP-318 starts with ₹1,000 paid and ₹1,500 due. The other examples use separate sample purchases. No example records a real receipt, payment or claim.

The enlarged PO-0048 image shows Trade’s RecordIdentity, RecordSection and OrderItems components rendered with its sample quantities and current styles. The tablet Receive stock and phone New bill captures show where to start entering a receipt or bill. The site uses static files for these views.

## Accounting software redesign

- [x] Compare the original accounting search topics, Trade’s Ledger and Financial statements views and Maple Stationery’s October figures.
- [x] Focus the hero on the October profit and loss draft. Remove the working ledger, sidebar, date filters, linked forms, reset buttons and floating profit button. Keep Explore demo focused on the three sample entries with a clean URL and See pricing beside it.
- [x] Show a notebook for the customer, a carton of notebooks for the supplier and shop keys for rent. Use each photo once. Replace the old expense and day-end images and add the two October statements.
- [x] Verify all nine choices independently. Check the unpaid, part-paid and paid-in-full states for the ₹10,000 customer invoice and ₹3,000 supplier bill. Confirm rents of ₹800, ₹1,500 and ₹4,000 produce ₹2,700 profit, ₹2,000 profit and ₹500 loss.
- [x] Keep bank reconciliation, cash counts, the general ledger, trial balance, balance sheet and accountant pack in the month-end section. Show how ₹4,000 in the bank, ₹4,000 in receivables and ₹3,000 of stock add up to ₹11,000 in assets.
- [x] Check 35 widths from 320 to 1440 pixels, the three unique item photos, all six enlarged views, zoom, Escape and focus return. Recheck the shared sidebar on Retail, Wholesalers and Distributors.
- [x] Compare all ten built pages. Retain the Accounting H1, title, description, canonical path, alternates, social image, eight FAQ questions, eight main links and all fourteen IDs. Update the final FAQ answer to describe the independent examples. Verify the sitemap entry. Run the production build, local CI, asset inventory and generated reference checks.

The October draft uses sales of ₹10,000, cost of goods sold of ₹6,500 and shop rent of ₹800. Ivy School paid ₹6,000. Maple Stationery paid Fern Paper Co. ₹1,200 for replacement stock and paid rent from the bank. These figures stay fixed in the statements while each card shows the effect of one change. No example posts an entry.

Trade’s StatementGroup renders the profit and loss and balance sheet previews with the sample numbers. The receipt, New entry, New expense and Cash & Bank captures show the current workspace. The cash drawer image shows where to start a cash count. Initial buttons outside dialogs fell from 29 to 17. Built JavaScript and CSS totals fell by 28,776 and 10,805 bytes across the site. The Accounting page’s compressed HTML grew by 1,671 bytes in this local build.

## Retail shops redesign

- [x] Compare the original retail search topics with Trade’s current counter sale, stock, customer credit, return and cash drawer screens. Keep the page relevant to retail shops generally and use a neighbourhood grocery shop for the examples.
- [x] Replace the linen shop with Mango Mini Mart. Use original artwork for the shopkeeper, basket, item photos and social preview. Share the bill layout with Billing. Show a walk-in sale for two packs of atta and one bottle of sunflower oil, paid in full by UPI.
- [x] Replace the catalogue, editable checkout, linked forms and reset buttons with three independent examples. Keep receipts, supplier bills, customer returns, daily sales and cash counting in the page copy.
- [x] Retire the old Help Centre stock form. Capture Trade’s receipt and invoice items, payment details, stock by location, part-paid invoice and cash count with sample figures. Keep the current tablet view of invoice selection for a return. Check that all five product photos and six enlarged views belong only to Retail.
- [x] Test ₹130, ₹200 and ₹500 in cash received, zero to 18 packs sold and ₹0, ₹100 and ₹160 on the customer bill. Check both quantity limits, singular and plural labels, independent results, section focus and clean URLs.
- [x] Check Retail and Billing at 35 widths from 320 to 1440 pixels. Verify zoom, fit, Escape and focus return for all six previews. Recheck the shared two-item layout and the ₹400 balance on Billing.
- [x] Compare all ten built pages. Preserve the title, H1, description, canonical, alternates, eight questions and answers, five main links and all section targets. Retire only the two obsolete rate input IDs. Verify the sitemap entry and new social preview. Run the production build, local CI, asset inventory and generated reference checks.

The non-GST counter sale totals ₹270. Separate examples show ₹70 change on a ₹130 purchase, 15 packs of dal left from 18 and ₹60 due on Asha Rao’s ₹160 bill. The daily summary uses fixed sample figures. Enlarged views illustrate specific examples and never change a real shop’s records.

The day totals ₹10,820 in sales, including ₹6,410 in cash, ₹4,350 by UPI and ₹60 still due. Opening cash of ₹500 plus cash sales gives a closing count of ₹6,910. The expanded cash count shows that calculation.

Initial buttons outside dialogs fell from 54 to 19. The hero and item artwork fell from 209,242 to 156,294 bytes. Across the site, built JavaScript fell by 37,299 bytes and CSS by 18,560 bytes. Retail’s compressed HTML grew by 676 bytes in the local build.

## Wholesalers redesign

- [x] Check the original wholesale billing and inventory topics against Trade’s sales orders, agreed rates, stock units, deliveries, invoices, buyer credit and statements.
- [x] Replace the packing tape shop with a ready-made garment wholesaler. Give the hero, four item photos and social preview their own artwork. Share the confirmed order layout with Purchases.
- [x] Use a fixed sales order and show its first invoice separately. Remove the editable order, reset, delivery form and linked examples. Give each example one control for buyer prices, cartons received or payment against a bill.
- [x] Replace the four older Help Centre screens and two unrelated stationery captures with six views of the current Trade interface using the garment examples.
- [x] Compare the quote for 24 T-shirts at Nila’s ₹150 and Metro’s ₹140. Check zero to ten incoming cartons of 24 shirts, both quantity limits and ₹0, ₹1,500 and ₹2,750 received from Denim House. Verify that changing one result leaves the other examples, sales order and invoice intact.
- [x] Check all six enlarged images, zoom, Escape, focus return and the three section buttons. Follow See pricing and the Items and prices link back to the buyer demo with a clean URL. Check Wholesalers and Purchases at 35 widths from 320 to 1440 pixels. Recheck the Distributor sidebar and stock shortcut.
- [x] Compare all ten built pages. Retain the Wholesalers title, H1, description, canonical, alternates, eight FAQ questions, five main links and all existing IDs. Update five answers with garment examples. Verify the new social artwork and sitemap entry. Run the production build, local CI, asset inventory and reference checks.

Harbour Apparel confirms SO-0147 for Nila Fashions. At ₹250 per polo, 96 pieces are worth ₹24,000. The 72 pieces delivered on DN-0147 are invoiced once for ₹18,000 on INV-0286. Nila pays ₹12,000 and owes ₹6,000. The other 24 pieces still need delivery.

The three separate examples start with a ₹3,600 quote, 240 shirts in the main godown after receiving five cartons and ₹1,250 due from Denim House. The enlarged views use Trade components rendered with these sample records. All changes stay in the browser.

Initial buttons outside dialogs fell from 31 to 18. The site’s total built JavaScript fell by 22,039 bytes and public image size fell by 57,330 bytes. Built CSS grew by 302 bytes and the Wholesalers page’s compressed HTML grew by 1,304 bytes in this local build.

## Distributors redesign

- [x] Compare the distributor billing, delivery, stock and collections topics with the current Trade screens. Keep the distinction between cartons sent and a confirmed delivery.
- [x] Replace the beverage simulator with a packaged-snacks distributor. Give the page its own distributor, delivery truck, four item photos and social preview. Show the confirmed order in the same layout as Wholesalers.
- [x] Keep the order and opening balances fixed. Replace the linked forms with one control each for dispatch billing, godown stock and shop dues. Share the quantity and payment controls with other Business examples. Remove the retired order editor, sidebar, dispatch forms and their unused styles.
- [x] Replace seven old screenshots with current Trade components rendered with sample data. Check the order, shop bill, godown stock, shop account, dispatch, transfer and customer dues views. Verify all seven images, zoom, Escape and focus return.
- [x] Check 1 to 20 cartons sent at ₹360 each, 0 to 14 reserved, both quantity limits and payments of ₹0, ₹1,000 and ₹2,160. Check independence, recheck all 19 Retail shelf quantities and confirm Retail and Wholesalers still start with part payments.
- [x] Verify Explore demo, all three section buttons and See pricing. Return from Pricing via Customers and suppliers to Shop dues with a clean URL. Check 35 layouts from 320 to 1440 pixels, including single-line carton totals on narrow phones.
- [x] Compare all ten built pages. Preserve the distributor title, H1, description, canonical, alternates, nine FAQ questions, five main links and all 19 original IDs. Update three answers. Check the social preview, sitemap, production build, local CI, references and asset inventory.

Deccan Snacks confirms 15 cartons of potato chips at ₹360 each for Park Road Stores on HV-031. Ten cartons have been sent and invoiced for ₹3,600. Five remain on order. Park Road Stores paid ₹2,000, leaving ₹1,600. Lakeview Canteen paid ₹2,880 in full. Market Corner owes ₹2,160. The collection run starts with ₹3,760 due.

The separate examples start with eight cartons of aloo bhujia, nine cartons of roasted peanuts available after reserving five of fourteen and an unpaid bill for six cartons of popcorn. Each control changes its own result in the browser. The enlarged records show the original examples.

Initial buttons outside dialogs fell from 30 to 19. The site’s total built JavaScript fell by 65,582 bytes and CSS by 15,849 bytes. Public images grew by 17,283 bytes and the distributor page’s compressed HTML grew by 1,718 bytes in this local build.

## Pricing redesign

- [x] Recheck the India offers, recurring prices, tax calculation, staff and location limits, accountant access and live subscription pause against Trade. Keep the sample demo separate from a trial or checkout.
- [x] Use the shared Business hero, pricing illustrations and one monthly or yearly choice. Show Standard first, yearly by default, and give team size, location limits, base price, 18% GST total and annual savings the same placement on both cards.
- [x] Start the comparison with no add-ons. Let visitors select one extra team member, one extra stock location or both on Standard. Keep those choices when the billing period changes. Update the totals, capacity, difference to Plus and screen reader summary together.
- [x] Verify all ten price and capacity combinations against Trade in paise and in the browser. Check the two individual add-on prices including GST, the annual savings, both plan cards and all eight differences to Plus.
- [x] Check radio arrow keys, Space on each checkbox, full label selection and both periods at 35 widths from 320 to 1440 pixels. Follow Explore demo, Compare plans, Ask about plans, See included features, all six feature links and the FAQ demo. Check clean URLs and focus at the billing, buyer pricing and shop dues examples.
- [x] Compare all ten built pages. Preserve the pricing title, H1, description, canonical, alternate, social image, six FAQ entries and all seven IDs. Check both periods in the original HTML, twelve navigation actions and the sitemap. Verify the production build, local CI, asset inventory and generated references.

Trade source checked at `db7aae60d18128f4e922b88e053da554bdb20420` in `unisane-platforms`. Compare the standalone site’s `pricing/offers.ts` with Trade’s `config/trade-offers.ts`, `config/catalogs/billing.ts` and `src/app/pricing` when terms change. The site has no live billing dependency. New subscriptions are paused. Existing auto-renewals are unaffected.

| Per business, before GST               | Monthly | Yearly | People including owner | Stock locations |
| -------------------------------------- | ------- | ------ | ---------------------- | --------------- |
| Standard                               | ₹599    | ₹5,990 | 3                      | 2               |
| Standard with one extra team member    | ₹748    | ₹7,480 | 4                      | 2               |
| Standard with one extra stock location | ₹798    | ₹7,980 | 3                      | 3               |
| Standard with both add-ons             | ₹947    | ₹9,470 | 4                      | 3               |
| Plus                                   | ₹999    | ₹9,990 | 8                      | 5               |

Each plan includes a separate accountant login. A team member adds ₹149 a month or ₹1,490 a year. A stock location adds ₹199 a month or ₹1,990 a year. With both selected, Standard costs ₹11,174.60 a year including GST. Plus costs ₹613.60 more including GST. The illustrated cards show the base plans, and only the comparison includes the selected extras.

The site’s total built JavaScript fell by 2,656 bytes and CSS by 2,197 bytes. Compressed pricing HTML fell by 262 bytes in this local build. The shop and godown illustrations and the pricing social preview are unchanged.

## Business homepage redesign

- [x] Preserve the small business billing and inventory H1, GST and non-GST wording, pricing, business types, features and phone access. Compare the rendered title, metadata, canonical, India alternate, social previews, seven questions and answers, 27 section IDs and ten main links with the previous build.
- [x] Focus the hero on one part-paid Trade invoice. Show an item photo, the quantity sold, stock after the sale, amount received and outstanding balance. Keep the full New sale screen available on demand.
- [x] Keep three independent sample transactions on Business. Show payment first for visitors following the Business demo link from Products.
- [x] Retire five older Help Centre images and update their shared uses. Keep the original hardware artwork and use Market Lane Stationery workspace captures in the enlarged views.
- [x] Check all five enlarged screens, Escape, zoom, focus return, one to twenty boxes, one to eight handles, three payment options and layouts from 320 to 1440 pixels. Retest the main homepage link, Billing payment choices, purchase review and ₹100.25 part payments on Wholesalers and Distributors.
- [x] Run the production build, local CI, asset inventory and generated reference checks. Verify the main page and Business metadata, links and FAQs in the built HTML.

Sunrise Supplies received ten boxes of twelve steel hinges. On INV-0018 Sharma Hardware bought 18 at ₹100 each. The shop has 102 left, with ₹900 received and ₹900 due. The payment example shows unpaid, part-paid and fully paid amounts. The purchase example calculates stock and cost at ₹960 per box. The return example shows a credit at the illustrative rate of ₹350 per brass handle. Changing one example leaves the others untouched. The examples never issue a bill, record a return or take money.

### Business homepage links after the visual review

- [x] Remove the four-column software directory and its unused styles. Use the main homepage’s link pattern below each transaction result. Customer payment leads to Accounting, Purchase bill to Purchases and Customer return to Billing. Link to Inventory beside the phone stock example.
- [x] Compare the local preview HTML with the previous build. The title, H1, description, canonical, India alternate, social tags, seven FAQ answers and 27 content IDs match. The main content still links to all eight destinations, with two duplicate links removed.
- [x] Check nine widths from 320 to 1310 px. All three transaction links stay aligned under their results with 44 px tap targets and no horizontal overflow. Verify the controls change independently, keyboard focus reaches Inventory and Explore demo focuses the examples without adding a URL fragment.

### Trade workspace screenshots

The hero opens New sale. The three transaction cards show a customer receipt, stock received against a purchase and original invoice selection for a return. The phone section opens Items. The captures show a separate sample stationery shop. Keep the caption and alternative text specific to the screen.

- [x] Use dedicated phone captures from Trade for New sale, Payments, Stock movements, New return and Items. Replace references to the five retired images for payments, returns, stock movements, low stock and purchase bills.
- [ ] Capture a populated New bill and filtered low-stock list in the current Trade workspace. Purchases currently shows the phone form for starting a bill. Inventory shows the Low stock and Zero on hand filters with two sample items.
- [ ] Review the remaining Help Centre images with each feature and industry page. Check the design, data, caption and mobile zoom before keeping a capture.

## Main Unisane homepage redesign

### Company homepage · Option 3

- [x] Lead with “Unisane builds software for small businesses.” Pair the bakery portrait with direct links to Restaurant POS and Unisane Business. Remove the two sample sales and the controls for editing or enlarging them.
- [x] Show the Saffron Kitchen register and a Market Lane Stationery invoice. Keep the Trade label inside the original capture. Place the six industry links with their products. Keep software features and the Business demo under Products, and the restaurant tools, guide and menu credits under Resources.
- [x] Use one Geist type scale across all ten pages. Share the Business headline, introduction and button rules. Use the site’s section headings, logo and navigation weights. Compare computed text styles on the company and Business pages at 390 and 1212 px.
- [x] Check the phone menu, desktop dropdowns, Escape, contact focus and navigation to Business and back. Review the page at 320, 390, 768, 876, 1212 and 1440 px. See [design QA](../../../design-qa.md).
- [x] Check the server-rendered homepage. Keep one H1, the existing search title and description, India alternate, canonical, social images, all 21 distinct link destinations and `noindex, follow`. Use the official POS URLs and local Business routes without fragments.
- [x] Serve two versioned bakery image sizes. Keep the four product screens below the hero lazy-loaded.
- [x] Pass the ten-route source check, focused ESLint, Prettier and generated references. Keep the existing development preview on port 3107.
- [x] Compare six official device compositions. Review the light frames in [QuickBooks](https://digitalasset.intuit.com/render/content/dam/intuit/sbseg/en_us/solopreneur/sui-asset-qbsp.png) and the matching order in [Loyverse](https://loyverse.com/restaurants-pos). Keep reference artwork outside the site.
- [x] Pair the same Table 6 order on both POS screens (nine items, ₹1,195 before tax) and the same paid invoice on both Trade screens (₹130 collected, ₹0 due). Use the full 1440 × 900 and 390 × 844 captures in shared graphite frames. Keep the phone over the lower-left sidebar and leave the transaction visible.
- [x] Retire mismatched images and device bitmaps. Verify seven homepage asset responses and digests, 21 destinations and `noindex, follow`. Refresh the inventory to 82 assets including 79 images.
- [x] On screens up to 600 px wide, show the full phone capture with a “View desktop screen” button. Use the existing screenshot viewer to fit, enlarge and pan the matching desktop screen. Keep the paired layout above 600 px. Check both products from 320 to 1440 px, including 600 and 601 px, and verify that the Billing preview still opens and closes.
- [x] Include the redesigned homepage and kite branding in the local production build and readiness baseline. The earlier lab results below cover the previous homepage.

The earlier homepage used a chef and a stationer, a café quantity control and a wholesale invoice. Those examples have been retired. Interactive examples remain on the Business pages.

## Contextual links across all ten marketing pages

- [x] Remove the five remaining “Explore more” rows and retire the shared directory component and styles. Keep Pricing in each product hero and use the existing example links without URL fragments.
- [x] Link Purchases to available stock, supplier payments and sales returns. Link Accounting to the sample tax invoice, supplier bill, profit and loss report and stock history. Keep the editable rent example separate from the fixed report.
- [x] Link the Retail, Wholesalers and Distributors examples to relevant billing, stock and receivables screens. Link each Supplier bills heading directly to the purchase bill example.
- [x] Replace Pricing’s six descriptive cards and “See included features” jump with six illustrated links inside the comparison. Test monthly and yearly prices and both Standard add-ons. Keep the subscription notice, plan limits and GST calculation unchanged.
- [x] Compare the ten server-rendered previews before and after this pass. Preserve every title, H1, description, canonical, alternate, social preview, original content ID, link destination and all 69 FAQ answers. All 42 links to sections on other pages resolve to a unique target. The main content now has 74 links across ten pages.
- [x] Check all ten pages at 320, 390, 760, 761, 960, 961 and 1280 px. Verify 44 px example links and no horizontal overflow. Exercise the five sets of demos, the profit report button and all 24 cross-page links in the updated examples and plan comparison. Check keyboard focus on Supplier bills and mobile pricing. Focused ESLint, formatting, source safety, generated references and asset inventory checks passed.

### Production verification after the link changes

- [x] Run source safety, generated reference and asset inventory checks on the current site. All ten routes and 84 tracked assets passed.
- [x] Check fresh responses from the existing development preview. All ten pages returned 200. The sitemap lists each page once. The sample invoice returned a PDF.
- [x] Compare the preview with the last production HTML. All ten titles, descriptions, H1s, social images and 69 FAQ answers match. Check the India alternates, canonical URLs, 42 cross-page section links and the intentional `noindex, follow` preview setting. All 66 image elements have dimensions and alt attributes.
- [x] Check the markup and image requests for regressions. The ten server-rendered `main` sections contain 3,209 elements, down from 3,348. Image sources, sizes and lazy loading match the previous build. All 24 local image paths referenced directly in CSS resolve. These checks do not measure load time.
- [x] Refresh the [production baseline](../../reference/generated/site-local-readiness-baseline.json) after the link, image, domain and header changes. Both the build and a separate baseline verification passed on all ten routes with the local placeholder origin, unique share images and `noindex, follow`.
- [x] Measure mobile and desktop performance on the refreshed production build. The kite branding Lighthouse results below cover all ten pages.

## Static image caching across all ten pages

- [x] Version all 81 public images using the first 12 hexadecimal characters of each file’s SHA-256 digest. Keep the artwork, screenshots, social images and SVG logo byte-for-byte identical. Update the markup, CSS and metadata without adding a runtime lookup or an upload step.
- [x] Test the versioning command against a copy of the original files. A second run made no changes. Editing one test image changed only its name and local references. Duplicate versions were rejected before any writes.
- [x] Test the production header rule with Next.js request mocks and static file serving. All 81 images returned the expected bytes, image type and `public, max-age=31536000, immutable`. The rule excludes development, unversioned images, all ten HTML routes, the sitemap, the invoice PDF and photo credits.
- [x] Compare page metadata with the previous preview. Keep the titles, descriptions, canonical paths, India alternates, social artwork, preview indexing setting and sitemap entries. Each page has a distinct versioned image shared by Open Graph and Twitter.
- [x] Verify all 86 versioned images on the local production server. The filename hashes, response bytes, image content types and `public, max-age=31536000, immutable` headers passed.
- [ ] Recheck image caching on the deployed host at launch.

When replacing an image, overwrite its current file in `apps/web/public`. For a new image, use a descriptive filename and a quoted local URL. Run `pnpm images:version` from the site root. Review and stage the renamed files and updated references together, then run `pnpm check:asset-inventory --write` to refresh the tracked inventory.

## Page review and product visuals

- [x] Inspect the built HTML for all ten pages before JavaScript runs. Headings, product copy, page links and initial sample content are present. The local preview is marked `noindex`.
- [x] Replace the main homepage sample sales with the two product sections described in Option 3.
- [x] Simplify the Business homepage. Use the current Trade workspace for enlarged views and keep each example independent.
- [x] Simplify the Inventory hero and stock examples, retain the six item photos and replace outdated previews.
- [x] Simplify the Billing hero and examples, preserve the original GST invoice and replace the shared print menu.
- [x] Simplify Purchases around a partial delivery, give each example one control and replace the six old screenshots with three current Trade views.
- [x] Simplify Accounting around October profit and loss. Give each payment or expense one control and replace the old screens with current Trade views.
- [x] Simplify Retail shops around a grocery sale. Show cash change, shelf stock and customer dues with a separate control for each.
- [x] Simplify Wholesalers around a partial garment order and replace the six previews with current Trade examples.
- [x] Simplify Distributors around a partial dispatch of packaged snacks. Replace the seven old previews and separate billing, reservations and shop payments.
- [x] Simplify Pricing around two base plans and a single billing period choice. Check both optional Standard add-ons, GST totals, the subscription pause, feature links and demo against current Trade offers.
- [x] Compare mobile and desktop loading, responsiveness and layout stability across all ten pages. Keep essential text and links in HTML and load the enlarged screenshots on demand.

## Site-wide performance and visual review

- [x] Compare full pages at 390 × 844 and 1360 × 900. Check 16 widths per page from 320 to 1440 px. Fix the clipped Business stock list at 320 px and the narrow hero actions. No page scrolls sideways.
- [x] Share quantity and amount controls, use 44 px targets for quantity and mobile preview buttons, and keep keyboard focus visible. Match the wholesale and distributor totals to the other examples. Preserve amber for low stock, zero stock and the ₹500 loss at ₹4,000 rent.
- [x] Change and reverse all 13 quantity controls. Open all 46 product screenshots, enlarge, fit, close with Escape and check focus return. Check both billing periods with both add-ons on Pricing at 320 px.
- [x] Keep only the visible dish strip and three Home item photos. Separate the Business item photos from the desktop hero artwork. Reduce the local variable font from 69.6 to 42.0 KB and check shaping for current copy across six weights. Skip automatic prefetch on the logo, footer and industry directories. Leave the header menu and main actions available as before.
- [x] Compare the generated HTML before and after. The titles, descriptions, H1s, canonical and alternate links, ten social images, 69 FAQ entries and 85 main links match. No fragment links. The preview still uses `noindex, follow` and `example.invalid`.
- [x] Run the production build, local CI, generated references, asset inventory and local readiness checks.

Lighthouse 12.8.2 ran sequentially against local production builds. Each column compares the baseline with the final run. Transfer includes prefetched requests. KB means 1,000 bytes. LCP is Largest Contentful Paint in seconds.

| Page             | Mobile KB |  Mobile LCP | Desktop KB | Desktop LCP |
| ---------------- | --------: | ----------: | ---------: | ----------: |
| Unisane home     | 435 → 298 | 3.31 → 2.80 |  517 → 380 | 0.81 → 0.77 |
| Unisane Business | 494 → 272 | 3.31 → 2.65 |  494 → 361 | 0.91 → 0.65 |
| Billing          | 328 → 260 | 2.61 → 2.56 |  452 → 384 | 0.70 → 0.66 |
| Inventory        | 350 → 280 | 2.91 → 2.79 |  482 → 412 | 0.70 → 0.71 |
| Purchases        | 335 → 264 | 3.46 → 1.51 |  450 → 379 | 0.68 → 0.76 |
| Accounting       | 351 → 280 | 2.62 → 2.49 |  463 → 392 | 0.87 → 0.69 |
| Retail shops     | 307 → 269 | 2.71 → 2.61 |  425 → 387 | 0.81 → 0.77 |
| Wholesalers      | 291 → 253 | 2.64 → 2.45 |  399 → 361 | 0.73 → 0.66 |
| Distributors     | 307 → 270 | 2.71 → 2.61 |  416 → 378 | 0.79 → 0.72 |
| Pricing          | 266 → 229 | 2.42 → 2.23 |  272 → 234 | 0.54 → 0.56 |

Median transfer fell from 331 to 269 KB on mobile and from 451 to 379 KB on desktop. Median request counts fell from 45.5 to 28 and 47.5 to 30 respectively. Median LCP went from 2.71 to 2.58 seconds on mobile and from 0.76 to 0.70 seconds on desktop. Median mobile total blocking time went from 6.5 to 10 ms. All 20 final runs reported zero layout shift and an automated accessibility score of 100. The only failed SEO audit was preview crawlability.

Six of ten final mobile runs exceeded 2.5 seconds for LCP. The headline was the largest element on all ten. The first optimisation pass had a median mobile LCP of 2.64 seconds. Treat these as lab measurements. Check mobile loading and interaction latency on the deployed host when visitor data is available.

## Mobile LCP follow-up

- [x] Trace the six pages above 2.5 seconds in the original review. On each page the server-rendered H1 was the largest element. With network and CPU throttling applied in Chrome, the heading appeared at first contentful paint. The simulator included more of the initial script, font and photo traffic in its estimate.
- [x] Test inline CSS and remove it again. It added about 15 KB of compressed HTML to each of these pages and missed the target on all six. Keep the existing stylesheets, headings, type sizes and layout.
- [x] Resize eight existing WebP sheets for the rendered photos. Their combined size fell from 266 to 132 KB. The item cells are 112 px wide and the three register photos are 215 px wide. Keep the high-resolution originals for the screenshot viewer.
- [x] Keep the variable Geist weight range and preload. Reduce the bundled font from 42.1 to 29.4 KB. Check all current English text, ₹, accented letters and the extra credit characters. Shaping positions and advances matched at 16 weights with both normal and tabular figures. Check coverage when new languages or characters are added.
- [x] Use native lazy images for the local SVG and original screenshots. Keep image dimensions and alternative text. Removing the unused image helper saved about 5.4 KB of script transfer per page. Preserve the logo’s lazy loading so an extra preload cannot compete with the five stylesheets on Business and Inventory. Verify zoom, fit, Escape and keyboard focus on all 46 previews.
- [x] Compare the ten production documents. Text, metadata, 88 headings, 491 links including menus and footers, and 66 image sources, sizes and alt attributes match. Check the six page layouts at 390 and 1360 px and all ten at 320 px.
- [x] Run the production build, source safety, type, lint, test, local readiness, generated reference and asset inventory checks. Verify the repository boundary against an identical staged tree in a standalone directory.

The full CI command in the shared workspace stopped at its last step because the parent folder now contains an `AGENTS.md` file. The boundary check passed in the standalone directory. The shared file and the boundary rule are unchanged.

Each LCP value below is in seconds. The previous result is the original review’s last mobile run. The median and range use three fresh Lighthouse 12.8.2 mobile simulations per route against a local production build. The last column uses one separate Chrome-throttled run before and after. Transfer includes prefetch and uses decimal KB.

| Page             | Transfer KB | Previous LCP | Median LCP |       Range |    Chrome LCP |
| ---------------- | ----------: | -----------: | ---------: | ----------: | ------------: |
| Unisane home     |   298 → 241 |        2.800 |      2.485 | 2.469–2.524 | 1.472 → 1.439 |
| Unisane Business |   272 → 236 |        2.647 |      2.476 | 2.464–2.491 | 1.672 → 1.425 |
| Billing          |   260 → 230 |        2.561 |      2.329 | 2.327–2.602 | 1.420 → 1.505 |
| Inventory        |   280 → 230 |        2.786 |      2.414 | 2.383–2.492 | 1.452 → 1.431 |
| Retail shops     |   269 → 237 |        2.612 |      2.403 | 2.383–2.418 | 1.596 → 1.431 |
| Distributors     |   270 → 232 |        2.606 |      2.321 | 2.316–2.344 | 1.438 → 1.439 |

All six medians were below 2.5 seconds. 16 of 18 individual simulations met the target. No layout shift was recorded. Home exceeded the target once by 24 ms. Billing took 2.602 seconds with 441 ms of total blocking time on one run. The other two Billing runs recorded 9 ms of blocking time each. The automated accessibility score was 100. The intentional preview indexing restriction remained the only SEO audit failure. These are lab results. Verify mobile LCP at the 75th percentile on the deployed site when field data is available.

## Kite branding Lighthouse results

- [x] Run Lighthouse 12.8.2 sequentially on all ten local production routes, once on mobile and once on desktop. Repeat the changed homepage three times on mobile and once on desktop. Confirm the nine other production documents match the audited HTML apart from the build ID.
- [x] Re-encode the homepage bakery photo and POS register images from their originals. Keep the full register dimensions, typography, framing and zoom controls. Omit only rows already outside the mobile photo frame. Preload the mobile photo up to 520 px using the same media query as its source. Verify one correctly sized hero request per run.
- [x] Verify unchanged homepage text, headings, links, alt text, search metadata and share images. Compare full-page captures at both sizes. Keep the production readiness baseline, versioned URLs and inventory current.

Performance scores are out of 100. LCP is in seconds. Transfer is decimal KB including prefetch. The homepage mobile value is the median of the three final simulations. The earlier performance tables describe the previous design.

| Page             | Mobile score | Mobile LCP | Mobile KB | Desktop score | Desktop LCP | Desktop KB |
| ---------------- | -----------: | ---------: | --------: | ------------: | ----------: | ---------: |
| Unisane home     |           97 |      2.611 |       300 |           100 |       0.652 |        507 |
| Unisane Business |           98 |      2.460 |       235 |           100 |       0.670 |        324 |
| Billing          |           98 |      2.460 |       231 |           100 |       0.648 |        355 |
| Inventory        |           98 |      2.458 |       228 |           100 |       0.639 |        360 |
| Purchases        |           98 |      2.458 |       245 |           100 |       0.617 |        360 |
| Accounting       |           98 |      2.378 |       250 |           100 |       0.625 |        362 |
| Retail shops     |           98 |      2.454 |       238 |           100 |       0.727 |        357 |
| Wholesalers      |           98 |      2.454 |       235 |           100 |       0.647 |        343 |
| Distributors     |           98 |      2.380 |       232 |           100 |       0.647 |        341 |
| Pricing          |           98 |      2.303 |       212 |           100 |       0.517 |        218 |

Homepage transfer fell by 48.4 KB on mobile and 89.2 KB on desktop. Mobile LCP moved from 2.690 s to 2.611 s (range 2.537–2.613 s). The early request removed the simulated resource load delay, but the median matched compression alone. A smaller 480 px photo gave no further improvement, so keep the sharper 576 px version. All pages recorded zero layout shift, 100 for automated accessibility and best practices, and 66 for SEO. The sole SEO failure was the intentional `noindex, follow`.

- [ ] Follow up on the homepage’s remaining 0.111 s above the 2.5 s mobile target. Measure with applied Chrome throttling when the shared Mac is available and verify against field data after launch.

## Production domain alignment

- [x] Keep all ten POS and resource destinations on the current host with root-relative links. Reserve the official origin for production metadata. Reject hardcoded production navigation in local readiness checks.
- [x] Add `pnpm preview` for a local production build with the separate static POS publication. Check that all POS links from the ten rendered headers and footers resolve to files in the export. Keep the export out of source control and the normal site build.
- [x] Remove the eight former Trade redirects. Ship the homepage and nine Business pages without agency pages, old aliases or a data migration. Leave the live agency deployment in place until the new release is approved.
- [x] Check metadata and sitemap generation for all ten local routes using the official origin and the unindexed preview default. Reject unrelated hosts. Check that the site does not register its own POS rewrites.
- [x] Verify the live official URLs without changing the host. All 13 POS pages and nine resources returned 200 with matching canonical URLs and HTML identical to the published export. They still use `noindex`. The 22 social previews and 11 downloads returned 200 to HEAD requests.
- [x] Keep `noindex, follow` on all ten pages for both preview and production. The readiness check requires it even when the official domain is configured.
- [ ] At release, set `NEXT_PUBLIC_SITE_URL=https://www.unisane.com` only for production. Verify that the deployed pages still serve `noindex, follow`. Preserve the four existing hosting rules for the specific POS pages, restaurant resources, social previews and POS assets. Recheck them on the new deployment before promotion.

## Before launch

- [ ] Review the new pages against the source with the product team, including the static versions of the guided examples. Confirm the plan comparison and paused subscription message.
- [ ] Decide where the Trade Help Centre, demo and account links should lead. Keep the live app and sign-up separate.
- [ ] Confirm Business as the public name and URL for Trade. Confirm the availability wording and support contact.
- [ ] Finalise regional entry, About, support, policies and sitemap. Review asset rights and contact ownership. Enable indexing only after separate approval.
- [ ] Verify accessibility, performance, traffic measurement and rollback before any production change.

Keep pricing, account access and customer data out of the shared homepage. Add directory search, new editions and additional languages only when there is published content to browse.
