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

test("the menu takes the visitor to Projects", async ({ page }) => {
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 2, name: "Projects" });
  await expect(heading).not.toBeInViewport();

  await page.getByRole("navigation").getByText("Projects").click();

  await expect(heading).toBeInViewport();
});

test("a shared link shows a preview image", async ({ page, request }) => {
  await page.goto("/");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://lexiechoi.com",
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );

  const imageUrl = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  // The tag can name another host, so ask the site under test for the file.
  const { pathname, search } = new URL(imageUrl ?? "");
  const image = await request.get(pathname + search);
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toBe("image/png");
});

test("a wrong address offers a way back to the site", async ({ page }) => {
  const response = await page.goto("/no-such-page");

  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle("Page not found | Lexie Choi");
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "See my projects" }).click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Projects" }),
  ).toBeInViewport();

  await page.goto("/no-such-page");
  await page.getByRole("navigation").getByText("Experience").click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Experience" }),
  ).toBeInViewport();
});
