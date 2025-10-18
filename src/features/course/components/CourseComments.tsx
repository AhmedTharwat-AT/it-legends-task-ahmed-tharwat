"use client";

import CardTitle from "@/app/components/CardTitle";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Comment, useCourseStore } from "@/lib/zustand/courseStore";
import { ArrowRight } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";

function CourseComments({ comments }: { comments: Comment[] }) {
  const [commentText, setCommentText] = useState("");
  const { courses, addComment } = useCourseStore();

  const resolvedParams = useParams();
  const courseId = Number(resolvedParams.courseId);

  const handleAddComment = () => {
    if (commentText.trim()) {
      addComment(courseId, commentText, "Ahmed Tharwat");
      setCommentText("");
    }
  };

  return (
    <div className="">
      <CardTitle title="Comments" />

      {comments.length === 0 ? (
        <p className="text-gray-500 sm:text-base text-sm">No comments yet.</p>
      ) : (
        <ul className="space-y-2">
          {comments.map((comment) => (
            <li key={comment.id} className="border-b py-2 flex gap-4">
              <div className="size-12 rounded-full bg-gray-300" />
              <div>
                <p className="text-gray-900">{comment.name}</p>
                <p className="text-gray-600">{comment.text}</p>
                <p className="text-sm text-gray-400">
                  {new Date(comment.createdAt).toLocaleString()}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-col gap-4">
        <Textarea
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Add a comment..."
        />
        <Button
          className="w-fit bg-green-700 hover:bg-green-800 rounded-xs has-[>svg]:px-6 max-w-full  py-3 h-auto"
          onClick={handleAddComment}
        >
          Submit Review <ArrowRight />
        </Button>
      </div>
    </div>
  );
}

export default CourseComments;
