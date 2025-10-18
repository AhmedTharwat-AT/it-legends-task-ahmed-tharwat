"use client";

import { Course } from "@/lib/zustand/courseStore";
import { User, Clock, BookOpen, Users, Globe } from "lucide-react";

function CourseMainInfo({ course }: { course: Course }) {
  return (
    <div className="border mb-6 rounded-lg px-4 py-2 flex flex-col">
      <h2 className="sm:text-xl text-base font-semibold mb-4 ">
        Course Materials
      </h2>
      <div className=" divide-y divide-gray-200 flex flex-col">
        <InfoItem
          icon={<User className="h-5 w-5 text-gray-500" />}
          title="Instructor"
          value={course.instructor}
        />
        <InfoItem
          icon={<Clock className="h-5 w-5 text-gray-500" />}
          title="Duration"
          value={course.duration}
        />
        <InfoItem
          icon={<BookOpen className="h-5 w-5 text-gray-500" />}
          title="Lessons"
          value={course.lessons}
        />
        <InfoItem
          icon={<Users className="h-5 w-5 text-gray-500" />}
          title="Enrolled"
          value={course.enrolled}
        />
        <InfoItem
          icon={<Globe className="h-5 w-5 text-gray-500" />}
          title="Language"
          value={course.language}
        />
      </div>
    </div>
  );
}

export default CourseMainInfo;

const InfoItem = ({
  icon,
  title,
  value,
}: {
  icon: any;
  title: string;
  value: string | number;
}) => {
  return (
    <div className=" flex items-center justify-between gap-4 py-2">
      <div className="flex items-center gap-2">
        {icon}
        <p className="text-sm font-semibold font-geist-sans">{title}</p>
      </div>
      <p className="text-gray-600 font-geist-mono">{value}</p>
    </div>
  );
};
