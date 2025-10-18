import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { useExamStore } from "./examStore";

export interface Comment {
  id: number;
  name: string;
  text: string;
  createdAt: string;
}

export interface Topic {
  id: number;
  title: string;
  sections: TopicSection[];
}

export interface TopicSection {
  type: string;
  title: string;
  examId?: number;
  questions_count?: number;
  time?: number;
  src?: string;
}

export interface Course {
  id: number;
  img: string;
  title: string;
  description: string;
  progress: number;
  instructor: string;
  duration: string;
  lessons: number;
  enrolled: number;
  language: string;
  comments: Comment[];
  topics: Topic[];
}

interface CourseStore {
  courses: Course[];
  addComment: (courseId: number, text: string, name: string) => void;
}

export const useCourseStore = create<CourseStore>()(
  persist(
    immer((set, get) => ({
      courses: [
        {
          id: 1,
          img: "/course-placeholder.webp",
          title: "Starting SEO as your Home",
          description:
            "Learn the fundamentals of React, including components, state, and hooks.",
          comments: [],
          progress: 72,
          instructor: "John Doe",
          duration: "3 weeks",
          lessons: 5,
          enrolled: 10,
          language: "English",
          topics: [
            {
              id: 1,
              title: "Course Introduction",
              sections: [
                {
                  type: "exam",
                  title: "Course Exam",
                  examId: 1,
                  questions_count: 6,
                  time: 10,
                },
                {
                  type: "file",
                  title: "Course File",
                  src: "/course-placeholder.webp",
                },
              ],
            },
            {
              id: 2,
              title: "Keyword Research",
              sections: [
                {
                  type: "exam",
                  title: "Course Exam",
                  examId: 2,
                  questions_count: 10,
                  time: 10,
                },
                {
                  type: "file",
                  title: "Course File",
                  src: "/course-placeholder.webp",
                },
              ],
            },
            {
              id: 3,
              title: "On-Page SEO",
              sections: [
                {
                  type: "exam",
                  title: "Course Exam",
                  examId: 3,
                  questions_count: 6,
                  time: 10,
                },
                {
                  type: "file",
                  title: "Course File",
                  src: "/course-placeholder.webp",
                },
              ],
            },
          ],
        },
        {
          id: 2,
          img: "/course-placeholder.webp",
          title: "Starting SEO as your Home",
          description:
            "Master advanced JavaScript concepts like closures, promises, and async programming.",
          comments: [],
          progress: 30,
          instructor: "John Doe",
          duration: "1 week",
          lessons: 5,
          enrolled: 10,
          language: "English",
          topics: [
            {
              id: 1,
              title: "Bla bla bla",
              sections: [
                {
                  type: "exam",
                  title: "Course Exam",
                  examId: 2,
                  questions_count: 6,
                  time: 10,
                },
                {
                  type: "file",
                  title: "Course File",
                  src: "/course-placeholder.webp",
                },
              ],
            },
            {
              id: 2,
              title: "Promises",
              sections: [
                {
                  type: "exam",
                  title: "Course Exam",
                  examId: 3,
                  questions_count: 6,
                  time: 10,
                },
                {
                  type: "file",
                  title: "Course File",
                  src: "/course-placeholder.webp",
                },
              ],
            },
            {
              id: 3,
              title: "Async/Await",
              sections: [
                {
                  type: "exam",
                  title: "Course Exam",
                  examId: 1,
                  questions_count: 6,
                  time: 10,
                },
                {
                  type: "file",
                  title: "Course File",
                  src: "/course-placeholder.webp",
                },
              ],
            },
          ],
        },
        {
          id: 3,
          img: "/course-placeholder.webp",
          title: "Starting SEO as your Home",
          description:
            "A comprehensive course covering HTML, CSS, JavaScript, and more.",
          comments: [],
          progress: 66,
          instructor: "John Doe",
          duration: "2 weeks",
          lessons: 8,
          enrolled: 17,
          language: "English",
          topics: [
            {
              id: 1,
              title: "HTML Basics",
              sections: [
                {
                  type: "exam",
                  title: "Course Exam",
                  examId: 1,
                  questions_count: 6,
                  time: 10,
                },
                {
                  type: "file",
                  title: "Course File",
                  src: "/course-placeholder.webp",
                },
              ],
            },
            {
              id: 2,
              title: "CSS Styling",
              sections: [
                {
                  type: "exam",
                  title: "Course Exam",
                  examId: 1,
                  questions_count: 6,
                  time: 10,
                },
                {
                  type: "file",
                  title: "Course File",
                  src: "/course-placeholder.webp",
                },
              ],
            },
            {
              id: 3,
              title: "JavaScript Essentials",
              sections: [
                {
                  type: "exam",
                  title: "Course Exam",
                  examId: 1,
                  questions_count: 6,
                  time: 10,
                },
                {
                  type: "file",
                  title: "Course File",
                  src: "/course-placeholder.webp",
                },
              ],
            },
          ],
        },
      ],
      addComment: (courseId: number, text: string, name: string) =>
        set((state) => {
          const course = state.courses.find((c) => c.id === courseId);
          if (course) {
            course.comments.push({
              id: course.comments.length + 1,
              name,
              text,
              createdAt: new Date().toISOString(),
            });
          }
        }),
    })),
    {
      name: "course-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
