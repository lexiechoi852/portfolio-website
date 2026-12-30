import type { JSX } from "react";

const TagList = ({ tags }: { tags: string[] }): JSX.Element => (
  <ul aria-label="Built with" className="flex flex-wrap gap-2">
    {tags.map((tag) => (
      <li
        key={tag}
        className="rounded-md bg-tint px-2.5 py-1 text-sm font-semibold"
      >
        {tag}
      </li>
    ))}
  </ul>
);

export default TagList;
