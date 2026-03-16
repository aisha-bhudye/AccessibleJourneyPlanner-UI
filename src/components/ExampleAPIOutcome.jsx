import { useEffect, useState } from "react";


const ExampleAPIOutcome = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        const response = await fetch("http://localhost:8080/", {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const result = await response.json();
        setData(result.blogPosts ?? []);
      } catch (error) {
        // Ignore abort errors (expected during cleanup / StrictMode dev remount)
        if (error.name !== "AbortError") {
          console.error("Error fetching data:", error);
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, []);

  return (
    <div className="min-h-screen w-full bg-gray-950 flex items-center justify-center flex-col gap-10">
      <h1 className="text-5xl font-bold text-gray-100">
        Backend with Express & <span className="text-green-400">Node</span>
      </h1>
      <ul className="rounded-2xl shadow-lg p-5 bg-white space-y-3">
        {data.map((post, index) => (
          <li
            key={post.id ?? post.slug ?? index}
            className="bg-sky-100 p-4 rounded-2xl hover:scale-105 transition-transform"
          >
            <p className="text-xl font-semibold text-gray-800">{post.title}</p>
            <p className="text-sm text-gray-600">{post.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExampleAPIOutcome 