import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

(["light", "dark"] as const).forEach((colorScheme) => {
  test(`the ${colorScheme} home page has no detectable WCAG AA violations`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/");

    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(
      violations.map(({ id, nodes }) => ({
        id,
        targets: nodes.map((node) => node.target.join(" ")),
      })),
    ).toEqual([]);
  });
});
