import { expect, test } from "@playwright/test";

// Other sites can go down at any time, so only the weekly check runs this.
test.skip(!process.env.CHECK_LINKS, "Set CHECK_LINKS to check outside links");

test("every outside link on the home page works", async ({ page, request }) => {
  test.setTimeout(90_000);
  await page.goto("/");

  const hrefs = await page
    .locator('a[href^="http"]')
    .evaluateAll((links) =>
      links.map((link) => (link as HTMLAnchorElement).href),
    );
  // LinkedIn blocks automated visits, so its result would mean nothing.
  const urls = [...new Set(hrefs)].filter(
    (url) => !new URL(url).hostname.endsWith("linkedin.com"),
  );
  expect(urls).not.toEqual([]);

  await Promise.all(
    urls.map(async (url) =>
      expect(async () => {
        const response = await request.get(url, { timeout: 15_000 });
        expect(response.status(), url).toBeLessThan(400);
      }).toPass({ intervals: [5_000], timeout: 45_000 }),
    ),
  );
});
