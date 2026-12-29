// One header for the publications on this host. Each page supplies its own
// crawlable links as light DOM, so the menus also work without JavaScript.
const products = [
  [
    'Restaurant POS',
    '/en-in/pos/restaurant',
    'Orders, kitchen tickets and billing',
    '<path fill="#ffd17a" d="M4 24a14 14 0 0 1 28 0z"/><path d="M18 10V6m-3 0h6M2 24h32v4H2z"/>',
  ],
  [
    'Unisane Business',
    '/en-in/business',
    'Billing, inventory and accounting',
    '<path fill="#d8e9ff" d="M3 10l15 8v15L3 25z"/><path d="M3 10l15-7 15 7v15l-15 8m0-15 15-8"/><path fill="white" d="M9 13l15-7 4 2-15 7v6l-4-2z"/><path d="M23 26l5-3"/>',
  ],
]

class UnisaneHeader extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' })
    const product = this.getAttribute('product')
    const label = product || 'Products'
    const choices = products
      .map(([name, href, description, icon]) => {
        const current =
          name === label ||
          (name === 'Unisane Business' && product === 'Business')
        return `<a href="${href}" ${current ? 'aria-current="location"' : ''}>
        <svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36" stroke="#151515" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round" fill="none">${icon}</svg>
        <span>${name}<small>${description}</small></span></a>`
      })
      .join('')
    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="/navigation/header.css">
      <div class="row">
        <slot name="logo"></slot>
        <span class="context"></span>
        <button type="button" aria-label="Menu" aria-expanded="false" aria-controls="links"><span></span></button>
        <div id="links">
          <details class="products">
            <summary></summary>
            <div class="choices">${choices}</div>
          </details>
          <slot></slot>
        </div>
      </div>`
    const root = this.shadowRoot
    root.querySelector('.context').textContent = product || ''
    const mobile = matchMedia('(max-width: 900px)')
    const setLabel = () => {
      root.querySelector('summary').textContent = mobile.matches
        ? 'Products'
        : label
    }
    setLabel()
    const toggle = root.querySelector('button')
    const selector = root.querySelector('details')
    const panel = root.querySelector('#links')
    const expanded = () => toggle.getAttribute('aria-expanded') === 'true'
    const active = () =>
      selector.open ? selector : this.querySelector('details[open]')
    const close = () => {
      active()?.removeAttribute('open')
      toggle.setAttribute('aria-expanded', 'false')
      panel.scrollTop = 0
    }
    toggle.onclick = () => {
      if (expanded()) return close()
      toggle.setAttribute('aria-expanded', 'true')
      if (!product) selector.open = true
    }

    this.events = new AbortController()
    const options = { signal: this.events.signal }
    const dismiss = (event) => {
      const path = event.composedPath()
      if (
        !path.includes(this) ||
        (event.type === 'click' &&
          path.some((el) => el.matches?.('a, button') && el !== toggle))
      ) {
        close()
      } else if (path.includes(toggle)) {
        return
      } else {
        const open = active()
        if (open && !path.includes(open)) open.open = false
      }
    }
    document.addEventListener('click', dismiss, options)
    document.addEventListener('focusin', dismiss, options)
    document.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Escape') return
        const open = active()
        if (open) {
          open.open = false
          open.querySelector('summary').focus()
        } else if (expanded()) {
          close()
          toggle.focus()
        }
      },
      options,
    )
    window.addEventListener('pagehide', close, options)
    mobile.addEventListener(
      'change',
      () => {
        close()
        setLabel()
      },
      options,
    )
  }

  disconnectedCallback() {
    this.events.abort()
  }
}

customElements.define('unisane-header', UnisaneHeader)
