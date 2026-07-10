// script.js

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const scrollProgressBar = document.getElementById("scrollProgressBar");
  const backToTop = document.getElementById("backToTop");
  const revealEls = document.querySelectorAll(".reveal");
  const navLinks = document.querySelectorAll(".nav-link[href^='#']");
  const counters = document.querySelectorAll("[data-count]");
  const contactForm = document.getElementById("contactForm");

  const setScrollState = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgressBar) scrollProgressBar.style.width = `${progress}%`;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 24);
    if (backToTop) backToTop.classList.toggle("show", scrollTop > 500);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => observer.observe(el));

  const activeSectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", isActive);
        });
      });
    },
    { threshold: 0.5, rootMargin: "-10% 0px -40% 0px" }
  );

  ["about", "skills", "projects", "education", "services", "contact"].forEach((sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) activeSectionObserver.observe(section);
  });

  const animateCount = (el) => {
    const target = Number(el.dataset.count || 0);
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toString();
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toString();
    };

    requestAnimationFrame(tick);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.7 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navMenu.addEventListener("click", (e) => {
      if (e.target.matches("a")) {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset + 1;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

// ===== EmailJS Contact Form =====
emailjs.init({
  publicKey: "bQ6KUUJgODpDoNJxQ",
});

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const button = contactForm.querySelector("button[type='submit']");
    const originalText = button.textContent;

    button.textContent = "Sending...";
    button.disabled = true;

    emailjs.sendForm(
      "service_h7jkmpg",
      "template_hu564a3",
      contactForm
    )
    .then(() => {
      button.textContent = "✓ Message Sent";
      contactForm.reset();

      setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
      }, 2000);
    })
    .catch((error) => {
      console.error("EmailJS:", error);

      alert("Failed to send message. Please try again.");

      button.textContent = originalText;
      button.disabled = false;
    });
  });
}

  window.addEventListener("scroll", setScrollState, { passive: true });
  window.addEventListener("resize", setScrollState);
  setScrollState();
});

emailjs.init("bQ6KUUJgODpDoNJxQ");

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_h7jkmpg",
        "template_hu564a3",
        this
    ).then(() => {
        alert("Message sent successfully!");
        form.reset();
    }).catch((error) => {
        alert("Failed to send message.");
        console.error(error);
    });
});