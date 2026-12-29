import { expect, test } from "@playwright/test";

// The deploy checks run this file against live URLs, so keep it read-only.

test("the home page introduces Lexie", async ({ page }) => {
  const response = await page.goto("/");

  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { level: 1, name: "Lexie Choi" }),
  ).toBeVisible();
});

test("every image loads", async ({ page }) => {
  await page.goto("/");

  const images = page.getByRole("img");
  await expect(images).toHaveCount(4);
  await expect
    .poll(async () =>
      images.evaluateAll((elements) =>
        elements
          .filter((element) => !(element as HTMLImageElement).naturalWidth)
          .map((element) => element.getAttribute("alt")),
      ),
    )
    .toEqual([]);
});

test("the menu takes the visitor to Projects", async ({ page, isMobile }) => {
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 2, name: "Projects" });
  await expect(heading).not.toBeInViewport();

  if (isMobile) {
    await page.getByRole("button", { name: "hamburger menu" }).click();
  }
  await page.getByRole("navigation").getByText("Projects").click();

  await expect(heading).toBeInViewport();
});
