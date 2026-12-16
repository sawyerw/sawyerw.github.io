// <site-toolbox></site-toolbox> — the "My Toolbox" section.
// To add or remove a tool, edit this list. Icons live in /assets/tools/<icon>.png

const tools = [
  { icon: "figma",       name: "Figma",              use: "UX Design &amp; Prototyping" },
  { icon: "intellij",    name: "IntelliJ IDEA",      use: "Java Development" },
  { icon: "vscode",      name: "Visual Studio Code", use: "Front-End Development" },
  { icon: "excel",       name: "Microsoft Excel",    use: "Research Analysis" },
  { icon: "illustrator", name: "Adobe Illustrator",  use: "Vector Graphics" },
  { icon: "photoshop",   name: "Adobe Photoshop",    use: "Image Editing" },
  { icon: "indesign",    name: "Adobe InDesign",     use: "Editorial Design" },
];

class SiteToolbox extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section>
        <h2 class="section-heading">My Toolbox</h2>
        <ul class="tools">
          ${tools.map((tool) => `
            <li class="tool">
              <img src="/assets/tools/${tool.icon}.png" alt="">
              <p><strong>${tool.name}</strong>${tool.use}</p>
            </li>
          `).join("")}
        </ul>
      </section>
    `;
  }
}

customElements.define("site-toolbox", SiteToolbox);
