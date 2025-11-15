function Skills({ skills }) {
    return (
      <section className="mt-6 bg-white p-5 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">Professional Skills</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((s, i) => (
            <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
              {s}
            </span>
          ))}
        </div>
      </section>
    );
  }

  export default Skills