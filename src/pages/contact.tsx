function Contact() {
    return (
        <main>
            <h1>Contact</h1>
            <p>Feel free to reach out to me via email or social media!</p>
            <p>Email: <a href="mailto:simongioquiapo522@gmail.com">simongioquiapo522@gmail.com</a></p>
            <p>Facebook: <a href="https://www.facebook.com/smngiooo" target="_blank" rel="noopener noreferrer">Simon Gio</a></p>

            <form>
                <label htmlFor="name">Name:</label>
                <input type="text" id="name" name="name" />

                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" />

                <label htmlFor="message">Message:</label>
                <textarea rows={5} id="message" name="message"></textarea>

                <button type="submit">Send</button>
            </form>
        </main>
    );
}

export default Contact; 