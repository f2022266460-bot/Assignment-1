function Education({ schools }) {
    return (
      <section className="mt-6 bg-white p-5 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">Education</h2>
        <div className="space-y-3">
          {schools.map((s, i) => (
            <div key={i} className="">
              <div className="flex justify-between">
                <div className="font-medium">{s.degree} — {s.institution}</div>
                <div className="text-sm text-gray-500">{s.period}</div>
              </div>
              <div className="text-sm text-gray-700">{s.details}</div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  
  export default Education;