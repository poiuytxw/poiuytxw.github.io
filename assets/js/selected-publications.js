document.addEventListener("DOMContentLoaded", () => {
  const sliders = document.querySelectorAll("[data-selected-publications-slider]");

  sliders.forEach((slider) => {
    const track = slider.querySelector("ol.bibliography");
    const slides = track ? Array.from(track.querySelectorAll(":scope > li")) : [];
    const prev = slider.querySelector("[data-selected-publications-prev]");
    const next = slider.querySelector("[data-selected-publications-next]");
    const dots = slider.querySelector("[data-selected-publications-dots]");

    if (!track || !prev || !next || !dots || slides.length === 0) return;

    let activeIndex = 0;

    const getSlideStep = () => {
      if (slides.length < 2) return track.clientWidth;
      return slides[1].offsetLeft - slides[0].offsetLeft;
    };

    const scrollToSlide = (index) => {
      const nextIndex = Math.max(0, Math.min(index, slides.length - 1));
      track.scrollTo({ left: slides[nextIndex].offsetLeft, behavior: "smooth" });
    };

    const setActive = (index) => {
      activeIndex = Math.max(0, Math.min(index, slides.length - 1));
      prev.disabled = activeIndex === 0;
      next.disabled = activeIndex === slides.length - 1;
      Array.from(dots.children).forEach((dot, dotIndex) => {
        dot.setAttribute("aria-current", dotIndex === activeIndex ? "true" : "false");
      });
    };

    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "selected-publications-slider__dot";
      dot.setAttribute("aria-label", `Go to selected publication ${index + 1}`);
      dot.addEventListener("click", () => scrollToSlide(index));
      dots.appendChild(dot);
    });

    prev.addEventListener("click", () => scrollToSlide(activeIndex - 1));
    next.addEventListener("click", () => scrollToSlide(activeIndex + 1));

    track.addEventListener("scroll", () => {
      window.requestAnimationFrame(() => {
        const step = getSlideStep();
        if (step <= 0) return;
        setActive(Math.round(track.scrollLeft / step));
      });
    });

    window.addEventListener("resize", () => scrollToSlide(activeIndex));
    setActive(0);
  });
});
