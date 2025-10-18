import Link from "next/link";
import NavLinks from "./NavLinks";

function Header() {
  return (
    <header className="flex bg-gray-200 ">
      <div className="container flex items-center justify-between h-16 sm:h-20">
        <div>
          <Link href={"/"} className="font-bold text-lg sm:text-2xl">
            CoursesSite
          </Link>
        </div>

        <nav>
          <ul className="flex items-center gap-4 text-sm sm:text-lg">
            <NavLinks />
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
