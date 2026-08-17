/* ==========================================================================
   ARJUN PUNDIR - MAIN CONTROLLER & INTERACTIONS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initProjects();
  initCounters();
  initScrollSpy();
  initScrollReveals();
  initCopyActions();
  initContactForm();
  initResumeModal();
});

/* --------------------------------------------------------------------------
   1. NAVBAR & MOBILE MENU
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const mobileToggle = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      const icon = mobileToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
      }
    });

    // Close menu when clicking nav items
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        const icon = mobileToggle.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-times");
        }
      });
    });
  }
}

/* --------------------------------------------------------------------------
   2. PROJECTS SHOWCASE & FILTERING
   -------------------------------------------------------------------------- */
function initProjects() {
  const projectsContainer = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  if (!projectsContainer || typeof PORTFOLIO_DATA === "undefined") return;

  function renderProjects(filter = "all") {
    const list = PORTFOLIO_DATA.projects.filter((p) => {
      if (filter === "all") return true;
      if (filter === "ai-cloud") return p.category === "ai-cloud";
      if (filter === "fullstack") return p.category === "fullstack";
      if (filter === "mobile") return p.category === "mobile";
      return true;
    });

    projectsContainer.innerHTML = list
      .map(
        (project) => `
      <div class="project-card reveal" data-category="${project.category}">
        <div class="project-banner">
          <img src="${project.banner}" alt="${project.title}" class="project-banner-svg" loading="lazy" />
          <span class="project-tag-pill">${project.date}</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.tagline}</p>
          
          <ul class="project-bullets">
            ${project.highlights
              .slice(0, 2)
              .map(
                (h) => `
              <li class="project-bullet-item">
                <i class="fas fa-chevron-right"></i>
                <span>${h}</span>
              </li>
            `
              )
              .join("")}
          </ul>

          <div class="project-tech-stack">
            ${project.techStack
              .map((t) => `<span class="tech-badge">${t}</span>`)
              .join("")}
          </div>

          <div class="project-actions">
            <button class="btn btn-sm btn-primary view-project-btn" data-id="${project.id}">
              <i class="fas fa-layer-group"></i> Architecture &amp; Details
            </button>
            ${
              project.githubUrl
                ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="social-pill" title="View Source Code">
                    <i class="fab fa-github"></i>
                  </a>`
                : ""
            }
            ${
              project.liveUrl
                ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="social-pill" title="Live Preview">
                    <i class="fas fa-external-link-alt"></i>
                  </a>`
                : ""
            }
          </div>
        </div>
      </div>
    `
      )
      .join("");

    // Re-attach modal listeners
    document.querySelectorAll(".view-project-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        openProjectModal(id);
      });
    });

    initScrollReveals();
  }

  // Initial render
  renderProjects("all");

  // Filter button handlers
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filterValue = btn.getAttribute("data-filter");
      renderProjects(filterValue);
    });
  });
}

/* --------------------------------------------------------------------------
   3. PROJECT DETAIL MODAL
   -------------------------------------------------------------------------- */
function openProjectModal(projectId) {
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("project-modal-content");
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div style="margin-bottom: 1.5rem;">
      <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.5rem; flex-wrap: wrap;">
        <span class="status-badge" style="background: rgba(0, 242, 254, 0.1); color: var(--accent-cyan); border-color: rgba(0, 242, 254, 0.3);">
          <i class="fas fa-calendar-alt"></i> ${project.date}
        </span>
        <span class="edu-badge-tag">${project.categoryLabel}</span>
      </div>
      <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem;" class="gradient-text">${project.title}</h2>
      <p style="color: var(--text-secondary); font-size: 1.05rem;">${project.description}</p>
    </div>

    <div style="border-radius: var(--radius-lg); overflow: hidden; margin-bottom: 1.5rem; border: 1px solid var(--border-glass);">
      <img src="${project.banner}" alt="${project.title}" style="width: 100%; max-height: 320px; object-fit: cover;" />
    </div>

    <div style="margin-bottom: 1.5rem;">
      <h4 style="color: var(--accent-cyan); font-family: var(--font-mono); font-size: 0.9rem; text-transform: uppercase; margin-bottom: 0.75rem; letter-spacing: 0.05em;">
        Key Architectural Engineering Highlights
      </h4>
      <ul style="display: flex; flex-direction: column; gap: 0.75rem;">
        ${project.highlights
          .map(
            (h) => `
          <li style="display: flex; align-items: flex-start; gap: 0.75rem; color: var(--text-secondary); line-height: 1.6;">
            <i class="fas fa-check-circle" style="color: var(--accent-cyan); margin-top: 0.25rem;"></i>
            <span>${h}</span>
          </li>
        `
          )
          .join("")}
      </ul>
    </div>

    <div style="margin-bottom: 1.5rem;">
      <h4 style="color: var(--accent-cyan); font-family: var(--font-mono); font-size: 0.9rem; text-transform: uppercase; margin-bottom: 0.75rem; letter-spacing: 0.05em;">
        Technology Stack &amp; Infrastructure
      </h4>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        ${project.techStack
          .map(
            (t) =>
              `<span class="tech-badge" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;">${t}</span>`
          )
          .join("")}
      </div>
    </div>

    <div style="display: flex; gap: 1rem; flex-wrap: wrap; padding-top: 1rem; border-top: 1px solid var(--border-glass);">
      ${
        project.githubUrl
          ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              <i class="fab fa-github"></i> View GitHub Repository
            </a>`
          : ""
      }
      ${
        project.liveUrl
          ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
              <i class="fas fa-external-link-alt"></i> Live Application Demo
            </a>`
          : ""
      }
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

/* --------------------------------------------------------------------------
   4. STATS COUNTER ANIMATION (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initCounters() {
  const counterElements = document.querySelectorAll(".counter-val");
  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          counterElements.forEach((counter) => {
            const target = parseFloat(counter.getAttribute("data-target"));
            const decimals = target % 1 !== 0 ? 1 : 0;
            const duration = 2000; // 2 seconds
            const startTime = performance.now();

            function updateCount(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              // Ease out cubic
              const easeProgress = 1 - Math.pow(1 - progress, 3);
              const currentVal = (target * easeProgress).toFixed(decimals);

              counter.textContent = currentVal;

              if (progress < 1) {
                requestAnimationFrame(updateCount);
              } else {
                counter.textContent = target;
              }
            }

            requestAnimationFrame(updateCount);
          });
        }
      });
    },
    { threshold: 0.3 }
  );

  const statsSection = document.getElementById("stats");
  if (statsSection) {
    observer.observe(statsSection);
  }
}

/* --------------------------------------------------------------------------
   5. SCROLL SPY
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollPosition = window.scrollY + 200;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

/* --------------------------------------------------------------------------
   6. SCROLL REVEALS
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/* --------------------------------------------------------------------------
   7. COPY ACTIONS & TOAST
   -------------------------------------------------------------------------- */
function initCopyActions() {
  const copyButtons = document.querySelectorAll(".copy-trigger");

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const textToCopy = btn.getAttribute("data-copy");
      if (!textToCopy) return;

      navigator.clipboard
        .writeText(textToCopy)
        .then(() => {
          showToast(`Copied to clipboard: ${textToCopy}`);
          const originalText = btn.innerHTML;
          btn.innerHTML = `<i class="fas fa-check"></i> Copied`;
          setTimeout(() => {
            btn.innerHTML = originalText;
          }, 2000);
        })
        .catch(() => {
          showToast("Failed to copy to clipboard", "error");
        });
    });
  });
}

function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="${type === "success" ? "fas fa-check-circle" : "fas fa-exclamation-circle"}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* --------------------------------------------------------------------------
   8. CONTACT FORM
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("contact-submit-btn");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("form-name");
    const emailInput = document.getElementById("form-email");
    const subjectInput = document.getElementById("form-subject");
    const messageInput = document.getElementById("form-message");

    if (
      !nameInput.value.trim() ||
      !emailInput.value.trim() ||
      !messageInput.value.trim()
    ) {
      showToast("Please fill in all required fields.", "error");
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Sending Message...`;
    }

    // Simulate sending dispatch
    setTimeout(() => {
      showToast(`Thank you, ${nameInput.value}! Your message has been received.`);
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<i class="fas fa-paper-plane"></i> Send Message`;
      }
    }, 1200);
  });
}

/* --------------------------------------------------------------------------
   9. RESUME MODAL & PRINT
   -------------------------------------------------------------------------- */
function initResumeModal() {
  const openButtons = document.querySelectorAll(".open-resume-btn");
  const modal = document.getElementById("resume-modal");
  const closeButtons = document.querySelectorAll(".modal-close-trigger");
  const printBtn = document.getElementById("print-resume-btn");

  openButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (modal) {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  });

  closeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".modal-overlay").forEach((m) => {
        m.classList.remove("active");
      });
      document.body.style.overflow = "";
    });
  });

  // Close with ESC key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay").forEach((m) => {
        m.classList.remove("active");
      });
      document.body.style.overflow = "";
    }
  });

  // Close when clicking modal backdrop
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  });

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
}
