async function loadProjects() {
  try {
    const response = await fetch(
      "http://localhost:3000/projects"
    );

    const projects = await response.json();

    const container =
      document.getElementById("projects-container");

    container.innerHTML = "";

    projects.forEach(project => {

      container.innerHTML += `
        <div class="project-card">

          <h3>${project.title}</h3>

          <p>${project.description}</p>

          <p>
            <strong>Tech:</strong>
            ${project.technologies}
          </p>

        </div>
      `;
    });

  } catch (error) {
    console.error(error);
  }
}

loadProjects();