import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-6 font-geist-sans">
        Welcome to Our Learning Platform
      </h1>
      <p className="text-lg text-center mb-8 font-geist-sans">
        Explore our wide range of courses or learn more about us.
      </p>
      <div className="flex justify-center gap-4">
        <Link
          href="/courses"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-geist-sans"
        >
          View Courses
        </Link>
        <Link
          href="/about"
          className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition font-geist-sans"
        >
          About Us
        </Link>
      </div>
    </div>
  );
}
