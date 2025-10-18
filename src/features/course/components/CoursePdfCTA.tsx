"use client";

import { Book } from "lucide-react";
import { useState } from "react";
import FullScreenPdfViewer from "@/app/components/FullScreenPdfViewer";

function CoursePdfCTA({ title }: { title: string }) {
  const [open, setOpen] = useState(false);

  function handleViewPdf() {
    setOpen(true);
  }

  return (
    <>
      <button className="flex items-center gap-2 py-2" onClick={handleViewPdf}>
        <Book size={20} className="opacity-50" />
        <p className="text-sm sm:text-base">{title}</p>
      </button>

      {open && (
        <FullScreenPdfViewer
          file="/Ahmed Tharwat resume.pdf"
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

export default CoursePdfCTA;
