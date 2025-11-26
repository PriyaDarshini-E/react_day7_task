import React from "react";

const Notes = () => {
  return (
    <>
      <div className="bg-gray-100 text-gray-900 p-6 min-h-screen">
        <div className="max-w-4xl mx-auto bg-white shadow-xl p-8 rounded-xl">
          <h1 className="text-4xl font-bold text-blue-600 mb-6">
            📘 React useEffect - Complete Notes
          </h1>

          {/* What is useEffect */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">
              ✨ What is <code>useEffect</code>?
            </h2>
            <p className="leading-relaxed">
              <code>useEffect</code> is a React Hook that lets you perform{" "}
              <span className="font-semibold">side effects</span> in your
              component. These are actions that happen{" "}
              <span className="underline">outside</span> the normal UI rendering
              flow.
            </p>

            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500 mt-4">
              <strong>Side effects examples:</strong>
              <ul className="list-disc ml-6 mt-2">
                <li>Fetching API data</li>
                <li>Updating the document title</li>
                <li>Setting timers (setTimeout, setInterval)</li>
                <li>Adding event listeners</li>
                <li>Storing values in localStorage</li>
              </ul>
            </div>
          </section>

          {/* Basic Syntax */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">📌 Basic Syntax</h2>

            <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-auto">
{`useEffect(() => {
// code to run
}, [dependencies]);`}
            </pre>

            <p className="mt-3">
              The function inside <code>useEffect</code> runs based on the{" "}
              <strong>dependency array</strong>.
            </p>
          </section>

          {/* Case 1 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">
              ⭐ Case 1: No Dependency Array
            </h2>

            <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-auto">
{`useEffect(() => {
  console.log("Runs on every render");
});`}
            </pre>

            <p className="mt-3">⚡ Runs every time the component renders.</p>
          </section>

          {/* Case 2 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">
              ⭐ Case 2: Empty Dependency Array
            </h2>

            <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-auto">
{`useEffect(() => {
  console.log("Runs only once — on mount");
}, []);`}
            </pre>

            <p className="mt-3">
              🎯 Runs only one time after the component loads (like
              componentDidMount).
            </p>
          </section>

          {/* Case 3 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">
              ⭐ Case 3: With Dependencies
            </h2>

            <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-auto">
{`useEffect(() => {
  console.log("Runs when 'count' changes");
}, [count]);`}
            </pre>

            <p className="mt-3">
              🎯 Runs whenever the listed dependencies change.
            </p>
          </section>

          {/* Cleanup */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">🧹 Cleanup Function</h2>

            <p>
              Cleanup is used when your component needs to remove something
              before re-running or unmounting (like clearing intervals or
              removing event listeners).
            </p>

            <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-auto">
{`useEffect(() => {
  const interval = setInterval(() => {
    console.log("running...");
  }, 1000);

  return () => {
    clearInterval(interval);
    console.log("cleanup done");
  };
}, []);`}
            </pre>
          </section>

          {/* Real Examples */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">
              💡 Real UseEffect Examples
            </h2>

            <h3 className="text-xl font-semibold mt-4">
              1️⃣ Update Document Title
            </h3>
            <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-auto">
{`useEffect(() => {
  document.title = "React App";
}, []);`}
            </pre>

            <h3 className="text-xl font-semibold mt-6">2️⃣ Fetch API Data</h3>
            <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-auto">
{`useEffect(() => {
  fetch("https://api.example.com/users")
    .then(res => res.json())
    .then(data => setUsers(data));
}, []);`}
            </pre>

            <h3 className="text-xl font-semibold mt-6">
              3️⃣ Run When State Changes
            </h3>
            <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-auto">
{`useEffect(() => {
  console.log("Count changed!");
}, [count]);`}
            </pre>
          </section>

          {/* Summary Table */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">📝 Summary Table</h2>

            <table className="w-full border border-gray-300">
              <tbody>
                <tr className="bg-gray-200">
                  <th className="p-3 border">Dependency</th>
                  <th className="p-3 border">When it Runs?</th>
                </tr>

                <tr>
                  <td className="p-3 border">No array</td>
                  <td className="p-3 border">Every render</td>
                </tr>

                <tr>
                  <td className="p-3 border">[]</td>
                  <td className="p-3 border">Only once (on mount)</td>
                </tr>

                <tr>
                  <td className="p-3 border">[state]</td>
                  <td className="p-3 border">When state/prop changes</td>
                </tr>
              </tbody>
            </table>
          </section>

          <footer className="text-center mt-12 text-gray-600">
            © React useEffect Notes
          </footer>
        </div>
      </div>
    </>
  );
};

export default Notes;
