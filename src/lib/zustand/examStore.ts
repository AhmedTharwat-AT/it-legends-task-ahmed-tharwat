import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import initialExamsData from "./data/exams.json";

export interface Question {
  id: number;
  question: string;
  answers: string[];
  correctAnswer: number;
}

export interface Exam {
  id: number;
  courseIds: number[];
  title: string;
  description: string;
  timeInMinutes: number;
  questions: Question[];
}

interface ExamStore {
  exams: Exam[];
  getExam: (examId: number) => Exam | undefined;
  getExamsByCourse: (courseId: number) => Exam | undefined;
}

export const useExamStore = create<ExamStore>()(
  persist(
    immer((set, get) => ({
      exams: initialExamsData,
      getExam: (examId: number) => {
        return get().exams.find((exam) => exam.id === examId);
      },
      getExamsByCourse: (courseId: number) => {
        return get().exams.find((exam) => exam.courseIds.includes(courseId));
      },
    })),
    {
      name: "exam-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
