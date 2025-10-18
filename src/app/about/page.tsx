import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center font-geist-sans">
        About Us
      </h1>
      <p className="text-lg text-gray-700 mb-4 font-geist-sans">
        We are passionate about empowering learners with high-quality,
        accessible education. Our platform offers a variety of courses taught by
        industry experts to help you achieve your goals.
      </p>
      <p className="text-lg text-gray-700 mb-4 font-geist-sans">
        Founded in 2025, our mission is to make learning engaging and effective
        for everyone, from beginners to advanced professionals.
      </p>
      <div className="text-center">
        <Link
          href="/courses"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-geist-sans"
        >
          Explore Our Courses
        </Link>
      </div>
    </div>
  );
}
