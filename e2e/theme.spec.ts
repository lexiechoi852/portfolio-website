import { expect, test } from "@playwright/test";

import type { Page } from "@playwright/test";

const white = "rgb(255, 255, 255)";
const charcoal = "rgb(36, 37, 38)";

const expectBackground = async (page: Page, color: string) => {
  await expect(page.locator("body")).toHaveCSS("background-color", color);
};

const toggle = async (page: Page) => {
  await page.getByRole("button", { name: /light and dark/ }).click();
};

test("the site follows the device setting", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expectBackground(page, charcoal);

  await page.emulateMedia({ colorScheme: "light" });
  await expectBackground(page, white);
});

test("the visitor's choice survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");

  await toggle(page);
  await expectBackground(page, charcoal);
  await page.reload();
  await expectBackground(page, charcoal);
});

test("switching back follows the device again", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");

  await toggle(page);
  await toggle(page);
  await expectBackground(page, white);

  await page.emulateMedia({ colorScheme: "dark" });
  await expectBackground(page, charcoal);
});
