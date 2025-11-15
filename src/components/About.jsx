function About({ text }) {
    return (
    <section className="mt-6 bg-white p-5 rounded-lg shadow">
    <h2 className="text-xl font-semibold mb-2">About Me</h2>
    <p className="text-gray-700">{text}</p>
    </section>
    );
    }
    
    export default About;