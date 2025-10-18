"use client";

import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

type ParamsMap = {
  courseId: string;
};

const mapParamsToText: ParamsMap = {
  courseId: "Course Details",
};

function BreadCrumb() {
  const pathname = usePathname();
  const params = useParams();
  const pages = pathname.split("/").filter(Boolean);
  const paramsKeys = Object.keys(params) as (keyof ParamsMap)[];

  return (
    <div className="flex gap-2 py-4 text-xs sm:text-base">
      <Link
        href="/"
        className="capitalize opacity-80 hover:opacity-100 transition-all"
      >
        Home
      </Link>

      {pages.map((page, index) => {
        let usedParams = 0;
        let current = "";
        if (isFinite(Number(page))) {
          const paramKey = paramsKeys[usedParams];
          current =
            paramKey && mapParamsToText[paramKey]
              ? mapParamsToText[paramKey]
              : page;
          usedParams++;
        } else {
          current = page;
        }

        return (
          <div key={page} className="flex items-center gap-2">
            {index < pages.length && (
              <ChevronRight size={14} className="mt-0.5" />
            )}
            <Link
              href={"/" + pages.slice(0, index + 1).join("/")}
              className={cn(
                "capitalize opacity-80 hover:opacity-100 transition-all",
                {
                  "font-medium": index === pages.length - 1,
                }
              )}
            >
              {current}
            </Link>
          </div>
        );
      })}
    </div>
  );
}

export default BreadCrumb;
