/**
 * Raja Studio — Premium Cinematic Interactions
 */
(function () {
  "use strict";

  const WHATSAPP_NUMBER = "919876543210";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Loader: camera shutter ---- */
  function initLoader() {
    document.body.classList.add("loading");
    const loader = document.getElementById("loader");
    const blades = loader?.querySelectorAll(".loader__blade");

    if (!loader || prefersReducedMotion) {
      loader?.classList.add("hidden");
      document.body.classList.remove("loading");
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        loader.classList.add("hidden");
        document.body.classList.remove("loading");
        initHeroEntrance();
      },
    });

    tl.from(".loader__brand", { opacity: 0, y: 20, duration: 0.6, ease: "power2.out" })
      .from(".loader__tagline", { opacity: 0, duration: 0.4 }, "-=0.2")
      .to(blades, {
        scaleY: 0,
        transformOrigin: "center top",
        stagger: 0.06,
        duration: 0.5,
        ease: "power3.inOut",
      }, "+=0.8")
      .to(loader, { opacity: 0, duration: 0.5 }, "-=0.2");
  }

  /* ---- Hero entrance ---- */
  function initHeroEntrance() {
    gsap.to(".hero .reveal-up", {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",
      delay: 0.2,
    });
  }

  /* ---- Navbar scroll ---- */
  function initNavbar() {
    const navbar = document.getElementById("navbar");
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");

    ScrollTrigger.create({
      start: "top -100",
      onUpdate: (self) => {
        navbar.classList.toggle("scrolled", self.scroll() > 60);
      },
    });

    toggle?.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });

    links?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle?.setAttribute("aria-expanded", "false");
      });
    });

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const id = anchor.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        gsap.to(window, {
          duration: 1.2,
          scrollTo: { y: target, offsetY: 80 },
          ease: "power3.inOut",
        });
      });
    });
  }

  /* ---- Scroll reveals ---- */
  function initScrollReveals() {
    const revealUp = document.querySelectorAll(".reveal-up:not(.hero .reveal-up)");
    revealUp.forEach((el) => {
      gsap.set(el, { opacity: 0, y: 50 });
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        onEnter: () => {
          const delay = (el.dataset.delay || 0) * 0.1;
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay,
            ease: "power3.out",
          });
        },
        once: true,
      });
    });

    document.querySelectorAll(".reveal-left").forEach((el) => {
      gsap.set(el, { opacity: 0, x: -60 });
      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        onEnter: () => gsap.to(el, { opacity: 1, x: 0, duration: 1, ease: "power3.out" }),
        once: true,
      });
    });

    document.querySelectorAll(".reveal-right").forEach((el) => {
      gsap.set(el, { opacity: 0, x: 60 });
      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        onEnter: () => gsap.to(el, { opacity: 1, x: 0, duration: 1, ease: "power3.out" }),
        once: true,
      });
    });
  }

  /* ---- Hero parallax ---- */
  function initHeroParallax() {
    if (prefersReducedMotion) return;
    const video = document.querySelector(".hero__video");
    const content = document.querySelector(".hero__content");

    gsap.to(video, {
      yPercent: 25,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.to(content, {
      y: 80,
      opacity: 0.3,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "60% top",
        scrub: true,
      },
    });
  }

  /* ---- Animated counters ---- */
  function initCounters() {
    document.querySelectorAll(".stat__num").forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: target,
            duration: 2,
            ease: "power2.out",
            onUpdate: function () {
              el.textContent = Math.floor(this.targets()[0].val).toLocaleString() + (target >= 100 ? "+" : "");
            },
          });
        },
        once: true,
      });
    });
  }

  /* ---- Gallery duplicate for infinite scroll ---- */
  function initGallerySlider() {
    const track = document.getElementById("gallery-track");
    if (!track) return;
    const clone = track.innerHTML;
    track.innerHTML += clone;
  }

  /* ---- Testimonial slider ---- */
  function initTestimonials() {
    const track = document.querySelector(".testimonials__track");
    const slides = track?.querySelectorAll(".testimonial");
    const dotsContainer = document.getElementById("testimonial-dots");
    if (!track || !slides?.length || !dotsContainer) return;

    let index = 0;
    const total = slides.length;

    slides.forEach((_, i) => {
      const btn = document.createElement("button");
      btn.setAttribute("aria-label", `Slide ${i + 1}`);
      if (i === 0) btn.classList.add("active");
      btn.addEventListener("click", () => goTo(i));
      dotsContainer.appendChild(btn);
    });

    const dots = dotsContainer.querySelectorAll("button");

    function goTo(i) {
      index = i;
      gsap.to(track, { x: `-${index * 100}%`, duration: 0.6, ease: "power3.inOut" });
      dots.forEach((d, j) => d.classList.toggle("active", j === index));
    }

    setInterval(() => goTo((index + 1) % total), 6000);
  }

  /* ---- Cursor glow ---- */
  function initCursorGlow() {
    const glow = document.getElementById("cursor-glow");
    if (!glow || prefersReducedMotion || window.innerWidth < 769) return;

    let x = 0, y = 0;
    let cx = 0, cy = 0;

    document.addEventListener("mousemove", (e) => {
      x = e.clientX;
      y = e.clientY;
    });

    gsap.ticker.add(() => {
      cx += (x - cx) * 0.12;
      cy += (y - cy) * 0.12;
      glow.style.left = cx + "px";
      glow.style.top = cy + "px";
    });
  }

  /* ---- Booking form → WhatsApp ---- */
  function initBookingForm() {
    const form = document.getElementById("booking-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get("name");
      const phone = data.get("phone");
      const email = data.get("email");
      const service = data.get("service");
      const date = data.get("date");
      const location = data.get("location");
      const message = data.get("message");

      const text = encodeURIComponent(
        `*Raja Studio — Booking Request*\n\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email}\n` +
        `Service: ${service}\n` +
        `Date: ${date}\n` +
        `Location: ${location || "—"}\n` +
        `Message: ${message || "—"}`
      );

      form.classList.add("success");
      const btn = form.querySelector('button[type="submit"] span');
      const original = btn.textContent;
      btn.textContent = "Redirecting to WhatsApp…";

      setTimeout(() => {
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
        btn.textContent = original;
        form.reset();
        form.classList.remove("success");
      }, 800);
    });
  }

  /* ---- Newsletter ---- */
  function initNewsletter() {
    document.getElementById("newsletter-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = e.target.querySelector("input");
      alert(`Thank you! We'll send inspiration to ${input.value}`);
      input.value = "";
    });
  }

  /* ---- Service card hover tilt ---- */
  function initCardTilt() {
    if (prefersReducedMotion || window.innerWidth < 769) return;

    document.querySelectorAll(".service-card, .pricing-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, {
          rotateY: x * 6,
          rotateX: -y * 6,
          transformPerspective: 800,
          duration: 0.3,
        });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.5 });
      });
    });
  }

  /* ---- Year ---- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---- Init hero hidden state ---- */
  gsap.set(".hero .reveal-up", { opacity: 0, y: 40 });

  /* ---- Boot ---- */
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initNavbar();
    initScrollReveals();
    initHeroParallax();
    initCounters();
    initGallerySlider();
    initTestimonials();
    initCursorGlow();
    initBookingForm();
    initNewsletter();
    initCardTilt();

    if (prefersReducedMotion) {
      document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right").forEach((el) => {
        gsap.set(el, { opacity: 1, x: 0, y: 0 });
      });
      document.getElementById("loader")?.classList.add("hidden");
      document.body.classList.remove("loading");
    }
  });
})();
