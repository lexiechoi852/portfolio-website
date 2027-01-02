import Link from "next/link";

import ThemeToggle from "./ThemeToggle";

import type { JSX } from "react";

const Navbar = (): JSX.Element => (
  <header className="flex min-h-[10dvh] flex-wrap items-center justify-between gap-x-3">
    <Link className="py-2 font-display text-xl sm:text-2xl" href="/">
      Lexie Choi
    </Link>
    <div className="flex items-center gap-3 font-semibold sm:gap-7 sm:text-lg">
      <nav aria-label="Main" className="flex gap-3 sm:gap-7">
        <Link className="py-2.5 hover:text-accent" href="/#experience">
          Experience
        </Link>
        <Link className="py-2.5 hover:text-accent" href="/#projects">
          Projects
        </Link>
      </nav>
      <ThemeToggle />
    </div>
  </header>
);

export default Navbar;
