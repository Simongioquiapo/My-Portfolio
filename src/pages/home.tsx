import { Link } from "react-router-dom";

function Home() {
    return (  
        <main>
            <p className="greeting">Hello, I am</p>
            <h1>Simon Gio Quiapo</h1>
            <p>BSIT - 3rd Year Student</p>
            
            <p>
                I am a student in Cebu Technological University - Danao Campus.
            </p>

            <Link to="/about">About Me</Link>
            <Link to="/projects">My Projects</Link>
        </main>
    );
}

export default Home;