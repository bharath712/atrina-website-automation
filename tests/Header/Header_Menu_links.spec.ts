// import { test, expect } from "@playwright/test";

// test("has title", async ({ page }) => {
//   await page.goto("https://atriina.com/");

//   await page.getByRole("link", { name: "Read More" }).press("Enter");

//   console.log(page.url());
//   await expect(page).toHaveURL("https://atriina.com/about-us/");
// });

// test("has url", async ({ page }) => {
//   await page.goto("https://atriina.com/");

//   //   await page.getByRole("link", { name: "Read More" }).press("Enter");
//   await page.getByRole("link", { name: "Business Solutions" }).press("Enter");
//   console.log(page.url());
//   await expect(page).toHaveURL(
//     "https://atriina.com/business-solutions/sales-force-management-system/"
//   );
// });

// test("has url Ai solutions", async ({ page }) => {
//   await page.goto("https://atriina.com/");

//   await page.getByRole("link", { name: "AI Solutions" }).press("Enter");
//   await expect(page).toHaveURL("https://atriina.com/ai-solutions/");
// });

// test("has url Services", async ({ page }) => {
//   await page.goto("https://atriina.com/");

//   await page
//     .getByRole("link", { name: "Services", exact: true })
//     .press("Enter");
//   await expect(page).toHaveURL("https://atriina.com/services/");
// });

// test("has url Case Study", async ({ page }) => {
//   await page.goto("https://atriina.com/");
//   await page.getByRole("link", { name: "Case Study" }).press("Enter");
//   await expect(page).toHaveURL("https://atriina.com/case-study/");
// });

// test("has url Blog", async ({ page }) => {
//   await page.goto("https://atriina.com/");
//   await page.getByRole("link", { name: "Blog", exact: true }).press("Enter");
//   await expect(page).toHaveURL("https://atriina.com/blogs/");
// });

// test("has url Contact Us", async ({ page }) => {
//   await page.goto("https://atriina.com/");
//   await page
//     .getByRole("link", { name: "Contact Us", exact: true })
//     .press("Enter");
//   await expect(page).toHaveURL("https://atriina.com/contact-us/");
// });

///** */

import { test, expect } from "@playwright/test";

const menuLinks = [
  { name: "Read More", url: "https://atriina.com/about-us/" },
  {
    name: "Business Solutions",
    url: "https://atriina.com/business-solutions/sales-force-management-system/",
  },
  { name: "AI Solutions", url: "https://atriina.com/ai-solutions/" },
  { name: "Services", url: "https://atriina.com/services/" },
  { name: "Case Study", url: "https://atriina.com/case-study/" },
  { name: "Blog", url: "https://atriina.com/blogs/" },
  { name: "Contact Us", url: "https://atriina.com/contact-us/" },
];

test.describe("Main menu navigation", () => {
  for (const { name, url } of menuLinks) {
    test(`should navigate to ${name} page`, async ({ page }) => {
      test.setTimeout(120000);
      await page.goto("https://atriina.com/");
      await page.getByRole("link", { name, exact: true }).click();
      await page.waitForTimeout(2500); 
      await expect(page).toHaveURL(url);
    });
  }
});
