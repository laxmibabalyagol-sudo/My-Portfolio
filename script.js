const projects = {
    student: {
        title: "Student Management System",
        description: "Python and MySQL Project",
        points: [
            "Developed an application to manage student records.",
            "Integrated SQL for data storage and retrieval.",
            "Applied modular programming for reusable code.",
            "Used input validation to improve data accuracy."
        ]
    },

    quiz: {
        title: "Online Quiz Application",
        description: "Java Project",
        points: [
            "Created an interactive quiz application using Java.",
            "Implemented score tracking and result evaluation.",
            "Applied error handling and user-friendly design.",
            "Strengthened object-oriented programming skills."
        ]
    },

    library: {
        title: "Library Management System",
        description: "C Programming Project",
        points: [
            "Built a menu-driven program to manage books.",
            "Implemented file input and output operations.",
            "Applied debugging and problem-solving techniques.",
            "Strengthened logical and analytical programming skills."
        ]
    }
};

function showProject(name) {
    const project = projects[name];

    document.getElementById("projectTitle").textContent =
        project.title;

    document.getElementById("projectDescription").textContent =
        project.description;

    const list = document.getElementById("projectList");
    list.innerHTML = "";

    project.points.forEach(function(point) {
        const li = document.createElement("li");
        li.textContent = point;
        list.appendChild(li);
    });

    document.getElementById("projectDetails").classList.add("show");
    document.getElementById("projectDetails").scrollIntoView({
        behavior: "smooth"
    });
}

function closeProject() {
    document.getElementById("projectDetails").classList.remove("show");
}

// Dark and light theme

document.getElementById("themeBtn").addEventListener("click", function() {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        this.textContent = "🌙";
    } else {
        this.textContent = "☀️";
    }
});

// Mobile navigation menu

document.getElementById("menuBtn").addEventListener("click", function() {
    document.getElementById("navbar").classList.toggle("show");
});

// Close mobile menu after clicking a link

document.querySelectorAll("#navbar a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navbar").classList.remove("show");
    });
});

console.log("Laxmi Portfolio Website Loaded Successfully!");