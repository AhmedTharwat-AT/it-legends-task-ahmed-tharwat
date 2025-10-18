import { AlertCircle } from "lucide-react";

function ConfirmDialog({
  isOpen,
  onConfirm,
  onCancel,
  text,
  title,
  confirmText,
}: {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  text?: string;
  title?: string;
  confirmText?: string;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50  flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex items-start gap-3 mb-4">
          <AlertCircle className="text-amber-500 flex-shrink-0" size={24} />
          <div>
            <h3 className="text-lg font-semibold mb-2">
              {title || "Submit Exam?"}
            </h3>
            <p className="text-gray-600 text-sm">
              {text ||
                "Are you sure you want to submit your exam? You won't be able to change your answers after submission."}
            </p>
          </div>
        </div>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            {confirmText || "Submit Exam"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
