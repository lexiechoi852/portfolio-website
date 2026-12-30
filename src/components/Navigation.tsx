import Link from "next/link";

import DownIcon from "./icons/DownIcon";
import UpIcon from "./icons/UpIcon";

import type { JSX } from "react";

interface NavigationProps {
  next?: string | null;
  showTop?: boolean;
}

const linkStyle = "flex size-11 items-center justify-center hover:text-accent";

const Navigation = ({
  next = null,
  showTop = false,
}: NavigationProps): JSX.Element => (
  <div className="absolute right-0 bottom-6 hidden flex-col gap-3 lg:flex">
    {showTop ? (
      <Link aria-label="Back to top" className={linkStyle} href="#top">
        <UpIcon />
      </Link>
    ) : null}
    {next ? (
      <Link aria-label="Next section" className={linkStyle} href={next}>
        <DownIcon />
      </Link>
    ) : null}
  </div>
);

export default Navigation;
