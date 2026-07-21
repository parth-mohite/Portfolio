/**
 * Parth Satish Mohite - Premium Portfolio Script
 * Dynamic UX interactions, responsive mechanics, and luxury animations.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Select DOM Elements
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const scrollProgressBar = document.getElementById("scrollProgressBar");
  const backToTop = document.getElementById("backToTop");
  const revealEls = document.querySelectorAll(".reveal:not(.projects-grid .reveal):not(.services-grid .reveal)");
  const navLinks = document.querySelectorAll(".nav-link[href^='#']");
  const contactForm = document.getElementById("contactForm");
  const heroPortrait = document.getElementById("heroPortrait");

  // ==========================================
  // 1. Scroll State Management
  // ==========================================
  const setScrollState = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    // Update progress bar
    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${progress}%`;
    }

    // Toggle scroll headers
    if (header) {
      if (scrollTop > 30) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }

    // Toggle Back To Top button visibility
    if (backToTop) {
      if (scrollTop > 450) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    }
  };

  // Add scroll listener with high performance passive flags
  window.addEventListener("scroll", setScrollState, { passive: true });
  window.addEventListener("resize", setScrollState);
  setScrollState(); // Initialize immediately on page load

  // ==========================================
  // 2. Intersection Observer (Scroll Reveals)
  // ==========================================
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          // Once visible, stop observing to conserve memory
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { 
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px" 
    }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // ==========================================
  // 2b. Staggered Grid Reveal Observer
  // ==========================================
  const gridRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll(".reveal");
          cards.forEach((card, index) => {
            // Apply a staggered transition delay
            card.style.transitionDelay = `${index * 130}ms`;
            card.classList.add("is-visible");
          });
          // Once the grid is revealed, stop observing
          gridRevealObserver.unobserve(entry.target);
        }
      });
    },
    { 
      threshold: 0.08,
      rootMargin: "0px 0px -40px 0px" 
    }
  );

  const gridsToObserve = document.querySelectorAll(".projects-grid, .services-grid");
  gridsToObserve.forEach((grid) => {
    if (grid) gridRevealObserver.observe(grid);
  });

  // ==========================================
  // 3. Navigation Highlight (Section Tracker)
  // ==========================================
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
    { 
      threshold: 0.38, 
      rootMargin: "-12% 0px -45% 0px" 
    }
  );

  ["about", "skills", "projects", "education", "services", "contact"].forEach((sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) activeSectionObserver.observe(section);
  });

  // ==========================================
  // 4. Smooth Anchor Scrolling with Offsets
  // ==========================================
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();

        // Close mobile drawer if open
        if (navMenu && navMenu.classList.contains("open")) {
          navMenu.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.setAttribute("aria-label", "Open menu");
        }

        const offset = 100; // Account for floating dock layout spacing
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        
        window.scrollTo({ 
          top: top, 
          behavior: "smooth" 
        });
      }
    });
  });

  // Back to top click action
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ 
        top: 0, 
        behavior: "smooth" 
      });
    });
  }

  // ==========================================
  // 5. Responsive Mobile menu
  // ==========================================
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.classList.toggle("open-active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    // Close menu when clicking outside of nav container
    document.addEventListener("click", (e) => {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove("open");
        navToggle.classList.remove("open-active");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  // ==========================================
  // 6. Interactive "Apple-Style" Card Tilt, Shine & 3D Parallax Depth
  // ==========================================
  if (heroPortrait) {
    const cardInner = heroPortrait.querySelector(".portrait-card__inner");
    const cardShine = heroPortrait.querySelector(".portrait-card__shine");
    const profilePhoto = heroPortrait.querySelector(".profile-photo");
    const cardMeta = heroPortrait.querySelector(".portrait-card__meta");

    if (cardInner && cardShine) {
      heroPortrait.addEventListener("mousemove", (e) => {
        const rect = heroPortrait.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within card
        const y = e.clientY - rect.top;  // y position within card
        
        // Calculate relative coordinate factors (from -0.5 to 0.5)
        const px = (x / rect.width) - 0.5;
        const py = (y / rect.height) - 0.5;

        // Map relative positions to tilt rotations (max 12 degrees)
        const tiltX = (py * -12).toFixed(2);
        const tiltY = (px * 12).toFixed(2);

        // Apply 3D elastic translation & rotation values to the card container
        cardInner.style.transform = `translateY(-6px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        
        // Multi-layer 3D Parallax: Shift the foreground photo slightly opposite to tilt,
        // and foreground metadata text in a slight offset to create real physical depth.
        if (profilePhoto) {
          const shiftX = (px * -16).toFixed(2);
          const shiftY = (py * -16).toFixed(2);
          profilePhoto.style.transform = `scale(1.08) translate(${shiftX}px, ${shiftY}px)`;
        }
        
        if (cardMeta) {
          const metaShiftX = (px * 8).toFixed(2);
          const metaShiftY = (py * 8).toFixed(2);
          cardMeta.style.transform = `translate(${metaShiftX}px, ${metaShiftY}px)`;
        }

        // Dynamic glare coordinate reflection map
        const shineX = (x / rect.width) * 100;
        const shineY = (y / rect.height) * 100;
        cardShine.style.transform = `translate(-50%, -50%) rotate(25deg)`;
        cardShine.style.background = `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 65%)`;
      });

      heroPortrait.addEventListener("mouseleave", () => {
        // Return smoothly to base position when pointer leaves
        cardInner.style.transform = "translateY(0px) rotateX(0deg) rotateY(0deg)";
        cardInner.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
        
        if (profilePhoto) {
          profilePhoto.style.transform = "scale(1) translate(0px, 0px)";
          profilePhoto.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
        }

        if (cardMeta) {
          cardMeta.style.transform = "translate(0px, 0px)";
          cardMeta.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
        }

        // Reset shine coordinates
        cardShine.style.background = "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 50%)";
      });

      heroPortrait.addEventListener("mouseenter", () => {
        // Remove animation delay to prevent visual snapping
        cardInner.style.transition = "none";
        if (profilePhoto) profilePhoto.style.transition = "none";
        if (cardMeta) cardMeta.style.transition = "none";
      });
    }
  }

  // ==========================================
  // 7. EmailJS contact integration
  // ==========================================
  // Initialize with public credentials
  if (window.emailjs) {
    emailjs.init({
      publicKey: "bQ6KUUJgODpDoNJxQ",
    });

    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const submitBtn = contactForm.querySelector("button[type='submit']");
        const originalTextSpan = submitBtn.querySelector("span");
        const originalText = originalTextSpan ? originalTextSpan.textContent : "Send Message";

        // Set pending UI state
        if (originalTextSpan) originalTextSpan.textContent = "Sending message...";
        submitBtn.disabled = true;
        submitBtn.style.opacity = "0.75";

        emailjs.sendForm(
          "service_h7jkmpg",
          "template_hu564a3",
          contactForm
        )
        .then(() => {
          // Success Feedback
          if (originalTextSpan) originalTextSpan.textContent = "✓ Message Sent Successfully";
          submitBtn.classList.add("btn-success");
          submitBtn.style.background = "#9F835A";
          contactForm.reset();

          setTimeout(() => {
            if (originalTextSpan) originalTextSpan.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = "1";
            submitBtn.style.background = "";
            submitBtn.classList.remove("btn-success");
          }, 3200);
        })
        .catch((error) => {
          console.error("EmailJS Error:", error);
          if (originalTextSpan) originalTextSpan.textContent = "⚠ Delivery Failed. Retry";
          submitBtn.disabled = false;
          submitBtn.style.opacity = "1";
          
          setTimeout(() => {
            if (originalTextSpan) originalTextSpan.textContent = originalText;
          }, 4000);
        });
      });
    }
  }

  // ==========================================
  // 8. Custom Minimalist Trailing Cursor (LERP-based)
  // ==========================================
  const customCursor = document.getElementById("customCursor");
  
  if (customCursor && window.matchMedia("(pointer: fine)").matches) {
    const dot = customCursor.querySelector(".custom-cursor__dot");
    const ring = customCursor.querySelector(".custom-cursor__ring");
    
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    
    let dotX = mouseX;
    let dotY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;
    
    // Set initial offscreen state with transition for clean entry
    customCursor.style.opacity = "0";
    customCursor.style.transition = "opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1)";

    let hasMoved = false;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (!hasMoved) {
        hasMoved = true;
        customCursor.style.opacity = "1";
        dotX = mouseX;
        dotY = mouseY;
        ringX = mouseX;
        ringY = mouseY;
      }
    });

    // Smoothly fade out when cursor leaves the window bounds
    document.addEventListener("mouseleave", () => {
      customCursor.style.opacity = "0";
    });
    
    document.addEventListener("mouseenter", () => {
      customCursor.style.opacity = "1";
    });

    // Linear interpolation function
    const lerp = (start, end, factor) => start + (end - start) * factor;

    const animateCursor = () => {
      if (hasMoved) {
        // High responsive lerp for precise center dot
        dotX = lerp(dotX, mouseX, 0.28);
        dotY = lerp(dotY, mouseY, 0.28);
        
        // Elastic smooth lagging lerp for luxury trailing ring
        ringX = lerp(ringX, mouseX, 0.095);
        ringY = lerp(ringY, mouseY, 0.095);

        if (dot) {
          dot.style.left = `${dotX}px`;
          dot.style.top = `${dotY}px`;
        }
        if (ring) {
          ring.style.left = `${ringX}px`;
          ring.style.top = `${ringY}px`;
        }
      }
      requestAnimationFrame(animateCursor);
    };
    
    // Begin high frame-rate animation loop
    requestAnimationFrame(animateCursor);

    // Event delegation for highly robust, performant interactive hover states
    document.addEventListener("mouseover", (e) => {
      const target = e.target;
      if (target && typeof target.closest === "function") {
        if (target.closest("a, button, input, textarea, select, .site-header .brand, .portrait-card, .timeline-card, .skill-card, [role='button'], .back-to-top")) {
          customCursor.classList.add("is-hovering");
        }
      }
    });

    document.addEventListener("mouseout", (e) => {
      const target = e.target;
      if (target && typeof target.closest === "function") {
        if (target.closest("a, button, input, textarea, select, .site-header .brand, .portrait-card, .timeline-card, .skill-card, [role='button'], .back-to-top")) {
          customCursor.classList.remove("is-hovering");
        }
      }
    });

    // Click active squeeze states
    window.addEventListener("mousedown", () => {
      customCursor.classList.add("is-active");
    });
    
    window.addEventListener("mouseup", () => {
      customCursor.classList.remove("is-active");
    });
  }
});

