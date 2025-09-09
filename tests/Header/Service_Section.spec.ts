//** */
import { test, expect } from "@playwright/test";

test("Services Section Navigation with Slug Checks", async ({ page }) => {
  // Set longer timeout for this test
  test.setTimeout(120000);
  // Open homepage
  await page.goto("https://atriina.com/");

  // Main Services menu locator
  const servicesMenu = page.getByRole("link", {
    name: "Services",
    exact: true,
  });

  // Test Product Development
  await servicesMenu.hover({ timeout: 5000 });
  await page.waitForTimeout(1000);
  await page
    .locator("#menu-item-12567")
    .getByRole("link", { name: "Product Development" })
    .click();
  await page.waitForTimeout(1000);

  // Go back to homepage
  await page.goto("https://atriina.com/");
  await page.waitForTimeout(1000);

  // Test Enterprise Mobility
  await servicesMenu.hover({ timeout: 5000 });
  await page.waitForTimeout(1000);
  await page.getByRole("link", { name: "Enterprise Mobility" }).click();
  await page.waitForTimeout(1000);

  // Go back to homepage
  await page.goto("https://atriina.com/");
  await page.waitForTimeout(1000);

  // Test Cloud Services
  await servicesMenu.hover({ timeout: 5000 });
  await page.waitForTimeout(1000);
  await page
    .locator("#menu-item-12564")
    .getByRole("link", { name: "Cloud Services" })
    .click();
  await page.waitForTimeout(1000);

  // Go back to homepage
  await page.goto("https://atriina.com/");
  await page.waitForTimeout(1000);

  // Test ERP Implementation
  await servicesMenu.hover();
  await page.waitForTimeout(1000);
  await page
    .locator("#menu-item-12569")
    .getByRole("link", { name: "ERP Implementation" })
    .click();
  await page.waitForTimeout(1000);

  // Go back to homepage
  await page.goto("https://atriina.com/");
  await page.waitForTimeout(1000);

  // Test Legacy Modernization
  await servicesMenu.hover();
  await page.waitForTimeout(1000);
  await page
    .locator("#menu-item-16564")
    .getByRole("link", { name: "Legacy Modernization" })
    .click();
  await page.waitForTimeout(1000);

  // Go back to homepage
  await page.goto("https://atriina.com/");
  await page.waitForTimeout(1000);

  // Test Software Development
  await servicesMenu.hover();
  await page.waitForTimeout(1000);
  await page
    .locator("#menu-item-15263")
    .getByRole("link", { name: "Software Development" })
    .click();
  await page.waitForTimeout(1000);

  // Go back to homepage
  await page.goto("https://atriina.com/");
  await page.waitForTimeout(1000);

  // Test AI/ML Service
  await servicesMenu.hover();
  await page.waitForTimeout(1000);
  await page
    .locator("#menu-item-20974")
    .getByRole("link", { name: "AI/ML Service" })
    .click();
  await page.waitForTimeout(1000);

  // Go back to homepage
  await page.goto("https://atriina.com/");
  await page.waitForTimeout(1000);

  // Test ERPNext Solutions
  await servicesMenu.hover();
  await page.waitForTimeout(1000);
  await page
    .locator("#menu-item-21116")
    .getByRole("link", { name: "ERPNext Solutions" })
    .click();
  await page.waitForTimeout(1000);
});
