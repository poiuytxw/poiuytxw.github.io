document.addEventListener("DOMContentLoaded", () => {
  const links = Array.from(document.querySelectorAll("[data-about-track-link]"));
  const sections = Array.from(document.querySelectorAll("[data-about-track-section]"));

  if (!links.length || !sections.length) return;

  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) setActive(visible.target.id);
    },
    {
      rootMargin: "-18% 0px -62% 0px",
      threshold: [0.05, 0.2, 0.45, 0.7],
    }
  );

  sections.forEach((section) => observer.observe(section));
  setActive(sections[0].id);
});
