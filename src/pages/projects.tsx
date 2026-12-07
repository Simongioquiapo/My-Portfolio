import ProjectCard from "../components/projectcard";

function Projects() {
    return (
        <main>
            <h1>Projects</h1>

            <ProjectCard
                title="BANGS STORE"
                description="An online store that allows users to browse and purchase designer bags. Users can view product details, add items to their cart, and complete the checkout process."
                tech="Java"
            />
            
            <ProjectCard
                title="Boba Haven"
                description="A web application that allows users to order boba drinks online. Users can browse the menu, add items to their cart, and place orders for delivery. generate receipts and track order status."
                tech="HTML & CSS, Javascript, MVC, C#"
            />

            <ProjectCard
                title="Tindahan Namo (Paused Project)"
                description="An Online Store that allows users to browse and purchase products. Users can view product details, add items to their cart, and complete the checkout process."
                tech="HTML & CSS, Javascript"
            />
        </main>
    );
}

export default Projects;