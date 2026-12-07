import {useState} from "react";

function GuestBook(){
    const [waves, setWaves] = useState(0);
    const [name, setName] = useState("");

    let greeting = "Hi, Visitor";
    if (name !== "") {
        greeting = "Hi, " + name + "! Thanks for visiting my portfolio! :D";
    }

    return (
        <main>
            <h1>Guest Book</h1>
            <p>Welcome to the Guest Book! Thanks for visiting. Say hello before you go!</p>

            <div className = "card">
                <button className="btn-secondary" onClick={() => setWaves(waves + 1)}>👋 Click here to wave!</button>
                <p>You have waved {waves} times!</p>
            </div>

            <div className = "card">
                <label htmlFor="name">Enter your name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <p>{greeting}</p>
            </div>
        </main>
    );
}

export default GuestBook;