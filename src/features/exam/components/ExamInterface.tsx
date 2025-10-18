"use client ";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ConfirmDialog from "./ConfirmDialog";
import ExamTimer from "./ExamTimer";
import { Exam } from "@/lib/zustand/examStore";
import ExamCompletedSummary from "./ExamCompletedSummary";
import { toast } from "sonner";

function ExamInterface({
  exam,
  onClose,
}: {
  exam: Exam | undefined;
  onClose: () => void;
}) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState<null | number>(null);

  const questionsDots = useRef<HTMLButtonElement[]>([]);

  const handleTimeExpire = async () => {
    if (!isSubmitted) {
      // a delay incase the timer expired and the answers are not fetch from localstorage yet
      await new Promise((resolve) => setTimeout(() => resolve, 1000));
      handleSubmit();
    }
  };

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    if (isSubmitted) return;

    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }));

    // presist answers in local storage
    localStorage.setItem(
      "answers-" + exam?.id,
      JSON.stringify({ ...answers, [questionId]: answerIndex })
    );
  };

  const allQuestionsAnswered = exam?.questions.every(
    (q) => answers[q.id] !== undefined
  );

  const handleSubmitClick = () => {
    setShowConfirm(true);
  };

  const handleSubmit = () => {
    let correctCount = 0;
    exam?.questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    localStorage.removeItem("timer-" + exam?.id);
    localStorage.removeItem("answers-" + exam?.id);

    setShowConfirm(false);
    setIsSubmitted(true);
    setScore(correctCount);
  };

  // check if answers are already saved
  useEffect(() => {
    if (!exam) {
      toast("Exam not found", { duration: 5000 });
      onClose();
      return;
    }

    try {
      const savedAnswers = localStorage.getItem("answers-" + exam.id);
      if (savedAnswers) {
        setAnswers(JSON.parse(savedAnswers));
      }
    } catch (error) {
      console.log(error);
    }
  }, [exam?.id]);

  const currentQ = exam?.questions[currentQuestion];

  if (!exam) return null;

  if (isSubmitted && score !== null) {
    const percentage = Math.round((score / exam?.questions.length) * 100);

    return (
      <ExamCompletedSummary
        percentage={percentage}
        score={score}
        exam={exam}
        answers={answers}
        onClose={onClose}
      />
    );
  }

  return (
    <>
      <div className="fixed  inset-0 bg-white z-50 flex flex-col ">
        {/* Header */}
        <div className="border-b bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Close exam"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex-1 text-center hidden lg:block">
              <h1 className="text-xl font-bold">{exam.title}</h1>
              <p className="text-sm text-gray-600">{exam.description}</p>
            </div>

            <ExamTimer
              examTime={exam.timeInMinutes}
              onExpire={handleTimeExpire}
              examId={exam.id}
            />
          </div>
        </div>

        {/* Question Dots Navigation */}
        <div className="border-b max-w-screen overscroll-contain overflow-x-auto bg-gray-50 py-4 flex">
          <div className="flex container items-center justify-center gap-2 min-w-fit ">
            {exam.questions.map((q, idx) => (
              <button
                key={q.id}
                ref={(el) => {
                  if (el) questionsDots.current[idx] = el;
                }}
                onClick={(e) => {
                  setCurrentQuestion(idx);
                  e.currentTarget.scrollIntoView({ behavior: "smooth" });
                }}
                className={`size-10 shrink-0 rounded-full font-semibold transition-all ${
                  currentQuestion === idx
                    ? "bg-blue-600 text-white "
                    : answers[q.id] !== undefined
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Question Content */}
        <div className="flex-1 overflow-y-auto bg-blue-100">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                  Question {currentQuestion + 1} of {exam.questions.length}
                </span>
                <h2 className="text-2xl font-bold mb-6">
                  {currentQ?.question}
                </h2>
              </div>

              <div className="space-y-3">
                {currentQ?.answers.map((answer, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswerSelect(currentQ?.id, idx)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      answers[currentQ?.id] === idx
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          answers[currentQ?.id] === idx
                            ? "border-blue-600 bg-blue-600"
                            : "border-gray-300"
                        }`}
                      >
                        {answers[currentQ?.id] === idx && (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className="text-base">{answer}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="border-t bg-white shadow-lg">
          <div className="container mx-auto gap-2 py-4 flex items-center justify-between">
            <button
              onClick={() => {
                setCurrentQuestion((prev) => Math.max(0, prev - 1));
                questionsDots?.current[currentQuestion].scrollIntoView({
                  behavior: "smooth",
                });
              }}
              disabled={currentQuestion === 0}
              className="p-2 text-sm sm:text-base rounded-lg border-2 border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft />
            </button>

            <div className="sm:text-sm text-xs text-gray-600 max-sm:hidden">
              {Object.keys(answers).length} of {exam.questions.length} answered
            </div>

            {/* {currentQuestion === exam.questions.length - 1 ? ( */}
            <button
              onClick={handleSubmitClick}
              disabled={!allQuestionsAnswered}
              className="sm:px-6 px-3 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
            >
              Submit Exam
            </button>

            {/* ) : ( */}
            <button
              onClick={() => {
                setCurrentQuestion((prev) =>
                  Math.min(exam.questions.length - 1, prev + 1)
                );
                questionsDots?.current[currentQuestion].scrollIntoView({
                  behavior: "smooth",
                });
              }}
              disabled={currentQuestion === exam.questions.length - 1}
              className="p-2 text-sm sm:text-base rounded-lg border-2 border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight />
            </button>
            {/* )} */}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showConfirm}
        onConfirm={handleSubmit}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
}

export default ExamInterface;
