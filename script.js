/* =========================
   ROLLING TEXT ANIMATION
========================= */

const rollingLinks = document.querySelectorAll(".rolling-text");

rollingLinks.forEach((link) => {
  const text = link.innerText;

  link.setAttribute("aria-label", text);
  link.innerHTML = "";

  text.split("").forEach((letter, index) => {
    const span = document.createElement("span");

    const character = letter === " " ? "\u00a0" : letter;

    span.innerText = character;
    span.dataset.letter = character;

    span.style.transitionDelay = `${index * 0.018}s`;

    link.appendChild(span);
  });
});

/* =========================
   ABOUT ICONS CURSOR TRACKING
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const aboutIcons = document.querySelector(".about-icons");
  const icons = document.querySelectorAll(".about-icon");

  if (aboutIcons && icons.length) {
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      icons.forEach((icon) => {
        const rect = icon.getBoundingClientRect();
        const iconCenterX = rect.left + rect.width / 2;
        const iconCenterY = rect.top + rect.height / 2;

        const distanceX = mouseX - iconCenterX;
        const distanceY = mouseY - iconCenterY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

        const maxDistance = 400;
        const strength = Math.max(0, 1 - distance / maxDistance);

        const moveX = (distanceX / distance) * strength * 60;
        const moveY = (distanceY / distance) * strength * 60;
        const rotation = (distanceX / distance) * strength * 25;

        icon.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${rotation}deg)`;
      });
    });
  }
});

/* =========================
   STICKY FOOTER REVEAL (SHOW ON SCROLL)
========================= */

document.addEventListener("DOMContentLoaded", () => {
  // Navigation Links Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      
      // Special case for Contact section which is a sticky footer reveal
      if (targetId === '#contact') {
        e.preventDefault();
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: 'smooth'
        });
        return;
      }
      
      // Special case for Home to scroll to the absolute top
      if (targetId === '#home') {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        return;
      }

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  const footerSection = document.querySelector(".footer-section");
  const footerSpacer = document.querySelectorAll(".footer-spacer");
  const viewAllSection = document.querySelector(".view-all-section");

  if (!footerSection || !footerSpacer.length) return;

  function updateSpacerHeight() {
    const footerHeight = footerSection.offsetHeight;
    footerSpacer.forEach(spacer => {
      spacer.style.height = `${footerHeight}px`;
    });
  }

  // Update on load and resize
  updateSpacerHeight();
  window.addEventListener('resize', updateSpacerHeight);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Show footer when spacer comes into view
        footerSection.style.visibility = "visible";
        // Shrink view-all section when approaching footer
        if (viewAllSection) {
          viewAllSection.classList.add("shrink");
        }
      } else {
        // Hide footer when spacer is not in view
        footerSection.style.visibility = "hidden";
        // Restore view-all section size
        if (viewAllSection) {
          viewAllSection.classList.remove("shrink");
        }
      }
    });
  }, {
    threshold: 0
  });

  footerSpacer.forEach(spacer => observer.observe(spacer));
});



/* =========================
   IST CLOCK
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const timeElement = document.getElementById("ist-time");
  
  if (!timeElement) return;

  function updateTime() {
    const now = new Date();
    
    // Format options for IST
    const options = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    };
    
    const timeString = new Intl.DateTimeFormat('en-US', options).format(now);
    timeElement.textContent = `${timeString} (IST)`;
  }

  // Update immediately and then every second
  updateTime();
  setInterval(updateTime, 1000);
});

/* =========================
   PROJECT MODAL LOGIC
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalBullets = document.getElementById("modal-bullets");
  const modalSkills = document.getElementById("modal-skills");
  const modalLinks = document.getElementById("modal-links");
  const modalNote = document.getElementById("modal-note");

  if (!modal) return;

  const projectDetails = {
    "E-Commerce Microservices": {
      desc: "Designed and deployed a distributed e-commerce backend with 12 Spring Boot microservices, independent databases, and AI-powered search across a fully containerized architecture.",
      bullets: [
        "Architected an event-driven communication layer across 12 Spring Boot microservices using Apache Kafka, implementing idempotent consumers and transactional outbox patterns to ensure reliable, fault-tolerant message delivery across 7 independent databases.",
        "Built a secure, production-grade backend with OAuth2 + JWT-based centralized authentication, Redis caching for performance optimization, and Resilience4j circuit breakers for service fault tolerance across the distributed system.",
        "Engineered an AI-powered semantic product search using RAG pipelines with vector embeddings, Elasticsearch, and Spring AI - enabling contextual recommendations and dynamic product retrieval via MCP tool calling.",
        "Containerized all 12 microservices with Docker and orchestrated local deployment using Kubernetes, configuring service discovery, inter-service networking, and environment-based config management via Kubernetes manifests."
      ],
      skills: ["Java", "Spring Boot", "Spring AI", "RAG", "MCP", "Apache Kafka", "MySQL", "Redis", "Elasticsearch", "JWT", "OAuth2", "Resilience4j", "Docker", "Kubernetes"],
      github: "https://github.com/rajni2209/e-commerce_spring_boot_microservice",
      dockerHub: "https://hub.docker.com/repositories/rajni2209"
    },
    "FilmFusion": {
      desc: "A full-stack movie quiz platform with actor, actress, and movie identification challenges across multiple difficulty levels, backed by a Spring Boot REST API and deployed for public access.",
      bullets: [
        "Designed and implemented RESTful APIs for quiz question management, answer verification, dynamic hint delivery, and option retrieval — supporting real-time game interactions across multiple challenge modes.",
        "Engineered a MySQL-backed question bank of 225 curated questions with difficulty-based filtering, ensuring varied and progressive gameplay across actor, actress, and movie identification categories.",
        "Deployed the full-stack application with the React frontend on Vercel and Spring Boot backend on Render, configuring seamless cross-origin API integration for reliable public access."
      ],
      skills: ["Java", "Spring Boot", "Spring Data JPA", "Spring Security", "MySQL", "REST APIs", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/rajni2209/filmfusion_backend",
      live: "https://filmfusion-kohl.vercel.app/"
    },
    "Smart Contact Manager": {
      desc: "Developed a secure contact management web application enabling users to manage personal and professional contacts through role-based authentication and CRUD operations.",
      bullets: [
        "Implemented secure authentication and authorization using Spring Security with role-based access control.",
        "Built contact management features including contact creation, update, deletion, search, and profile management.",
        "Designed RESTful backend architecture using Spring Boot, Spring MVC, Spring Data JPA, and Hibernate.",
        "Integrated MySQL for persistent storage of user and contact data.",
        "Developed a responsive server-side rendered UI using Thymeleaf, Bootstrap, HTML, and CSS following the MVC architecture."
      ],
      skills: ["Java", "Spring Boot", "Spring Security", "Spring MVC", "Spring Data JPA", "Hibernate", "MySQL", "Thymeleaf", "Bootstrap", "Maven"],
      github: "https://github.com/rajni2209/Smart-Contact-Manager"
    },
    "Employee Management System": {
      desc: "Developed a web-based employee management application using the Spring Framework, enabling efficient employee record management through a layered MVC architecture.",
      bullets: [
        "Designed and implemented CRUD operations for employee records using Spring MVC, Spring ORM, and Hibernate.",
        "Built a multi-layer architecture with Controller, Service, DAO, and Persistence layers, following enterprise application design principles.",
        "Integrated MySQL with Hibernate ORM for efficient database interaction and entity management.",
        "Developed dynamic JSP-based user interfaces with employee search functionality and form validation.",
        "Configured and deployed the application on Apache Tomcat using Maven for dependency management and build automation."
      ],
      skills: ["Java", "Spring MVC", "Spring Core", "Spring ORM", "Hibernate", "JSP", "MySQL", "Maven", "Apache Tomcat"],
      github: "https://github.com/rajni2209/Employee-management-System"
    }
  };

  const learnMoreBtns = document.querySelectorAll(".card-btn.btn-dark");
  
  learnMoreBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const card = btn.closest(".project-card");
      const title = card.querySelector("h3").innerText;
      const details = projectDetails[title];
      
      if (details) {
        modalTitle.innerText = title;
        modalDesc.innerText = details.desc;
        modalBullets.innerHTML = details.bullets.map((b, index) => `<li style="animation-delay: ${0.4 + (index * 0.1)}s">${b}</li>`).join("");
        modalSkills.innerHTML = details.skills.map((s, index) => `<span style="animation-delay: ${0.65 + (index * 0.05)}s">${s}</span>`).join("");
        
        if (modalNote) {
          if (details.github) {
            modalNote.innerText = "* To know more about the project, follow the GitHub link.";
            modalNote.style.animationDelay = `${0.4 + (details.bullets.length * 0.1)}s`;
            modalNote.style.display = "block";
          } else {
            modalNote.style.display = "none";
          }
        }

        if (modalLinks) {
          let linksHTML = "";
          if (details.github) {
            linksHTML += `<a href="${details.github}" target="_blank" rel="noopener noreferrer" class="modal-action-btn">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.92.58.11.79-.25.79-.56v-2.12c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18.92-.26 1.91-.38 2.89-.39.98.01 1.97.13 2.89.39 2.2-1.49 3.16-1.18 3.16-1.18.64 1.59.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
              <span>GitHub</span>
            </a>`;
          }
          if (details.dockerHub) {
            linksHTML += `<a href="${details.dockerHub}" target="_blank" rel="noopener noreferrer" class="modal-action-btn">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <rect x="3" y="8" width="3" height="3"/>
                <rect x="7" y="8" width="3" height="3"/>
                <rect x="11" y="8" width="3" height="3"/>
                <rect x="7" y="4" width="3" height="3"/>
                <rect x="11" y="4" width="3" height="3"/>
                <path d="M2 13h16c0 4-3 7-8 7-5 0-8-3-8-7z"/>
              </svg>
              <span>Docker Hub</span>
            </a>`;
          }
          if (details.live) {
            linksHTML += `<a href="${details.live}" target="_blank" rel="noopener noreferrer" class="modal-action-btn">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              <span>Live Demo</span>
            </a>`;
          }
          modalLinks.innerHTML = linksHTML;
        }
        
        modal.classList.add("active");
        document.body.style.overflow = "hidden"; // Freeze background scrolling
      }
    });
  });

  const closeModal = () => { modal.classList.remove("active"); document.body.style.overflow = ""; };
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("active")) closeModal(); });
});

/* =========================
   GLASSY NAV SCROLL REVEAL & AUTO-HIDE
========================= */
document.addEventListener("DOMContentLoaded", () => {
  const glassyNav = document.getElementById("glassy-nav");
  const homeSection = document.getElementById("home");
  const footerSpacer = document.querySelector(".footer-spacer"); // Get the footer spacer

  let isHomeIntersecting = true; // Assume home is visible initially
  let isFooterIntersecting = false; // Assume footer is not visible initially
  let scrollTimeout;

  if (glassyNav && homeSection && footerSpacer) {
    // Function to manage glassyNav visibility based on section intersection states
    function manageGlassyNavVisibility() {
      // Nav should be visible if neither home nor footer is intersecting
      if (!isHomeIntersecting && !isFooterIntersecting) {
        glassyNav.classList.add("visible");
        resetScrollTimeout(); // Start auto-hide timer
      } else {
        glassyNav.classList.remove("visible");
        clearTimeout(scrollTimeout); // Stop auto-hide timer
      }
    }

    // Observer for the home section
    const homeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isHomeIntersecting = entry.isIntersecting;
        manageGlassyNavVisibility();
      });
    }, { threshold: 0.15 }); // When 15% of home is visible, consider it intersecting

    homeObserver.observe(homeSection);

    // Observer for the footer spacer
    const footerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isFooterIntersecting = entry.isIntersecting;
        manageGlassyNavVisibility();
      });
    }, { threshold: 0.1 }); // When 10% of footer spacer is visible, consider footer intersecting

    footerObserver.observe(footerSpacer);

    // Scroll event listener to reset auto-hide timer
    window.addEventListener("scroll", () => {
      // Only reset the timer if the nav is currently supposed to be visible
      if (!isHomeIntersecting && !isFooterIntersecting) {
        glassyNav.classList.add("visible"); // Ensure it's visible on active scroll
        resetScrollTimeout();
      }
    }, { passive: true });

    function resetScrollTimeout() {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        // Only hide if still in the "middle" section and not hovering
        if (!isHomeIntersecting && !isFooterIntersecting && !glassyNav.matches(':hover')) {
          glassyNav.classList.remove("visible");
        }
      }, 3000); // Hide after 3 seconds of no scrolling
    }

    // Keep navigation visible when hovering over it
    glassyNav.addEventListener("mouseenter", () => {
      clearTimeout(scrollTimeout);
      // Only keep visible if it's in the "middle" section
      if (!isHomeIntersecting && !isFooterIntersecting) {
        glassyNav.classList.add("visible");
      }
    });

    glassyNav.addEventListener("mouseleave", () => {
      // Only reset auto-hide if it's in the "middle" section
      if (!isHomeIntersecting && !isFooterIntersecting) {
        resetScrollTimeout();
      }
    });
  }
});

/* =========================
   LOGO TICKER ENTRANCE ANIMATION
========================= */
document.addEventListener("DOMContentLoaded", () => {
  const tickerSection = document.querySelector(".logo-ticker-section");
  if (!tickerSection) return;

  const tickerItems = tickerSection.querySelectorAll(".ticker-item");
  if (!tickerItems.length) return;

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.25
  };

  const tickerObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        tickerItems.forEach((item, index) => {
          item.style.animationDelay = `${index * 70}ms`;
          item.classList.add("visible");
        });
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  tickerObserver.observe(tickerSection);
});

/* =========================
   ACTIVE SECTION TRACKING
========================= */
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".glassy-link");
  
  if (navLinks.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px", // Triggers when the section hits the middle of the screen
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Identify if we are looking at the footer spacer or a normal section
          const currentId = entry.target.classList.contains("footer-spacer") 
            ? "contact" 
            : entry.target.getAttribute("id");
            
          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentId}`) {
              link.classList.add("active");
            }
          });
        }
      });
    }, observerOptions);

    // Observe all sections with an ID except the actual fixed contact footer
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => {
      if (section.getAttribute("id") !== "contact") {
        sectionObserver.observe(section);
      }
    });

    // Observe the footer spacer which dictates the contact section's scroll position
    const footerSpacers = document.querySelectorAll(".footer-spacer");
    if (footerSpacers.length > 0) {
      sectionObserver.observe(footerSpacers[footerSpacers.length - 1]);
    }
  }
});

/* =========================
   SKILLS LIST TEXT ENTRANCE ANIMATION
========================= */
document.addEventListener("DOMContentLoaded", () => {
  const skillRows = document.querySelectorAll(".skill-row");
  if (!skillRows.length) return;

  // Hide rows initially
  skillRows.forEach(row => {
    row.classList.add("skill-row-hidden");
  });

  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -50px 0px",
    threshold: 0.15
  };

  const skillRowObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.remove("skill-row-hidden");
          entry.target.classList.add("skill-row-reveal");
        }, index * 100); // Stagger if multiple rows appear at once
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  skillRows.forEach(row => {
    skillRowObserver.observe(row);
  });
});