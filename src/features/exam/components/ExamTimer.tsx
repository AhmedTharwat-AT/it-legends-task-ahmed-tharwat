"use client";

import { useTimer } from "react-timer-hook";
import { Clock } from "lucide-react";
import { useState } from "react";

function ExamTimer({
  examTime,
  onExpire,
  examId,
}: {
  examTime: number;
  onExpire: () => void;
  examId: number;
}) {
  const [startTime] = useState<Date>(() => {
    const savedTime = localStorage.getItem("timer-" + examId);

    if (savedTime) {
      const time = new Date(savedTime);
      return time;
    } else {
      const newTime = new Date();
      newTime.setSeconds(newTime.getSeconds() + examTime * 60);
      localStorage.setItem("timer-" + examId, newTime.toISOString());
      return newTime;
    }
  });

  const { seconds, minutes, hours } = useTimer({
    expiryTimestamp: startTime,
    onExpire: onExpire,
  });

  const isLowTime = minutes === 0 && hours === 0 && seconds <= 60;

  return (
    <div
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-lg font-semibold ${
        isLowTime ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
      }`}
    >
      <Clock size={20} />
      <span>
        {String(hours).padStart(2, "0")}:{String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </span>
    </div>
  );
}

export default ExamTimer;
