// Keep product links in the server-rendered page. Only the layout and
// common company details belong to the shared footer.
class UnisaneFooter extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <link rel="stylesheet" href="/navigation/footer.css">
      <div class="directory">
        <div class="brand">
          <slot name="logo"></slot>
          <slot name="product"></slot>
        </div>
        <slot></slot>
      </div>
      <div class="baseline">
        <span>© ${new Date().getFullYear()} Unisane</span>
        <span>English · India</span>
        <slot name="top"></slot>
      </div>`
  }
}

customElements.define('unisane-footer', UnisaneFooter)
