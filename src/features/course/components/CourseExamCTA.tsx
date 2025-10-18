"use client";

import ConfirmDialog from "@/features/exam/components/ConfirmDialog";
import { useExamStore } from "@/lib/zustand/examStore";
import { Book, Loader } from "lucide-react";
import dynamic from "next/dynamic";
import { Suspense, useState } from "react";
const ExamInterface = dynamic(
  () => import("@/features/exam/components/ExamInterface")
);

function CourseExamCTA({
  title,
  questionsCount,
  time,
  examId,
}: {
  title: string;
  questionsCount?: number;
  time?: number;
  examId?: number;
}) {
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [showExam, setShowExam] = useState(false);

  const { getExam } = useExamStore();

  const exam = getExam(examId || 0);

  return (
    <>
      <button
        onClick={() => setConfirmDialog(true)}
        className="flex items-center justify-between gap-4 py-2"
      >
        <div className="flex items-center gap-2">
          <Book size={20} className="opacity-50" />
          <p className="text-sm sm:text-base">{title}</p>
        </div>

        <div className="flex flex-col  gap-1">
          <span className="p-2 text-xs uppercase rounded-md bg-green-50 text-green-600">
            {questionsCount || 0} questions
          </span>
          <span className="p-2 text-xs uppercase rounded-md bg-red-50 text-red-600">
            {time || 0} minutes
          </span>
        </div>
      </button>

      <ConfirmDialog
        isOpen={confirmDialog}
        onConfirm={() => {
          setShowExam(true);
          setConfirmDialog(false);
        }}
        onCancel={() => setConfirmDialog(false)}
        title="Take Exam"
        text="Are you sure you want to take this exam?"
        confirmText="Take Exam"
      />

      <Suspense
        fallback={
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
            <Loader size={42} className="animate-spin stroke-white" />
          </div>
        }
      >
        {showExam && (
          <ExamInterface exam={exam} onClose={() => setShowExam(false)} />
        )}
      </Suspense>
    </>
  );
}

export default CourseExamCTA;
