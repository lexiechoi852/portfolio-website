import type { JSX, ReactNode } from "react";

interface ButtonLinkProps {
  children: string;
  href: string;
  icon?: ReactNode;
  primary?: boolean;
}

const ButtonLink = ({
  children,
  href,
  icon = null,
  primary = false,
}: ButtonLinkProps): JSX.Element => (
  <a
    href={href}
    className={`inline-flex min-h-11 items-center gap-2 rounded-lg border-2 px-3.5 py-1.5 text-base font-bold ${
      primary
        ? "border-accent bg-accent text-on-accent hover:border-accent-hover hover:bg-accent-hover"
        : "border-ink hover:border-accent hover:text-accent dark:border-muted"
    }`}
  >
    {icon}
    {children}
  </a>
);

export default ButtonLink;
