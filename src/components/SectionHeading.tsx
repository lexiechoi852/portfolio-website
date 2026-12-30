import type { JSX } from "react";

const SectionHeading = ({ children }: { children: string }): JSX.Element => (
  <h2 className="mb-11 text-center font-display text-4xl sm:text-5xl">
    {children}
  </h2>
);

export default SectionHeading;
