"use client";

import { useEffect, useRef, useState } from "react";

function CourseProgress({ progress }: { progress: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (progressRef.current) {
      observer.observe(progressRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={progressRef}
      className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-4"
    >
      <div
        className={`h-full bg-green-600 rounded-full transition-all duration-1000 ease-out`}
        style={{ width: isVisible ? `${clampedProgress}%` : "0%" }}
      />
    </div>
  );
}

export default CourseProgress;
