"use client";

import { X } from "lucide-react";
import { useEffect } from "react";

type Props = {
  file: string;
  onClose: () => void;
};

export default function FullScreenPdfViewer({ file, onClose }: Props) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      {/* Background overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* PDF viewer container */}
      <div className="fixed inset-0 z-50 flex flex-col pointer-events-none">
        <div className="p-4">
          <button
            onClick={onClose}
            className="p-2 text-white bg-black/50 hover:bg-red-500/80 rounded-full transition"
          >
            <X size={28} />
          </button>
        </div>

        <div className="flex-1 overflow-hidden px-4 pb-4 pointer-events-auto">
          <iframe
            src={file}
            className="w-full h-full border-0 rounded-lg shadow-2xl"
            title="PDF Viewer"
          />
        </div>
      </div>
    </>
  );
}
