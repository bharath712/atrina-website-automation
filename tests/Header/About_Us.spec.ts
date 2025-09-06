import { expect, test } from "@playwright/test";

test("About us section", async ({ page }) => {
  test.setTimeout(120000);
  await page.goto("https://atriina.com/");

  const about_us = page
    .locator("#menu-item-5061")
    .getByRole("link", { name: "About Us" });

  const subSections = [
    { name: "Our Founder", slug: /our-team/ },
    { name: "Life at Atrina", slug: /life-at-atrina/ },
  ];

  for (const { name, slug } of subSections) {
    // Hover again every time (submenu closes after navigation)
    await about_us.hover();
    await page.getByRole("link", { name }).click();
    await expect(page).toHaveURL(slug);
    await page.waitForTimeout(4000);
    await page.goBack();
  }
  await about_us.hover();
  await page
    .locator("#menu-item-6522")
    .getByRole("link", { name: "Careers" })
    .click();
});
