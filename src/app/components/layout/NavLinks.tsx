"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Courses",
    href: "/courses",
  },
  {
    title: "About",
    href: "/about",
  },
];

function NavLinks({ linkClassName }: { linkClassName?: string }) {
  const pathname = usePathname();

  return (
    <>
      {links.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn("", {
              "underline font-bold": isActive,
            })}
          >
            <li>{item.title}</li>
          </Link>
        );
      })}
    </>
  );
}

export default NavLinks;
