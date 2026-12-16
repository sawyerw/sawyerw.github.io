// <site-footer></site-footer> — the footer with credit and contact links.

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const year = new Date().getFullYear();

    this.innerHTML = `
      <footer class="footer">
        <div class="footer__inner container">
          <div class="footer__credit">
            <div class="footer__cat">
              <span class="footer__meow">Meow!</span>
              <span class="logo footer__logo" aria-hidden="true"></span>
            </div>
            <p>Designed by Sawyer Wright ©${year}</p>
          </div>

          <div class="footer__contact">
            <h2>Contact Me</h2>
            <ul>
              <li><a href="mailto:sawyerw221@gmail.com">sawyerw221@gmail.com</a></li>
              <li><a href="https://www.linkedin.com/in/sawyer-wright-ux" target="_blank" rel="noopener">LinkedIn</a></li>
            </ul>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define("site-footer", SiteFooter);
