// =======================
// Scroll-reveal + carousel swipe animations (anime.js)
// Skips entirely if anime.js failed to load or the user prefers reduced motion.
// =======================
(() => {
  const html = document.documentElement;

  if (typeof anime === "undefined" || !html.classList.contains("js-anime")) {
    html.classList.remove("js-anime");
    return;
  }

  const EASE = "easeOutQuad";
  const DURATION = 700;

  const revealOne = (el) => {
    anime({
      targets: el,
      opacity: [0, 1],
      translateY: [24, 0],
      duration: DURATION,
      easing: EASE,
    });
  };

  const revealGroup = (children) => {
    anime({
      targets: children,
      opacity: [0, 1],
      translateY: [24, 0],
      duration: DURATION,
      delay: anime.stagger(90),
      easing: EASE,
    });
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.revealGroup) {
          revealGroup([...el.children]);
        } else {
          revealOne(el);
        }
        obs.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  const singleSelectors = [
    "#about .upper__part",
    "#work-stages .carousel__heading",
    "#projects .carousel__heading",
    "#services .carousel__heading",
    ".services .container-content",
    "#contact .upper__part",
    ".contact__us .contact__wrapper",
  ];

  const groupSelectors = [".features__stacker", ".stages__wrapper", ".projects__grid"];

  singleSelectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => observer.observe(el));
  });

  groupSelectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      el.dataset.revealGroup = "true";
      observer.observe(el);
    });
  });

  // =======================
  // Coverflow swipe effect for the "Arten der Reinigung" carousel
  // Cards nearer the carousel's center scale up and stay fully opaque;
  // cards further away shrink and fade as the user swipes/drags/arrows through.
  // =======================
  const carousel = document.querySelector("#services .carousel");
  if (carousel) {
    const updateCoverflow = () => {
      const cards = carousel.querySelectorAll(".card");
      const carouselRect = carousel.getBoundingClientRect();
      const center = carouselRect.left + carouselRect.width / 2;

      cards.forEach((card) => {
        const cardRect = card.getBoundingClientRect();
        const cardCenter = cardRect.left + cardRect.width / 2;
        const distance = Math.abs(center - cardCenter);
        const ratio = Math.min(distance / (carouselRect.width / 2), 1);

        anime.set(card, {
          scale: 1 - ratio * 0.12,
          opacity: 1 - ratio * 0.4,
        });
      });
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateCoverflow();
        ticking = false;
      });
    };

    carousel.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onScroll);
    updateCoverflow();
  }
})();
