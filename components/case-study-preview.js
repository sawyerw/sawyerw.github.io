// <case-study-preview study="commonplace"></case-study-preview>
// The top of every case study: big title + cream summary box with skill tags.
// To add a study, add an entry below and use its key in the study="" attribute.

const studies = {
  commonplace: {
    title: "Common<br class=\"phone-break\">Place App",
    when: "Fall 2025 ★ 8 weeks",
    type: "Mobile App Concept",
    summary: "CommonPlace is a friend-finding app created through an end-to-end UX design process. Working with a team of three other students, I helped develop the product from initial research and ideation to high-fidelity prototyping, including an animated onboarding experience.",
    skills: ["User Interviews", "Usability Testing &amp; Iteration", "Onboarding", "Motion Design"],
  },
  sailing: {
    title: "Sailing Site",
    when: "Spring 2026 ★ 4 weeks",
    type: "Responsive Website",
    summary: "Windward Force is a fictional sailing league website designed and developed from initial sketches to a fully functioning, deployed site. I combined visual design with front-end development to create a responsive, data-driven experience with reusable components, light/dark themes, and dynamic event content.",
    skills: ["Front-end Development", "Responsive Design", "Component Design", "JavaScript"],
  },
};

class CaseStudyPreview extends HTMLElement {
  connectedCallback() {
    const study = studies[this.getAttribute("study")];

    this.innerHTML = `
      <h1 class="cs-title">${study.title}</h1>
      <div class="cs-preview">
        <p class="cs-preview__meta">${study.when}</p>
        <p class="cs-preview__meta">${study.type}</p>
        <p>${study.summary}</p>
        <ul class="tags">
          ${study.skills.map((skill) => `<li class="tag">${skill}</li>`).join("")}
        </ul>
      </div>
    `;
  }
}

customElements.define("case-study-preview", CaseStudyPreview);
