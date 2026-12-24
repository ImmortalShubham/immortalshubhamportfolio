/* Shubham Kumar - portfolio interactions */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Nav: scrolled style + mobile menu ---------- */
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  const onScrollNav = () => {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 24);
    if (window.scrollY < 260) {
      document.querySelectorAll('.nav-links > a.active').forEach((a) => a.classList.remove("active"));
    }
  };
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Scroll progress bar ---------- */
  const progressBar = document.getElementById("progressBar");
  const onScrollProgress = () => {
    if (!progressBar) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    progressBar.style.width = pct.toFixed(2) + "%";
  };
  onScrollProgress();
  window.addEventListener("scroll", onScrollProgress, { passive: true });
  window.addEventListener("resize", onScrollProgress);

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Active nav link ---------- */
  const sections = document.querySelectorAll("main section[id]");
  const linkMap = new Map();
  document.querySelectorAll('.nav-links > a[href^="#"]:not(.btn)').forEach((a) => {
    linkMap.set(a.getAttribute("href").slice(1), a);
  });

  if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = linkMap.get(entry.target.id);
          if (!link) return;
          if (entry.isIntersecting) {
            linkMap.forEach((l) => l.classList.remove("active"));
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => activeObserver.observe(s));
  }

  /* ---------- Typing effect ---------- */
  const typedEl = document.getElementById("typed");
  const phrases = [
    "Data Science Student",
    "Machine Learning Enthusiast",
    "Python Developer",
    "Data Analytics Explorer",
  ];
  if (typedEl) {
    if (reduceMotion) {
      typedEl.textContent = phrases[0];
    } else {
      let phraseIdx = 0;
      let charIdx = 0;
      let deleting = false;

      const tick = () => {
        const full = phrases[phraseIdx];
        if (!deleting) {
          charIdx++;
          typedEl.textContent = full.slice(0, charIdx);
          if (charIdx === full.length) {
            deleting = true;
            setTimeout(tick, 1600);
            return;
          }
          setTimeout(tick, 70 + Math.random() * 40);
        } else {
          charIdx--;
          typedEl.textContent = full.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            setTimeout(tick, 300);
            return;
          }
          setTimeout(tick, 35);
        }
      };
      setTimeout(tick, 500);
    }
  }

  /* ---------- Count-up numbers ---------- */
  const counters = document.querySelectorAll(".count");
  const runCounter = (el) => {
    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    if (reduceMotion) {
      el.textContent = target.toFixed(decimals);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => countObserver.observe(c));
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- Hero card tilt + banner parallax (mouse) ---------- */
  const tiltCard = document.getElementById("tiltCard");
  const bannerFrame = document.getElementById("bannerFrame");

  if (tiltCard && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
    const strength = 8;
    window.addEventListener("mousemove", (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const rx = ((e.clientY - cy) / cy) * -strength;
      const ry = ((e.clientX - cx) / cx) * strength;
      tiltCard.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    window.addEventListener("mouseleave", () => {
      tiltCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    });
  }

  if (bannerFrame && !reduceMotion) {
    window.addEventListener("scroll", () => {
      const y = Math.min(window.scrollY, 900);
      bannerFrame.style.transform = `translateY(${(-y * 0.04).toFixed(1)}px)`;
    }, { passive: true });
  }

  /* ---------- Extra: gentle pulse on primary buttons ---------- */
  document.querySelectorAll(".btn-primary").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (reduceMotion) return;
      btn.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(0.96)" },
          { transform: "scale(1)" },
        ],
        { duration: 220, easing: "ease-out" }
      );
    });
  });
})();
