import { useParams, Navigate } from "react-router-dom";

function ProjectDetails({ projects }) {
    const { projectId } = useParams();

    const project = projects.find(
        p => p.id === Number(projectId)
    );

    if (!project) {
        return <Navigate to="/projects" />;
    }

    return (
        <div className="container">
            <h1>{project.name}</h1>

            <p>{project.description}</p>

            <p>Status: {project.status}</p>

            <p>Deadline: {project.deadline}</p>
        </div>
    );
}

export default ProjectDetails;
