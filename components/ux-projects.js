// <ux-projects></ux-projects> — the grid of UX case study cards (Home + UX Projects pages).
// To add a project, add an entry below. Thumbnails live in /assets/projects/:
//   <image>.webp (default) and <image>-hover.webp (shown on hover)

const projects = [
  {
    href: "/ux/commonplace.html",
    image: "commonplace-thumbnail",
    title: "CommonPlace App",
    summary: "End-to-end UX design for a friend-finding mobile app",
  },
  {
    href: "/ux/sailing.html",
    image: "sailing-thumbnail",
    title: "Sailing Site",
    summary: "Designing and coding a responsive sports league website",
  },
];

class UxProjects extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="projects">
        ${projects.map((project) => `
          <a class="project-card" href="${project.href}">
            <div class="project-card__thumb">
              <img src="/assets/projects/${project.image}.webp" alt="">
              <img class="project-card__hover" src="/assets/projects/${project.image}-hover.webp" alt="">
            </div>
            <div>
              <h2>${project.title}</h2>
              <p>${project.summary}</p>
            </div>
          </a>
        `).join("")}
      </div>
    `;
  }
}

customElements.define("ux-projects", UxProjects);
