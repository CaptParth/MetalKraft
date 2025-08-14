// Register
gsap.registerPlugin(ScrollTrigger);

// Initialize Locomotive Scroll
const loco = new LocomotiveScroll({
  el: document.querySelector("[data-scroll-container]"),
  smooth: true,
  lerp: 0.12,
  smartphone: { smooth: true },
  tablet: { smooth: true },
});

// Tell ScrollTrigger to use locomotive scroll's scroll position
ScrollTrigger.scrollerProxy("[data-scroll-container]", {
  scrollTop(value) {
    return arguments.length
      ? loco.scrollTo(value, { duration: 0, disableLerp: true })
      : loco.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return { left: 0, top: 0, width: innerWidth, height: innerHeight };
  },
  // Locomotive uses transform on container, so we must use pinType='transform'
  pinType: document.querySelector("[data-scroll-container]").style.transform
    ? "transform"
    : "fixed",
});

loco.on("scroll", ScrollTrigger.update);

// Progress bar - react to loco's scroll
const progressBar = document.getElementById("progress");
loco.on("scroll", (args) => {
  const limit = args.limit
    ? args.limit.y
    : document.body.scrollHeight - innerHeight;
  const pct = limit ? (args.scroll.y / limit) * 100 : 0;
  progressBar.style.width = pct + "%";
});

// Intro animations
gsap.from(".brand", {
  y: -20,
  autoAlpha: 0,
  duration: 0.8,
  ease: "power3.out",
});
gsap.from(".hero-title", {
  y: 30,
  autoAlpha: 0,
  duration: 1,
  ease: "power3.out",
  delay: 0.2,
});
gsap.from(".lead", {
  y: 14,
  autoAlpha: 0,
  duration: 0.9,
  ease: "power3.out",
  delay: 0.35,
});
gsap.from(".hero-media img", {
  scale: 1.08,
  autoAlpha: 0,
  duration: 1.2,
  ease: "power3.out",
  delay: 0.25,
});

// Reveal for sections (Intersection-like using ScrollTrigger)
document
  .querySelectorAll(".reveal, .section-slim, .work-card, .test-card")
  .forEach((el) => {
    gsap.from(el, {
      autoAlpha: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        scroller: "[data-scroll-container]",
        start: "top 80%",
      },
    });
  });

// Parallax subtle for elements with data-scroll-speed handled by loco; additional parallax effect via gsap for depth
gsap.utils.toArray(".hero-media").forEach((el) => {
  gsap.to(el, {
    yPercent: -6,
    ease: "none",
    scrollTrigger: {
      trigger: el,
      scroller: "[data-scroll-container]",
      scrub: 0.9,
      start: "top bottom",
      end: "bottom top",
    },
  });
});

// ----------------------------
// HORIZONTAL SIDED SCROLL (Services)
// ----------------------------
const servicesInner = document.getElementById("servicesInner");
const servicesWrap = document.querySelector(".services-pin-wrap");

// compute end based on inner width
function createHorizontal() {
  // width to translate = inner.scrollWidth - viewport width
  const totalScroll = servicesInner.scrollWidth - servicesWrap.clientWidth;
  if (totalScroll <= 0) return; // nothing to do on small screens

  gsap.to(servicesInner, {
    x: () => `-${totalScroll}px`,
    ease: "none",
    scrollTrigger: {
      trigger: servicesWrap,
      scroller: "[data-scroll-container]",
      scrub: 0.6,
      pin: true,
      start: "top top",
      end: () => `+=${servicesInner.scrollWidth}`, // create long scroll area
      invalidateOnRefresh: true,
    },
  });
}
createHorizontal();

// recompute on resize / refresh
ScrollTrigger.addEventListener("refreshInit", () => {
  /* placeholder */
});
window.addEventListener("resize", () => {
  ScrollTrigger.refresh();
});

// ----------------------------
// OUR WORK - modal open / close
// ----------------------------
const workCards = document.querySelectorAll(".work-card");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalImg = document.getElementById("modalImg");
const modalDesc = document.getElementById("modalDesc");
const modalClose = document.getElementById("modalClose");

workCards.forEach((card) => {
  // hover expand effect already via CSS; add small tilt animation on enter
  card.addEventListener("mouseenter", () =>
    gsap.to(card, { rotationX: 0.8, duration: 0.35 })
  );
  card.addEventListener("mouseleave", () =>
    gsap.to(card, { rotationX: 0, duration: 0.35 })
  );

  card.addEventListener("click", () => {
    const title = card.dataset.title || "Project";
    const desc = card.dataset.desc || "";
    const img = card.querySelector("img") ? card.querySelector("img").src : "";

    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalImg.src = img;

    modalBackdrop.style.display = "flex";
    gsap.fromTo(
      modalBackdrop,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.25 }
    );
    gsap.fromTo(
      "#modalCard",
      { y: 30, scale: 0.98, autoAlpha: 0 },
      {
        y: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 0.45,
        ease: "back.out(1.1)",
      }
    );
  });
});

function closeModal() {
  gsap.to("#modalCard", {
    y: 10,
    scale: 0.98,
    autoAlpha: 0,
    duration: 0.25,
    onComplete: () => {
      gsap.to(modalBackdrop, {
        autoAlpha: 0,
        duration: 0.18,
        onComplete: () => (modalBackdrop.style.display = "none"),
      });
    },
  });
}
modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

// nice small animation for testimonial cards
gsap.from(".test-card", {
  y: 18,
  autoAlpha: 0,
  stagger: 0.12,
  duration: 0.9,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".testimonials",
    scroller: "[data-scroll-container]",
    start: "top 85%",
  },
});

// refresh ScrollTrigger after locomotive init
ScrollTrigger.addEventListener("refresh", () => loco.update());
ScrollTrigger.refresh();

// set year
document
  .querySelectorAll("#year")
  .forEach((el) => (el.textContent = new Date().getFullYear()));
