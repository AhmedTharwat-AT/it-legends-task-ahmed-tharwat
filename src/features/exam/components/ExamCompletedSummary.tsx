import { Exam } from "@/lib/zustand/examStore";

function ExamCompletedSummary({
  percentage,
  score,
  exam,
  answers,
  onClose,
}: {
  percentage: number;
  score: number;
  exam: Exam;
  answers: { [key: number]: number };
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0   bg-white z-50 flex items-center justify-center   ">
      <div className="container max-h-screen max-w-4xl overscroll-contain overflow-y-auto w-full text-center p-4">
        <div className="pb-6 flex flex-col items-center gap-6">
          <div
            className={`flex items-center justify-center w-24 h-24 rounded-full  ${
              percentage >= 70 ? "bg-green-100" : "bg-red-100"
            }`}
          >
            <span
              className={`text-3xl font-bold ${
                percentage >= 70 ? "text-green-600" : "text-red-600"
              }`}
            >
              {percentage}%
            </span>
          </div>

          <h2 className="text-3xl font-bold pb-2">Exam Completed!</h2>
          <p className="text-gray-600 text-lg">
            You scored {score} out of {exam.questions.length}
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 ">
          <h3 className="font-semibold pb-4 text-lg">Review Your Answers</h3>
          <div className="flex flex-col gap-4 text-left">
            {exam.questions.map((q, idx) => {
              const userAnswer = answers?.[q.id];
              const isCorrect = userAnswer === q.correctAnswer;
              return (
                <div
                  key={q.id}
                  className={`p-4 flex flex-col gap-4 rounded-md border-2 ${
                    isCorrect
                      ? "border-green-200 bg-green-50"
                      : "border-red-200 bg-red-50"
                  }`}
                >
                  <p className="font-medium ">
                    Question {idx + 1}: {q.question}
                  </p>
                  <div className="text-sm flex flex-col gap-1">
                    <p
                      className={isCorrect ? "text-green-700" : "text-red-700"}
                    >
                      Your answer: {q.answers[userAnswer]}
                    </p>
                    {!isCorrect && (
                      <p className="text-green-700">
                        Correct answer: {q.answers[q.correctAnswer]}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={onClose}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Close Exam
        </button>
      </div>
    </div>
  );
}

export default ExamCompletedSummary;
