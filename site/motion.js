const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.14 });

  const elements = document.querySelectorAll(
    "main h2, .island-map, .hobby-shrine, .timeline-list > li, " +
    ".origin-portrait, .hospitality-story img, .service-visual, " +
    ".support-topic, .achievement"
  );
  elements.forEach((element) => observer.observe(element));
}
