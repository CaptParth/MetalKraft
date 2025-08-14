gsap.registerPlugin(ScrollTrigger);

// Loading Animation
function createLoadingParticles() {
  const particlesContainer = document.querySelector(".loader-particles");
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.width = particle.style.height = Math.random() * 4 + 2 + "px";
    particle.style.animationDelay = Math.random() * 6 + "s";
    particlesContainer.appendChild(particle);
  }
}

// Hero Particles
function createHeroParticles() {
  const particlesContainer = document.querySelector(".hero-particles");
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.className = "hero-particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.width = particle.style.height = Math.random() * 3 + 1 + "px";
    particlesContainer.appendChild(particle);

    gsap.to(particle, {
      y: -100,
      x: Math.random() * 200 - 100,
      duration: Math.random() * 10 + 10,
      repeat: -1,
      ease: "none",
    });
  }
}

// Initialize
createLoadingParticles();
createHeroParticles();

// Loading Animation Timeline
const loadingTl = gsap.timeline();

loadingTl
  .to(".loader-logo", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power2.out",
  })
  .to(".loader-text", { opacity: 1, duration: 0.5 }, "-=0.5")
  .to(".loader-progress", {
    width: "100%",
    duration: 2,
    ease: "power2.inOut",
  })
  .to(".loader", {
    opacity: 0,
    duration: 0.5,
    onComplete: () => {
      document.querySelector(".loader").style.display = "none";
      initMainAnimations();
    },
  });

// Main Animations
function initMainAnimations() {
  // Header Animation
  gsap.to(".site-header", {
    y: 0,
    duration: 1,
    ease: "power2.out",
  });

  // Hero Content Animation
  gsap
    .timeline()
    .to(".hero-title", {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power2.out",
    })
    .to(
      ".hero-subtitle",
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      "-=0.8"
    )
    .to(
      ".hero-cta",
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.6"
    )
    .to(".scroll-indicator", { opacity: 1, duration: 0.5 }, "-=0.3");

  // Parallax Effects
  gsap.to(".hero-bg", {
    yPercent: -50,
    ease: "none",
    scrollTrigger: {
      trigger: "#page1",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });

  // Page 2 Animations
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".top-section",
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    })
    .to(".top-left-text", {
      opacity: 0.8,
      x: 0,
      duration: 1,
      ease: "power2.out",
    })
    .to(
      ".headline",
      { opacity: 1, scale: 1, duration: 1.2, ease: "back.out(1.7)" },
      "-=0.8"
    )
    .to(
      ".top-right-text",
      { opacity: 0.8, x: 0, duration: 1, ease: "power2.out" },
      "-=1"
    );

  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".bottom-section",
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    })
    .to(".usp-title", {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power2.out",
    })
    .to(
      ".usp-description",
      { opacity: 0.8, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.6"
    )
    .to(
      ".image-placeholder",
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1.2,
        ease: "back.out(1.7)",
      },
      "-=0.8"
    );

  // Scroll Progress
  gsap.to("#progress", {
    width: "100%",
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
    },
  });

  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        gsap.to(window, {
          duration: 1,
          scrollTo: target,
          ease: "power2.inOut",
        });
      }
    });
  });
}

// Mobile Menu Animation
let menu = document.getElementById("menu");
let menuBar = document.getElementById("menuBar");
let menuLinks = menuBar.querySelectorAll("a");
let closeMenu = document.getElementById("closeMenu");

let menuTl = gsap.timeline({ paused: true });

menuTl
  .set(menuBar, { right: "-100%", display: "flex" })
  .to(menuBar, { right: "0%", duration: 0.6, ease: "power4.out" })
  .to(
    menuLinks,
    {
      opacity: 1,
      x: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out",
    },
    "-=0.4"
  );

menu.addEventListener("click", (e) => {
  e.stopPropagation();
  menu.classList.add("active");
  menuTl.play();
  // Prevent body scroll when menu is open
  document.body.style.overflow = "hidden";
});

closeMenu.addEventListener("click", (e) => {
  e.stopPropagation();
  menu.classList.remove("active");
  menuTl.reverse();
  // Restore body scroll
  document.body.style.overflow = "auto";
});

// Close menu when clicking outside
menuBar.addEventListener("click", (e) => {
  if (e.target === menuBar) {
    menu.classList.remove("active");
    menuTl.reverse();
    document.body.style.overflow = "auto";
  }
});

menuTl.eventCallback("onReverseComplete", () => {
  gsap.set(menuBar, { display: "none" });
  document.body.style.overflow = "auto";
});

// Close menu when clicking on a link
menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
    menuTl.reverse();
  });
});

// Advanced Parallax Effects
function createAdvancedParallax() {
  // Hero background parallax
  gsap.to(".hero-bg", {
    yPercent: -30,
    ease: "none",
    scrollTrigger: {
      trigger: "#page1",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
  });

  // Hero particles parallax
  gsap.utils.toArray(".hero-particle").forEach((particle, i) => {
    gsap.to(particle, {
      yPercent: -50 * (1 + i * 0.1),
      ease: "none",
      scrollTrigger: {
        trigger: "#page1",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  });

  // Section 2 parallax elements
  gsap.to(".top-section", {
    yPercent: -20,
    ease: "none",
    scrollTrigger: {
      trigger: "#page2",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
  });
}

// Mouse movement parallax
function initMouseParallax() {
  document.addEventListener("mousemove", (e) => {
    const { clientX, clientY } = e;
    const xPos = clientX / window.innerWidth - 0.5;
    const yPos = clientY / window.innerHeight - 0.5;

    gsap.to(".hero-title", {
      x: xPos * 20,
      y: yPos * 20,
      duration: 0.5,
      ease: "power2.out",
    });

    gsap.to(".hero-particles", {
      x: xPos * 10,
      y: yPos * 10,
      duration: 0.8,
      ease: "power2.out",
    });

    gsap.to(".image-placeholder", {
      rotationY: xPos * 15,
      rotationX: -yPos * 15,
      duration: 0.5,
      ease: "power2.out",
    });
  });
}

// Text reveal animation
function createTextReveal() {
  const textElements = document.querySelectorAll(
    ".top-left-text, .top-right-text, .usp-description"
  );

  textElements.forEach((element) => {
    const text = element.textContent;
    element.innerHTML = "";

    text.split(" ").forEach((word, i) => {
      const span = document.createElement("span");
      span.textContent = word + " ";
      span.style.display = "inline-block";
      span.style.opacity = "0";
      span.style.transform = "translateY(20px)";
      element.appendChild(span);
    });
  });

  // Animate words on scroll
  textElements.forEach((element) => {
    const words = element.querySelectorAll("span");

    gsap
      .timeline({
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      })
      .to(words, {
        opacity: 1,
        y: 0,
        duration: 0.06,
        stagger: 0.005,
        ease: "power2.out",
      });
  });
}

// Magnetic buttons effect
function initMagneticButtons() {
  const buttons = document.querySelectorAll(
    ".hero-cta, .cta-quote, .image-placeholder"
  );

  buttons.forEach((button) => {
    button.addEventListener("mouseenter", () => {
      gsap.to(button, {
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    button.addEventListener("mouseleave", () => {
      gsap.to(button, {
        scale: 1,
        x: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    button.addEventListener("mousemove", (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(button, {
        x: x * 0.2,
        y: y * 0.2,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });
}

// Floating animation for elements
function initFloatingElements() {
  gsap.to(".logo", {
    y: -5,
    duration: 2,
    ease: "power2.inOut",
    yoyo: true,
    repeat: -1,
  });

  gsap.to(".image-placeholder", {
    y: -10,
    duration: 3,
    ease: "power2.inOut",
    yoyo: true,
    repeat: -1,
  });
}

// Initialize all advanced effects after loading
function initAdvancedEffects() {
  createAdvancedParallax();
  initMouseParallax();
  createTextReveal();
  initMagneticButtons();
  initFloatingElements();
}

// Call advanced effects after main animations
setTimeout(() => {
  initAdvancedEffects();
}, 100);

// Resize handler
window.addEventListener("resize", () => {
  ScrollTrigger.refresh();
});

// Smooth scroll behavior enhancement
const lenis = {
  lerp: 0.1,
  smooth: true,
};

// Custom cursor (optional enhancement)
function initCustomCursor() {
  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  cursor.style.cssText = `
                position: fixed;
                width: 20px;
                height: 20px;
                background: var(--accent);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                opacity: 0;
                transform: translate(-50%, -50%);
                transition: opacity 0.3s ease, transform 0.1s ease;
            `;
  document.body.appendChild(cursor);

  document.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
      ease: "none",
    });
  });

  document.addEventListener("mouseenter", () => {
    gsap.to(cursor, { opacity: 0.7, scale: 1, duration: 0.3 });
  });

  document.addEventListener("mouseleave", () => {
    gsap.to(cursor, { opacity: 0, scale: 0, duration: 0.3 });
  });

  // Scale cursor on interactive elements
  const interactiveElements = document.querySelectorAll(
    "a, button, .image-placeholder"
  );
  interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      gsap.to(cursor, { scale: 2, duration: 0.3 });
    });

    el.addEventListener("mouseleave", () => {
      gsap.to(cursor, { scale: 1, duration: 0.3 });
    });
  });
}

// Initialize custom cursor on desktop only
if (window.innerWidth > 768) {
  initCustomCursor();
}

// Performance optimization
ScrollTrigger.config({
  autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
});
