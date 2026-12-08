import { expect, test } from "@playwright/test";

test("a visitor can browse and open a listing", async ({ page }) => {
  await page.goto("/businesses");
  await expect(page.getByRole("heading", { name: "بيزنسات للبيع" })).toBeVisible();

  const firstCard = page.locator("a[href^='/businesses/']").first();

  if (await firstCard.count()) {
    await firstCard.click();
    await expect(page).toHaveURL(/\/businesses\/[0-9a-f-]+/);
  }
});

test("a visitor is asked to sign in before seeing requests", async ({ page }) => {
  await page.goto("/requests");
  await expect(page).toHaveURL(/\/login/);
});
