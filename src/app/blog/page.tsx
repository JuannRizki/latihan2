import Link from "next/link";
import Navbar from "../components/Navbar"; // sesuaikan path sesuai struktur project-mu

const blogs = [
  { id: "1945", title: "Indonesia-Raya" },
  { id: "2025", title: "Merdeka-Belajar" },
  { id: "3000", title: "NextJS-Future" },
];

export default function BlogList() {
  return (
    <div>
      {/* Navbar di atas */}
      <Navbar />

      {/* Konten halaman */}
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Daftar Blog</h1>
        <ul className="space-y-4">
          {blogs.map((blog) => (
            <li key={blog.id}>
              <Link
                href={`/blog/${blog.id}/${blog.title}`}
                className="block p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
              >
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {blog.title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  ID Blog: {blog.id}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}