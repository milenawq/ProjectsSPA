import { Link } from "react-router-dom";

function Projects({ projects }) {
    return (
        <div className="container">
            <h1>My Projects</h1>

            <div className="projects-list">
                {projects.map(project => (
                    <div className="project-card" key={project.id}>
                        <h2>{project.name}</h2>

                        <p>{project.description}</p>

                        <p>Status: {project.status}</p>

                        <Link to={`/projects/${project.id}`}>
                            View Details
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Projects;
