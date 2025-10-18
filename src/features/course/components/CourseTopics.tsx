import CardTitle from "@/app/components/CardTitle";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Topic } from "@/lib/zustand/courseStore";
import CourseExamCTA from "./CourseExamCTA";
import CoursePdfCTA from "./CoursePdfCTA";
import CourseProgress from "./CourseProgress";

function CourseTopics({
  topics,
  isVideoFullWidth,
  progress,
}: {
  topics: Topic[];
  isVideoFullWidth: boolean;
  progress: number;
}) {
  return (
    <div className={isVideoFullWidth ? "w-full" : "w-full lg:w-1/4"}>
      <CourseProgress progress={progress} />

      <CardTitle title="Topics for this course" />

      <Accordion
        type="multiple"
        className="w-full space-y-4"
        defaultValue={topics.map((topic) => `topic-${topic.id}`)}
      >
        {topics.map((topic) => (
          <AccordionItem
            key={topic.id}
            defaultChecked
            value={`topic-${topic.id}`}
          >
            <AccordionTrigger className="">{topic.title}</AccordionTrigger>
            <AccordionContent className="flex flex-col divide-y divide-gray-200 p-2">
              {topic.sections.map((section, index) =>
                section.type === "exam" ? (
                  <CourseExamCTA
                    key={index}
                    title={section.title}
                    questionsCount={section.questions_count}
                    time={section.time}
                    examId={section.examId}
                  />
                ) : (
                  <CoursePdfCTA key={index} title={section.title} />
                )
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export default CourseTopics;
