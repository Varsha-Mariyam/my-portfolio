/* =====================================================
   VARSHA MARIYAM BIJU - PORTFOLIO
   script.js

   Handles:
   - Dynamic project rendering
   - Project filtering
   - Favourite projects
   - Project details modal (with repository link)
   - Mobile navigation
   - Dark / light theme
   - Contact form validation
===================================================== */


/* =====================================================
   A. GITHUB ACCOUNT

   Change this ONE value to your GitHub username and every
   repository link on the site updates automatically.
===================================================== */

const GITHUB_USERNAME = "varshamariyambiju";


/* Builds a full repo URL from a repository name.
   Returns null when a project has no repo yet, so the UI
   can show a "coming soon" state instead of a dead link. */

const buildRepoUrl = (repoName) => {

    if (!repoName) {

        return null;

    }

    return `https://github.com/${GITHUB_USERNAME}/${repoName}`;

};


/* =====================================================
   B. PROJECT IMAGES  ← EDIT THESE WHEN YOU ADD PICTURES

   IMPORTANT: these paths — not the ones in index.html —
   are what the browser actually shows. renderProjects()
   rebuilds the whole grid, so editing the <img src> in
   index.html has no effect on the finished page.

   The file name must match EXACTLY, extension included.
   "p2.png" and "p2.jpg" are two different files.

   Files currently in your images/ folder:
       index.png · p2.jpg · p2.png · profile.jpeg · profile1.jpeg

   If a file is missing, the card falls back to a generated
   placeholder instead of a broken-image icon.
===================================================== */

const PROJECT_IMAGES = {

    farming:    "images/p2.png",

    airquality: "images/index.png",

    fraud:      "images/p3.png"

};


/* =====================================================
   C. PROJECT DATA

   repo  → repository name on GitHub (null = not published yet)
   demo  → live deployment URL       (null = no live demo)
===================================================== */

const projects = [

    {
        id: "farming",

        title: "Virtual Farming Using Synthetic Data",

        image: PROJECT_IMAGES.farming,

        shortDesc:
            "A Machine Learning-based Tapioca Growth Prediction System using synthetic environmental data and Random Forest Regression.",

        fullDesc:
            "Developed a Machine Learning-based Tapioca Growth Prediction System using Random Forest Regression to predict crop growth and yield based on environmental factors. Utilized synthetic data for model training, performed data preprocessing and feature selection, and visualized predictions through graphs and plant growth simulations. The project strengthened skills in Python, Machine Learning, predictive analytics, data visualization, and smart agriculture applications.",

        mentor: "Dr. Tessy Mathew",

        teamSize: 4,

        duration: "15 Dec 2025 – 23 Apr 2026",

        tags: [
            "Python",
            "Machine Learning",
            "Random Forest",
            "Synthetic Data",
            "Data Preprocessing",
            "Feature Selection",
            "Data Visualization",
            "Precision Agriculture",
            "Prediction",
            "AI"
        ],

        repo: "virtual-farming-synthetic-data",

        demo: null
    },


    {
        id: "airquality",

        title:
            "AI-Powered Air Quality Monitoring and Health Risk Alert System",

        image: PROJECT_IMAGES.airquality,

        shortDesc:
            "An AI-based system that predicts AQI, classifies pollution levels, and generates health risk alerts.",

        fullDesc:
            "Developed an AI-Powered Air Quality Monitoring and Health Risk Alert System to predict the Air Quality Index (AQI) using Machine Learning. The system analyzes air quality data, classifies pollution levels, and generates health risk alerts to promote environmental awareness and healthier decision-making. The project demonstrates the application of AI in sustainability through data preprocessing, predictive analytics, and responsible AI practices.",

        teamSize: 2,

        duration: "01 Dec 2025 – 31 Jan 2026",

        tags: [
            "Artificial Intelligence",
            "Machine Learning",
            "AQI Prediction",
            "Data Preprocessing",
            "Predictive Analytics",
            "Sustainability",
            "Responsible AI",
            "Data Analysis"
        ],

        repo: "ai-air-quality-monitoring",

        demo: null
    },


    {
        id: "fraud",

        title:
            "AI-Powered Fraud Management System for Aadhaar Verification",

        image: PROJECT_IMAGES.fraud,

        shortDesc:
            "An AI-powered Aadhaar verification system using Machine Learning and OCR to detect forged and tampered documents.",

        fullDesc:
            "Developed an AI-powered fraud detection system for Aadhaar verification using Machine Learning and Optical Character Recognition (OCR). The system automated document authentication by extracting and validating Aadhaar information, detecting forged documents, identifying tampering attempts, and flagging suspicious records through anomaly detection techniques. By streamlining the identity verification process, the solution improved accuracy, reduced manual effort, and enhanced the security of digital identity management.",

        teamSize: 10,

        duration: "15 Sep 2025 – 25 Nov 2025",

        tags: [
            "Python",
            "Artificial Intelligence",
            "Machine Learning",
            "OCR",
            "Data Validation",
            "Anomaly Detection",
            "Data Classification",
            "Data Collection",
            "Team Coordination"
        ],

        repo: "aadhaar-fraud-detection",

        demo: null
    }

];


/* =====================================================
   STORAGE KEYS
===================================================== */

const STORAGE_KEYS = {

    theme: "portfolio_theme",

    favorites: "portfolio_favorites"

};


/* =====================================================
   STATE
===================================================== */

let currentFilter = "all";


let lastFocusedElement = null;


let favorites = [];

try {

    favorites =
        JSON.parse(
            localStorage.getItem(
                STORAGE_KEYS.favorites
            )
        ) || [];

} catch (error) {

    favorites = [];

}


/* =====================================================
   DOM REFERENCES
===================================================== */

const projectsGrid =
    document.querySelector(".projects-grid");


const filterSelect =
    document.getElementById("techFilter");


const menuToggle =
    document.querySelector(".menu-toggle");


const navLinksEl =
    document.querySelector(".nav-links");


const themeToggle =
    document.querySelector(".theme-toggle");


const modal =
    document.getElementById("projectModal");


const modalBody =
    modal
        ? modal.querySelector(".modal-body")
        : null;


const modalImage =
    modal
        ? modal.querySelector(".modal-content > img")
        : null;


const modalClose =
    modal
        ? modal.querySelector(".modal-close")
        : null;


/* =====================================================
   HELPERS
===================================================== */

/* Escapes text before it is placed inside innerHTML. */

const escapeHtml = (value) => {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

};


const buildTagsMarkup = (tags) => {

    return tags
        .map(
            (tag) =>
                `<span>${escapeHtml(tag)}</span>`
        )
        .join("");

};


/* =====================================================
   IMAGE FALLBACK

   Draws a simple placeholder whenever a picture is
   missing or the file name is wrong, so a typo shows a
   tidy panel instead of a broken-image icon.
===================================================== */

const buildPlaceholderImage = (label) => {

    const caption =
        escapeHtml(
            String(label)
                .split(" ")
                .slice(0, 3)
                .join(" ")
        );


    const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450">`
        + `<rect width="800" height="450" fill="#1b2440"/>`
        + `<text x="400" y="216" fill="#8b5cf6"`
        + ` font-family="Segoe UI, Arial, sans-serif" font-size="30"`
        + ` font-weight="bold" text-anchor="middle">${caption}</text>`
        + `<text x="400" y="256" fill="#7e97b8"`
        + ` font-family="Segoe UI, Arial, sans-serif" font-size="17"`
        + ` text-anchor="middle">image coming soon</text>`
        + `</svg>`;


    return "data:image/svg+xml;charset=utf-8,"
        + encodeURIComponent(svg);

};


const attachImageFallback = (img, label) => {

    if (!img) {

        return;

    }


    const applyFallback = () => {

        img.src = buildPlaceholderImage(label);

    };


    img.addEventListener(
        "error",
        applyFallback,
        { once: true }
    );


    /* The image may already have failed before this
       listener was attached — catch that case too. */

    if (img.complete && img.naturalWidth === 0) {

        applyFallback();

    }

};


/* =====================================================
   CREATE PROJECT CARD
===================================================== */

const createProjectCard = (project) => {

    const {

        id,
        title,
        image,
        shortDesc,
        tags,
        repo

    } = project;


    const card =
        document.createElement("article");


    card.className = "project-card";

    card.dataset.id = id;


    const isSaved =
        favorites.includes(id);


    const repoUrl =
        buildRepoUrl(repo);


    /* Small repo shortcut on the card itself.
       The full link also appears inside the modal. */

    const repoLinkMarkup =
        repoUrl
            ? `
                <a
                    class="repo-link"
                    href="${escapeHtml(repoUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open the GitHub repository"
                >
                    Code ↗
                </a>
              `
            : "";


    card.innerHTML = `

        <img
            src="${escapeHtml(image)}"
            alt="${escapeHtml(title)} project"
        >

        <div class="project-content">

            <h3>
                ${escapeHtml(title)}
            </h3>

            <p>
                ${escapeHtml(shortDesc)}
            </p>

            <div class="tags">

                ${buildTagsMarkup(tags)}

            </div>

            <div class="project-links">

                <button
                    type="button"
                    class="details-btn"
                    data-id="${escapeHtml(id)}"
                >
                    Details →
                </button>

                ${repoLinkMarkup}

                <button
                    type="button"
                    class="favorite-btn ${isSaved ? "saved" : ""}"
                    data-id="${escapeHtml(id)}"
                    aria-pressed="${isSaved}"
                    aria-label="${
                        isSaved
                            ? "Remove from favourites"
                            : "Save project to favourites"
                    }"
                    title="${
                        isSaved
                            ? "Remove from favourites"
                            : "Save project"
                    }"
                >
                    ${isSaved ? "★" : "☆"}
                </button>

            </div>

        </div>

    `;


    attachImageFallback(
        card.querySelector("img"),
        title
    );


    return card;

};


/* =====================================================
   RENDER PROJECTS
===================================================== */

const renderProjects = (list) => {

    if (!projectsGrid) {

        return;

    }


    projectsGrid.innerHTML = "";


    if (!list || list.length === 0) {

        projectsGrid.innerHTML = `

            <p class="no-projects">

                No projects match this filter.

            </p>

        `;

        return;

    }


    const fragment =
        document.createDocumentFragment();


    list
        .map(createProjectCard)
        .forEach(
            (card) => {

                fragment.appendChild(card);

            }
        );


    projectsGrid.appendChild(fragment);

};


/* =====================================================
   POPULATE TECHNOLOGY FILTER
===================================================== */

const populateFilterOptions = () => {

    if (!filterSelect) {

        return;

    }


    const allTags =
        [
            ...new Set(
                projects.flatMap(
                    ({ tags }) => tags
                )
            )
        ].sort();


    const optionsMarkup =
        allTags
            .map(
                (tag) =>
                    `<option value="${escapeHtml(tag)}">${escapeHtml(tag)}</option>`
            )
            .join("");


    filterSelect.innerHTML = `

        <option value="all">All Technologies</option>

        ${optionsMarkup}

    `;

};


/* =====================================================
   FILTER PROJECTS
===================================================== */

const applyFilter = (tech) => {

    currentFilter = tech;


    const filteredProjects =

        tech === "all"

            ? projects

            : projects.filter(
                ({ tags }) =>
                    tags.includes(tech)
            );


    renderProjects(filteredProjects);

};


if (filterSelect) {

    filterSelect.addEventListener(
        "change",
        (event) => {

            applyFilter(event.target.value);

        }
    );

}


/* =====================================================
   FAVOURITE PROJECT
===================================================== */

const toggleFavorite = (id) => {

    if (favorites.includes(id)) {

        favorites =
            favorites.filter(
                (favoriteId) =>
                    favoriteId !== id
            );

    } else {

        favorites = [
            ...favorites,
            id
        ];

    }


    try {

        localStorage.setItem(
            STORAGE_KEYS.favorites,
            JSON.stringify(favorites)
        );

    } catch (error) {

        console.warn(
            "Unable to save favourites.",
            error
        );

    }


    applyFilter(currentFilter);

};


/* =====================================================
   OPEN PROJECT MODAL

   Shows the full description, the project meta-data,
   the technology tags, and a clear button that opens
   that project's own GitHub repository in a new tab.
===================================================== */

const openModal = (id) => {

    const project =
        projects.find(
            (item) => item.id === id
        );


    if (!project || !modal) {

        return;

    }


    const {

        title,
        image,
        fullDesc,
        tags,
        mentor,
        teamSize,
        duration,
        repo,
        demo

    } = project;


    const repoUrl =
        buildRepoUrl(repo);


    /* ---- header image ---- */

    if (modalImage) {

        modalImage.src = image;

        modalImage.alt = `${title} project`;

        attachImageFallback(modalImage, title);

    }


    /* ---- meta rows (only the ones that exist) ---- */

    const metaRows = [

        mentor
            ? ["Mentor", mentor]
            : null,

        teamSize
            ? ["Team Size", teamSize]
            : null,

        duration
            ? ["Duration", duration]
            : null

    ].filter(Boolean);


    const metaMarkup =
        metaRows.length
            ? `
                <ul class="modal-meta">
                    ${
                        metaRows
                            .map(
                                ([label, value]) => `
                                    <li>
                                        <strong>${escapeHtml(label)}</strong>
                                        <span>${escapeHtml(value)}</span>
                                    </li>
                                `
                            )
                            .join("")
                    }
                </ul>
              `
            : "";


    /* ---- REPOSITORY + DEMO ACTIONS ---- */

    const repoButton =
        repoUrl
            ? `
                <a
                    class="btn primary-btn"
                    href="${escapeHtml(repoUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View Repository ↗
                </a>
              `
            : `
                <span
                    class="btn disabled-btn"
                    role="link"
                    aria-disabled="true"
                    title="This repository has not been published yet"
                >
                    Repository coming soon
                </span>
              `;


    const demoButton =
        demo
            ? `
                <a
                    class="btn secondary-btn"
                    href="${escapeHtml(demo)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Live Demo ↗
                </a>
              `
            : "";


    /* ---- build the modal ---- */

    if (modalBody) {

        modalBody.innerHTML = `

            <h2 id="projectModalTitle">
                ${escapeHtml(title)}
            </h2>


            <p>
                ${escapeHtml(fullDesc)}
            </p>


            ${metaMarkup}


            <h3 class="modal-subheading">
                Technologies &amp; Skills
            </h3>

            <div class="modal-tags">

                ${buildTagsMarkup(tags)}

            </div>


            <div class="modal-actions">

                ${repoButton}

                ${demoButton}

            </div>

        `;

    }


    /* ---- show it ---- */

    lastFocusedElement = document.activeElement;


    modal.classList.add("show");

    modal.setAttribute("aria-hidden", "false");


    document.body.style.overflow = "hidden";


    /* The modal is visibility:hidden until the class lands,
       so move focus on the next frame — otherwise the
       browser ignores focus() on a still-hidden element. */

    if (modalClose) {

        requestAnimationFrame(
            () => {

                modalClose.focus();

            }
        );

    }

};


/* =====================================================
   CLOSE PROJECT MODAL
===================================================== */

const closeModal = () => {

    if (!modal) {

        return;

    }


    modal.classList.remove("show");

    modal.setAttribute("aria-hidden", "true");


    document.body.style.overflow = "";


    if (
        lastFocusedElement &&
        typeof lastFocusedElement.focus === "function"
    ) {

        lastFocusedElement.focus();

    }


    lastFocusedElement = null;

};


/* =====================================================
   PROJECT CARD EVENT DELEGATION
===================================================== */

if (projectsGrid) {

    projectsGrid.addEventListener(
        "click",
        (event) => {

            /* A repo link is a normal anchor — let the
               browser open it and do nothing else. */

            if (event.target.closest(".repo-link")) {

                return;

            }


            const detailsButton =
                event.target.closest(".details-btn");


            const favoriteButton =
                event.target.closest(".favorite-btn");


            if (detailsButton) {

                openModal(detailsButton.dataset.id);

                return;

            }


            if (favoriteButton) {

                toggleFavorite(favoriteButton.dataset.id);

            }

        }
    );

}


/* =====================================================
   MODAL CLOSE HANDLERS
===================================================== */

if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeModal
    );

}


if (modal) {

    modal.addEventListener(
        "click",
        (event) => {

            if (event.target === modal) {

                closeModal();

            }

        }
    );

}


document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            modal &&
            modal.classList.contains("show")
        ) {

            closeModal();

        }

    }
);


/* =====================================================
   MOBILE NAVIGATION
===================================================== */

if (menuToggle && navLinksEl) {

    menuToggle.addEventListener(
        "click",
        () => {

            navLinksEl.classList.toggle("show");


            const isOpen =
                navLinksEl.classList.contains("show");


            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );


            menuToggle.textContent =
                isOpen
                    ? "✕"
                    : "☰";

        }
    );


    navLinksEl.addEventListener(
        "click",
        (event) => {

            if (event.target.tagName === "A") {

                navLinksEl.classList.remove("show");


                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );


                menuToggle.textContent = "☰";

            }

        }
    );

}


/* =====================================================
   DARK / LIGHT THEME
===================================================== */

const applyTheme = (theme) => {

    document.body.classList.toggle(
        "light-theme",
        theme === "light"
    );


    if (themeToggle) {

        themeToggle.textContent =
            theme === "light"
                ? "🌙"
                : "☀️";

    }

};


const initTheme = () => {

    let savedTheme = null;


    try {

        savedTheme =
            localStorage.getItem(
                STORAGE_KEYS.theme
            );

    } catch (error) {

        savedTheme = null;

    }


    const theme =
        savedTheme === "light" ||
        savedTheme === "dark"

            ? savedTheme

            : "dark";


    applyTheme(theme);

};


if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        () => {

            const nextTheme =
                document.body.classList.contains("light-theme")
                    ? "dark"
                    : "light";


            applyTheme(nextTheme);


            try {

                localStorage.setItem(
                    STORAGE_KEYS.theme,
                    nextTheme
                );

            } catch (error) {

                console.warn(
                    "Unable to save theme.",
                    error
                );

            }

        }
    );

}


/* =====================================================
   CONTACT FORM
===================================================== */

const contactForm =
    document.getElementById("contactForm");


const validators = {

    name: {

        regex: /^[A-Za-z][A-Za-z\s'-]{1,49}$/,

        message:
            "Enter a valid name (at least 2 characters)."

    },


    email: {

        regex: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,

        message:
            "Enter a valid email address."

    },


    message: {

        regex: /^[\s\S]{10,500}$/,

        message:
            "Message should be between 10 and 500 characters."

    }

};


const showFieldState = (
    input,
    errorElement,
    isValid,
    message
) => {

    if (!input || !errorElement) {

        return;

    }


    input.classList.toggle("valid", isValid);

    input.classList.toggle("invalid", !isValid);


    errorElement.textContent =
        isValid
            ? ""
            : message;

};


const validateField = (
    fieldName,
    input,
    errorElement
) => {

    if (
        !input ||
        !errorElement ||
        !validators[fieldName]
    ) {

        return false;

    }


    const validator = validators[fieldName];

    const value = input.value.trim();

    const isValid = validator.regex.test(value);


    showFieldState(
        input,
        errorElement,
        isValid,
        validator.message
    );


    return isValid;

};


if (contactForm) {

    const nameInput =
        document.getElementById("cf-name");

    const emailInput =
        document.getElementById("cf-email");

    const messageInput =
        document.getElementById("cf-message");


    const nameError =
        document.getElementById("cf-name-error");

    const emailError =
        document.getElementById("cf-email-error");

    const messageError =
        document.getElementById("cf-message-error");


    const formSuccess =
        document.getElementById("cf-success");


    const fields = [

        {
            name: "name",
            input: nameInput,
            error: nameError
        },

        {
            name: "email",
            input: emailInput,
            error: emailError
        },

        {
            name: "message",
            input: messageInput,
            error: messageError
        }

    ];


    /* ---- live validation ---- */

    fields.forEach(
        ({ name, input, error }) => {

            if (input && error) {

                input.addEventListener(
                    "input",
                    () => {

                        validateField(name, input, error);

                    }
                );

            }

        }
    );


    /* ---- submit ---- */

    contactForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            const validationResults =
                fields.map(
                    ({ name, input, error }) =>
                        validateField(name, input, error)
                );


            const allValid =
                validationResults.every(Boolean);


            if (!allValid) {

                if (formSuccess) {

                    formSuccess.textContent =
                        "Please fix the errors above before submitting.";

                    formSuccess.classList.remove(
                        "success-message"
                    );

                }

                return;

            }


            const name = nameInput.value.trim();

            const email = emailInput.value.trim();


            if (formSuccess) {

                formSuccess.textContent =
                    `Thanks, ${name}! Your message has been received — I'll reply to ${email} soon.`;

                formSuccess.classList.add(
                    "success-message"
                );

            }


            contactForm.reset();


            fields.forEach(
                ({ input, error }) => {

                    if (input) {

                        input.classList.remove(
                            "valid",
                            "invalid"
                        );

                    }


                    if (error) {

                        error.textContent = "";

                    }

                }
            );

        }
    );

}


/* =====================================================
   INITIALIZATION
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initTheme();

        populateFilterOptions();

        renderProjects(projects);

    }
);