import type { JSX } from "react";

const results = [
  {
    figure: "50%",
    meaning: "higher desktop PageSpeed score, with the mobile score doubled",
  },
  {
    figure: "$5,000",
    meaning: "US dollars saved each month on Google Maps APIs",
  },
  {
    figure: "10+",
    meaning: "websites built and launched with Angular and TypeScript",
  },
];

const Results = (): JSX.Element => (
  <ul
    aria-label="Results"
    className="mx-auto grid w-full max-w-5xl gap-x-10 gap-y-6 border-t-3 border-ink pt-7 text-center sm:grid-cols-3"
  >
    {results.map(({ figure, meaning }) => (
      <li key={figure}>
        <div className="font-display text-5xl text-accent">{figure}</div>
        <div className="mx-auto mt-1 max-w-72">{meaning}</div>
      </li>
    ))}
  </ul>
);

export default Results;
