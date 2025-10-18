"use client";

import BreadCrumb from "@/app/components/layout/BreadCrumb";
import CourseComments from "@/features/course/components/CourseComments";
import CourseMainInfo from "@/features/course/components/CourseMainInfo";
import CourseTopics from "@/features/course/components/CourseTopics";
import VideoPlayer from "@/features/course/components/VideoPlayer";
import { Course, useCourseStore } from "@/lib/zustand/courseStore";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function CourseDetailsPage() {
  const resolvedParams = useParams();
  const [isVideoFullWidth, setIsVideoFullWidth] = useState(false);

  const { courses } = useCourseStore();

  const courseId = Number(resolvedParams.courseId);
  const course = courses.find((c: Course) => c.id === courseId);

  if (!course) {
    return <div className="container py-8">Course not found</div>;
  }

  return (
    <div className="container mx-auto  sm:py-8 py-4">
      <BreadCrumb />

      <h1 className="sm:text-3xl text-lg font-bold mb-4 ">{course.title}</h1>

      <div
        className={
          isVideoFullWidth ? "flex flex-col" : "flex flex-col lg:flex-row gap-8"
        }
      >
        <div
          className={`space-y-6 ${
            isVideoFullWidth ? "w-full" : "w-full lg:w-3/4"
          }`}
        >
          {/* Video Section */}
          <VideoPlayer
            setIsVideoFullWidth={setIsVideoFullWidth}
            isVideoFullWidth={isVideoFullWidth}
          />

          {/* Course Information */}
          <CourseMainInfo course={course} />

          {/* Topics Sidebar */}
          {isVideoFullWidth && (
            <CourseTopics
              topics={course.topics}
              progress={course.progress}
              isVideoFullWidth={isVideoFullWidth}
            />
          )}

          {/* Comments Section */}
          <CourseComments comments={course.comments} />
        </div>

        {/* Topics Sidebar */}

        {!isVideoFullWidth && (
          <CourseTopics
            topics={course.topics}
            progress={course.progress}
            isVideoFullWidth={isVideoFullWidth}
          />
        )}
      </div>
    </div>
  );
}
