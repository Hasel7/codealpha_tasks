// About section
const aboutMeSection = document.getElementById("about-me");

let about = [
  {
    title: "Clean Code",
    description:
      "Writing maintainable, scalable, and efficient code is my passion.",
    icon: "bi bi-code-slash",
  },

  {
    title: "Design Focus",
    description:
      "Creating beautiful and intuitive user interfaces that users love.",
    icon: "bi bi-paint-bucket",
  },

  {
    title: "Performance",
    description:
      "Optimizing web applications for speed and efficiency is key to a great user experience.",
    icon: "bi bi-speedometer",
  },

  {
    title: "Collaboration",
    description:
      "I thrive in team environments and believe in the power of collaboration.",
    icon: "bi bi-people",
  },
];

about.forEach(function (item) {
  aboutMeSection.innerHTML += `<div class="col-md-6 col-lg-4 d-flex justify-content-center">
                        <div class="clean-card text-center p-4 rounded-4 w-100">
                            <div class="icon-bg mx-auto mb-3 d-flex align-items-center justify-content-center">
                                <i class="${item.icon}"></i>
                            </div>
                            <h3 class="fw-bold mb-2">${item.title}</h3>
                            <p class="mb-0">${item.description}</p>
                        </div>
                    </div>`;
});

// Skills section
const skillsContainer = document.getElementById("skills-container");

let skills = [
  { name: "HTML", icon: "devicon-html5-plain colored" },
  { name: "CSS", icon: "devicon-css3-plain colored" },
  { name: "JavaScript", icon: "devicon-javascript-plain colored" },
  { name: "React", icon: "devicon-react-original colored" },
  { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
  { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
  { name: "Git", icon: "devicon-git-plain colored" },
  { name: "GitHub", icon: "devicon-github-original" },
  { name: "VS Code", icon: "devicon-vscode-plain colored" },
  { name: "Figma", icon: "devicon-figma-plain colored" },
  { name: "Vercel", icon: "devicon-vercel-original" },
  { name: "Netlify", icon: "devicon-netlify-plain colored" },
];

const skillTilesMarkup = skills
  .map(
    (skill) => `<div class="skill-tile">
        <i class="${skill.icon}" aria-hidden="true"></i>
        <span>${skill.name}</span>
    </div>`,
  )
  .join("");

if (skillsContainer) {
  skillsContainer.innerHTML = `<div class="skills-track">
        <div class="skills-group">${skillTilesMarkup}</div>
        <div class="skills-group" aria-hidden="true">${skillTilesMarkup}</div>
    </div>`;
}

// Projects section
const projectsContainer = document.getElementById("projects-container");

let projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website to showcase my projects and skills.",
    imageUrl: "https://i.ibb.co/RGwP6tJG/image.png",
    projectUrl: "https://haselportfolio.netlify.app/",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Vercel",
      "GitHub",
    ],
  },

  {
    title: "E-Commerce Product Page",
    description:
      "A product page for an e-commerce website showcasing various products.",
    imageUrl: "https://i.ibb.co/S4Vsymyw/image.png",
    projectUrl: "https://jayniecollection.netlify.app/",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Tailwind CSS",
      "Vercel",
      "GitHub",
    ],
  },

  {
    title: "Calculator App",
    description: "A simple calculator app with basic arithmetic operations.",
    imageUrl: "https://i.ibb.co/xtqWLv8y/image.png",
    projectUrl: "https://cal-culator-app-web.netlify.app/",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Vercel",
      "GitHub",
    ],
  },

  {
    title: "To-Do List",
    description:
      "A to-do list app to help users manage their tasks effectively.",
    imageUrl: "https://i.ibb.co/TqRKMw6Y/image.png",
    projectUrl: "https://moderntodolistapp.netlify.app/",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Vercel",
      "GitHub",
    ],
  },

  {
    title: "Weather App",
    description:
      "A weather app that provides real-time weather information for any location.",
    imageUrl: "https://i.ibb.co/xKdDyyv5/image.png",
    projectUrl: "https://wea-ther-forecast.netlify.app/",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Vercel",
      "GitHub",
      "API",
    ],
  },

  {
    title: "Sign Up Form",
    description: "A responsive sign-up form with validation and user feedback.",
    imageUrl: "https://i.ibb.co/0VX9PbTb/image.png",
    projectUrl: "https://sign-up-pag-e.netlify.app/",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Vercel",
      "GitHub",
    ],
  },

  {
    title: "Landing Page",
    description: "A landing page to promote a product or service.",
    imageUrl: "https://i.ibb.co/5X2J6k52/image.png",
    projectUrl: "https://bizinote.netlify.app/",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Vercel",
      "GitHub",
    ],
  },

  {
    title: "Currency Converter",
    description:
      "A currency converter app that allows users to convert between different currencies.",
    imageUrl: "https://i.ibb.co/ymsP4pCw/image.png",
    projectUrl: "https://ratewise-fx.netlify.app/",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Vercel",
      "GitHub",
      "API",
    ],
  },

  {
    title: "Quote Generator",
    description: "A random quote generator that displays inspirational quotes.",
    imageUrl: "https://i.ibb.co/RkdTpYkh/image.png",
    projectUrl: "https://quote-gen-app.netlify.app/",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Vercel",
      "GitHub",
      "API",
    ],
  },
  {
    title: "AI Smart Tour",
    description: "Personalised, multilingual travel guidance powered by AI",
    imageUrl:
      "https://res.cloudinary.com/ziecsrns/image/upload/v1795827978/Screenshot_2026-11-28_020447.png",
    projectUrl: "https://ai-smart-tour.vercel.app/",
    technologies: ["React", "Tailwind", "Node.js", "GitHub", "API"],
  },
];

projects.forEach(function (project) {
  projectsContainer.innerHTML += `<div class="project-card rounded-4 overflow-hidden" style="max-width: 480px; width: 100%;">
                <div class="project-image position-relative" style="background: linear-gradient(180deg, #f8f8fa 60%, #181828 100%); height: 200px; display: flex; align-items: center; justify-content: center;">
                    <img src="${project.imageUrl}" alt="${project.title}" loading="lazy" onerror="this.onerror=null;this.src='Assets/IMAGES/placeholder.png'" class="img-fluid position-absolute top-0 start-0 w-100 h-100 project-img" style="opacity: 0.95;">
                    <div class="position-absolute end-0 bottom-0 p-3 d-flex gap-2">
                        <a href="${project.projectUrl}" class="btn btn-dark btn-sm rounded-3" target="_blank" rel="noopener noreferrer"><i class="bi bi-box-arrow-up-right"></i></a>
                    </div>
                </div>
                <div class="project-content p-4" style="background: #181828;">
                    <h3 class="fw-bold mb-2" style="color: #7c4dff; font-size: 2rem;">${project.title}</h3>
                    <p class="text-secondary mb-3" style="font-size: 1.1rem;">${project.description}</p>
                    <div class="d-flex flex-wrap gap-2 mb-4">
                        ${project.technologies.map((tech) => `<span class="project-pill">${tech}</span>`).join("")}
                    </div>
                    <div class="d-flex gap-3">
                        <a href="${project.projectUrl}" class="btn btn-demo flex-grow-1 d-flex align-items-center justify-content-center gap-2" target="_blank" rel="noopener noreferrer"><i class="bi bi-box-arrow-up-right"></i>Live Demo</a>
                    </div>
                </div>
            </div>`;
});

// Certifications section
const certContainer = document.getElementById("cert-container");

let certifications = [
  {
    title: "Frontend Web Development",
    issuer: "Imperial ICT-Hub",
    date: "2025",
    imageUrl: "https://res.cloudinary.com/ziecsrns/image/upload/v1796002432/Imperial_ICT_Hub_Certification.jpg",
    icon: "bi bi-award",
    
  },
  {
    title: "Getting Started with Front-end and Web Development",
    issuer: "IBM",
    date: "2026",
    imageUrl: "https://res.cloudinary.com/ziecsrns/image/upload/v1796002649/Coursera_IBM_page-0001.jpg",
    icon: "bi bi-patch-check",
    credentialUrl: "https://coursera.org/verify/KIQM8BPVR9BC",
  },
  {
    title: "Foundations of Coding Front-End",
    issuer: "Microsoft",
    date: "2026",
    imageUrl: "https://res.cloudinary.com/ziecsrns/image/upload/v1796003276/Coursera_Microsoft_page-0001.jpg",
    icon: "bi bi-mortarboard",
    credentialUrl: "https://coursera.org/verify/0M72IQC67RPJ",
  },
  {
    title: "Legacy Responsive Web Design V8",
    issuer: "Free Code Camp",
    date: "2025",
    imageUrl: "https://res.cloudinary.com/ziecsrns/image/upload/v1796004149/Profile___freeCodeCamp.org_page-0001.jpg",
    icon: "bi bi-mortarboard",
    credentialUrl: "https://www.freecodecamp.org/certification/fcc-659cf525-dd5e-4a1d-b662-9311774ec2f0/responsive-web-design",
  },
  {
    title: "HTML, CSS and JavaScript",
    issuer: "Cursa",
    date: "2025",
    imageUrl: "https://res.cloudinary.com/ziecsrns/image/upload/v1796004591/Cursa_Certification.png",
    icon: "bi bi-mortarboard",
    credentialUrl: "https://cursa.app/en/my-certificate/certf5dcc3a2c5529b1c22b7c51431e49572",
  },
  {
    title: "Godfrey Okoye Computer Competency Program (GCCP)",
    issuer: "GOUNI ICT Services",
    date: "2026",
    imageUrl: "https://res.cloudinary.com/ziecsrns/image/upload/v1796005078/Kosisochukwu_Hasel_Ibekwe_GCCP_page-0001.jpg",
    icon: "bi bi-mortarboard",
  },
];

if (certContainer) {
  certifications.forEach(function (cert) {
    certContainer.innerHTML += `<div class="col-md-6 col-lg-4 d-flex">
                <div class="clean-card cert-card rounded-4 overflow-hidden w-100 d-flex flex-column">
                    <div class="cert-image position-relative">
                        ${cert.imageUrl ? `<img src="${cert.imageUrl}" alt="${cert.title}" loading="lazy" class="cert-img" onerror="this.style.display='none';this.nextElementSibling.classList.remove('d-none');">` : ""}
                        <div class="cert-image-placeholder d-flex align-items-center justify-content-center ${cert.imageUrl ? "d-none" : ""}">
                            <i class="${cert.icon}"></i>
                        </div>
                        <span class="cert-date position-absolute top-0 end-0 m-3">${cert.date}</span>
                    </div>
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <h3 class="fw-bold mb-1">${cert.title}</h3>
                        <p class="cert-issuer mb-4">${cert.issuer}</p>
                        ${cert.credentialUrl ? `<a href="${cert.credentialUrl}" class="btn btn-demo mt-auto d-flex align-items-center justify-content-center gap-2" target="_blank" rel="noopener noreferrer"><i class="bi bi-box-arrow-up-right"></i>View Credential</a>` : ""}
                    </div>
                </div>
            </div>`;
  });
}

// Active navbar indicator on click and scroll
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navSections = Array.from(navLinks).map((link) => {
  const href = link.getAttribute("href");
  return href && href.startsWith("#") && href.length > 1
    ? document.querySelector(href)
    : null;
});

function setActiveNavLink(targetHref) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === targetHref;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function updateActiveNavOnScroll() {
  const scrollPos = window.scrollY + 120;
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 4;

  if (atBottom) {
    const lastHref = navLinks[navLinks.length - 1]?.getAttribute("href");
    if (lastHref) setActiveNavLink(lastHref);
    return;
  }

  let currentHref = "#";
  navSections.forEach((section, index) => {
    if (section && scrollPos >= section.offsetTop) {
      currentHref = navLinks[index].getAttribute("href");
    }
  });
  setActiveNavLink(currentHref);
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setActiveNavLink(link.getAttribute("href"));
    const navbarCollapse = document.getElementById("navbarSupportedContent");
    if (
      navbarCollapse &&
      navbarCollapse.classList.contains("show") &&
      window.bootstrap?.Collapse
    ) {
      window.bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  });
});

window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
updateActiveNavOnScroll();

// Web3Forms contact form submission
const contactForm = document.getElementById("contactForm");
const contactSubmitBtn = document.getElementById("contactSubmitBtn");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const originalBtnHtml = contactSubmitBtn ? contactSubmitBtn.innerHTML : "";
    if (contactSubmitBtn) {
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.innerHTML =
        '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
    }
    if (formStatus) {
      formStatus.textContent = "";
      formStatus.className = "text-center fw-semibold mt-2";
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(contactForm),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        contactForm.reset();
        if (formStatus) {
          formStatus.textContent = "Message sent successfully! I'll get back to you soon.";
          formStatus.classList.add("text-success");
        }
      } else if (formStatus) {
        formStatus.textContent =
          result.message || "Could not send message. Please try again.";
        formStatus.classList.add("text-danger");
      }
    } catch (error) {
      if (formStatus) {
        formStatus.textContent =
          "Network error. Please check your connection and try again.";
        formStatus.classList.add("text-danger");
      }
    } finally {
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.innerHTML = originalBtnHtml;
      }
    }
  });
}
