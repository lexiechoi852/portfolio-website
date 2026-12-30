import React from "react";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import HamburgerMenu from "./HamburgerMenu";

const openMenu = async () => {
  const user = userEvent.setup();
  render(<HamburgerMenu />);
  await user.click(screen.getByRole("button", { name: "hamburger menu" }));
  return user;
};

describe("HamburgerMenu", () => {
  it("hides the links until the visitor opens it", () => {
    render(<HamburgerMenu />);

    expect(screen.queryByRole("link")).toBeNull();
  });

  it("links to each section when open", async () => {
    await openMenu();

    const targets = screen
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);
    expect(targets).toEqual([
      ["Experience", "#experience"],
      ["Projects", "#projects"],
    ]);
  });

  it("closes from the close button", async () => {
    const user = await openMenu();

    await user.click(screen.getByRole("button", { name: "close" }));

    expect(screen.queryByRole("link")).toBeNull();
  });

  it("closes after the visitor picks a section", async () => {
    const user = await openMenu();

    await user.click(screen.getByText("Projects"));

    expect(screen.queryByRole("link")).toBeNull();
  });
});
