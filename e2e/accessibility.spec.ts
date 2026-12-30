import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import type { Page } from "@playwright/test";

const findViolations = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  return violations.map(({ id, nodes }) => ({
    id,
    targets: nodes.map((node) => node.target.join(" ")),
  }));
};

test("the home page has no detectable WCAG AA violations", async ({ page }) => {
  await page.goto("/");

  expect(await findViolations(page)).toEqual([]);
});

test("the open mobile menu has no detectable WCAG AA violations", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "The menu button exists only on small screens.");
  await page.goto("/");
  await page.getByRole("button", { name: "hamburger menu" }).click();

  expect(await findViolations(page)).toEqual([]);
});
