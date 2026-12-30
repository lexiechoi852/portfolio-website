"use client";

import MoonIcon from "./icons/MoonIcon";
import SunIcon from "./icons/SunIcon";

import type { JSX } from "react";

const toggleTheme = () => {
  const root = document.documentElement;
  const device = matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  const next = root.dataset.theme === "dark" ? "light" : "dark";

  root.dataset.theme = next;
  // Forget the choice when it matches the device, so the site follows it again.
  if (next === device) {
    localStorage.removeItem("theme");
  } else {
    localStorage.setItem("theme", next);
  }
};

const ThemeToggle = (): JSX.Element => (
  <button
    aria-label="Switch between light and dark mode"
    className="-mr-2.5 flex size-11 items-center justify-center rounded-lg hover:text-accent"
    onClick={toggleTheme}
    type="button"
  >
    <MoonIcon />
    <SunIcon />
  </button>
);

export default ThemeToggle;
