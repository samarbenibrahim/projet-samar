const projects = document.querySelectorAll(".project");
projects.forEach(project => {
    project.addEventListener("mouseenter", () => {
        project.style.boxShadow = "0 30px 60px rgba(56,189,248,0.4)";
    });

    project.addEventListener("mouseleave", () => {
        project.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)";
    });
});
