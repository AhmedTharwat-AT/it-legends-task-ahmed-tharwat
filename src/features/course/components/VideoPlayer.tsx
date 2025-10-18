"use client";

import { Button } from "@/components/ui/button";
import { Maximize2, Minimize2 } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

function VideoPlayer({
  isVideoFullWidth,
  setIsVideoFullWidth,
}: {
  isVideoFullWidth: boolean;
  setIsVideoFullWidth: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div className="relative aspect-video ">
      <video
        src="/sample-video.mp4"
        controls
        className="w-full h-full object-cover rounded-lg"
      />
      <Button
        variant="outline"
        size="icon"
        className="absolute top-4 right-4 max-lg:hidden"
        onClick={() => setIsVideoFullWidth(!isVideoFullWidth)}
      >
        {isVideoFullWidth ? (
          <Minimize2 className="h-4 w-4" />
        ) : (
          <Maximize2 className="h-4 w-4" />
        )}
      </Button>
    </div>
  );
}

export default VideoPlayer;
