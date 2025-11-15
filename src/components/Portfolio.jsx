function Portfolio({ projects }) {
    return (
      <section className="mt-6 bg-white p-5 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">Portfolio</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((p, i) => (
            <article key={i} className="p-3 border rounded">
              <div className="font-medium">{p.title}</div>
              <div className="text-sm text-gray-600">{p.tech}</div>
              <p className="text-gray-700 mt-2 text-sm">{p.summary}</p>
              {p.link && (
                <a href={p.link} className="text-sm block mt-2 underline" target="_blank" rel="noreferrer">Live / Repo</a>
              )}
            </article>
          ))}
        </div>
      </section>
    );
  }
  
  export default Portfolio;