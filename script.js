// =================================
// 1. MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {
link.addEventListener("click", () => {
navLinks.classList.remove("active");
});
});

// =================================
// 2. PROJECT INFORMATION
// =================================

const projectData = {

wedding: {
    title: "Wedding & Birthday Photography Service",
    description:
        "A web-based photography service project developed using Java, J2EE and MySQL.",
    features: [
        "Photography service website",
        "Wedding and birthday service concept",
        "Java-based web application"
    ]
},

spirit: {
    title: "Spirit Animal Selector",
    description:
        "A personality-based application developed using Python and Django to help users discover their spirit animal.",
    features: [
        "Interactive personality-based experience",
        "Spirit animal selection concept",
        "Django-based web application"
    ]
},

budget: {
    title: "Budget Tracker",
    description:
        "An Android application developed using Kotlin and SQLite for personal budget and expense tracking.",
    features: [
        "Android mobile application",
        "Local SQLite database",
        "Personal budget tracking"
    ]
}
};

// =================================
// 3. OPEN PROJECT DETAILS
// =================================

function showProject(projectName) {

const project = projectData[projectName];

if (!project) return;

document.getElementById("modalTitle").textContent =
    project.title;

document.getElementById("modalDescription").textContent =
    project.description;

const featuresContainer =
    document.getElementById("modalFeatures");

featuresContainer.innerHTML = `
    <h4>Project Highlights</h4>
    <ul>
        ${project.features.map(feature =>
            `<li>${feature}</li>`
        ).join("")}
    </ul>
`;

const modal = document.getElementById("projectModal");

modal.classList.add("active");
modal.setAttribute("aria-hidden", "false");

document.body.style.overflow = "hidden";
}

// =================================
// 4. CLOSE PROJECT DETAILS
// =================================

function closeProject() {

const modal = document.getElementById("projectModal");

modal.classList.remove("active");
modal.setAttribute("aria-hidden", "true");

document.body.style.overflow = "";
}

// Close modal when clicking outside

document.getElementById("projectModal")
.addEventListener("click", (event) => {

    if (event.target.id === "projectModal") {
        closeProject();
    }

});
// Close modal using Escape key

document.addEventListener("keydown", (event) => {

if (event.key === "Escape") {
    closeProject();
}
});

// =================================
// 5. AUTOMATIC FOOTER YEAR
// =================================

document.getElementById("year").textContent =
new Date().getFullYear();