function Objectives({ items }) {
    return (
      <section className="mt-6 bg-white p-5 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">Objectives</h2>
        <ul className="list-disc pl-5 text-gray-700">
          {items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      </section>
    );
  }
  
  export default Objectives;