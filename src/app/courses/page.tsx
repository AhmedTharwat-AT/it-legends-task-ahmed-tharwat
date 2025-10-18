"use client";

import { Course, useCourseStore } from "@/lib/zustand/courseStore";
import Image from "next/image";
import Link from "next/link";

export default function CoursePage() {
  const { courses, addComment } = useCourseStore();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center font-geist-sans">
        All Courses
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course: Course) => (
          <Link
            key={course.id}
            href={`/courses/${course.id}`}
            className="border rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <div className="aspect-video h-48 relative w-full">
              <Image
                src={course.img}
                alt={course.title}
                className=" object-cover"
                fill
              />
            </div>
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2 font-geist-sans">
                {course.title}
              </h2>
              <p className="text-gray-600 font-geist-mono">
                {course.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
