function Experience({ jobs }) {
    return (
      <section className="mt-6 bg-white p-5 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">Experience</h2>
        <div className="space-y-4">
          {jobs.map((j, i) => (
            <div key={i}>
              <div className="flex justify-between">
                <div className="font-medium">{j.role} @ {j.company}</div>
                <div className="text-sm text-gray-500">{j.period}</div>
              </div>
              <div className="text-gray-700 text-sm mt-1">{j.responsibilities}</div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  

  export default Experience