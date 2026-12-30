import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Projects from "./Projects";

const github = "https://github.com";

describe("Projects", () => {
  it("lists every project", () => {
    render(<Projects />);

    const names = screen
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);
    expect(names).toEqual(["Easy Trip", "Mail Me", "Chat App"]);
  });

  it("links each project to its own demo and source code", () => {
    render(<Projects />);

    const hrefs = (name: string) =>
      screen
        .getAllByRole("link", { name })
        .map((link) => link.getAttribute("href"));
    expect(hrefs("Frontend")).toEqual([
      `${github}/lexiechoi852/easy-trip-next`,
      `${github}/cantek-international/mailme`,
    ]);
    expect(hrefs("Backend")).toEqual([
      `${github}/lexiechoi852/easy-trip-laravel`,
      `${github}/cantek-international/mail-me-express`,
    ]);
    expect(hrefs("Code")).toEqual([`${github}/lexiechoi852/chat-app`]);
    expect(hrefs("Live demo")).toEqual([
      "https://easy-trip.lexiechoi.com",
      "https://chat-app.lexiechoi.com",
    ]);
  });
});
