// =======================
// Projekte gallery: paginated 3x2 grid carousel with dot navigation + swipe
// =======================
(() => {
  const carousel = document.querySelector(".projects__carousel");
  if (!carousel) return;

  const track = carousel.querySelector(".projects__track");
  const dotsContainer = carousel.querySelector(".projects__dots");
  const pages = [...track.children];

  if (pages.length <= 1) return;

  let current = 0;

  pages.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "projects__dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Seite ${i + 1}`);
    dot.addEventListener("click", () => goTo(i));
    dotsContainer.appendChild(dot);
  });
  const dots = [...dotsContainer.children];

  const setPosition = (index) => {
    const x = -index * 100;
    if (typeof anime !== "undefined") {
      anime({ targets: track, translateX: `${x}%`, duration: 500, easing: "easeInOutQuad" });
    } else {
      track.style.transform = `translateX(${x}%)`;
    }
  };

  const goTo = (index) => {
    current = Math.max(0, Math.min(index, pages.length - 1));
    setPosition(current);
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  };

  // Drag / swipe support
  let dragging = false;
  let startX = 0;
  let deltaX = 0;

  const dragStart = (e) => {
    dragging = true;
    deltaX = 0;
    track.classList.add("dragging");
    startX = e.touches ? e.touches[0].clientX : e.clientX;
    if (typeof anime !== "undefined") anime.remove(track);
    if (!e.touches) e.preventDefault();
  };

  const dragMove = (e) => {
    if (!dragging) return;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    deltaX = x - startX;
    const basePercent = -current * 100;
    const dragPercent = (deltaX / track.offsetWidth) * 100;
    track.style.transform = `translateX(${basePercent + dragPercent}%)`;
  };

  const dragEnd = () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove("dragging");
    const threshold = track.offsetWidth * 0.15;
    if (deltaX < -threshold && current < pages.length - 1) goTo(current + 1);
    else if (deltaX > threshold && current > 0) goTo(current - 1);
    else goTo(current);
  };

  track.addEventListener("mousedown", dragStart);
  track.addEventListener("mousemove", dragMove);
  window.addEventListener("mouseup", dragEnd);

  track.addEventListener("touchstart", dragStart, { passive: true });
  track.addEventListener("touchmove", dragMove, { passive: true });
  track.addEventListener("touchend", dragEnd);

  goTo(0);
})();
