// <site-nav></site-nav> — the top navigation bar.
// The link for the page you're on gets aria-current="page", which CSS turns lavender.
// On phones the links move into a full-screen menu, opened by the ☰ button.

const navLinks = [
  { href: "/ux/", label: "UX Projects" },
  { href: "/marketing/", label: "Marketing" },
  { href: "/play/", label: "Play" },
];

class SiteNav extends HTMLElement {
  connectedCallback() {
    const path = location.pathname;
    const isHome = path === "/" || path === "/index.html";
    const current = (active) => (active ? 'aria-current="page"' : "");

    this.innerHTML = `
      <nav class="nav">
        <div class="nav__inner container">
          <a class="nav__home" href="/" ${current(isHome)}>
            <span class="logo nav__logo" aria-hidden="true"></span>
            <span class="nav__name">Sawyer</span>
          </a>
          <button class="nav__toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Menu">
            <span></span>
          </button>
          <ul class="nav__links" id="nav-links">
            <li class="nav__menu-home"><a href="/" ${current(isHome)}>Home</a></li>
            ${navLinks.map((link) => `
              <li><a href="${link.href}" ${current(path.startsWith(link.href))}>${link.label}</a></li>
            `).join("")}
          </ul>
        </div>
      </nav>
    `;

    // Phone menu: open/close with the button, close with Escape.
    const toggle = this.querySelector(".nav__toggle");
    const setOpen = (open) => {
      this.toggleAttribute("open", open);
      toggle.setAttribute("aria-expanded", open);
      document.body.classList.toggle("menu-open", open);
    };

    toggle.addEventListener("click", () => setOpen(!this.hasAttribute("open")));
    document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
  }
}

customElements.define("site-nav", SiteNav);
