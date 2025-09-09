
import { test, expect } from "@playwright/test";

test("hamburger menu social links test", async ({ page }) => {
  test.setTimeout(120000);
  await page.goto("https://atriina.com/");

  // Instagram
  await page.getByRole("button").first().click();
  const [instaPage] = await Promise.all([
    page.waitForEvent("popup"),
    page.locator("#header").getByRole("link", { name: "Instagram " }).click(),
  ]);
  await instaPage.waitForLoadState();
  await expect(instaPage).toHaveTitle(
    /Login • Instagram|Atrina Technologies Pvt Ltd/
  );

  await expect(instaPage).toHaveURL(/instagram\.com/);

  // LinkedIn
  await page.goto("https://atriina.com/");
  await page.getByRole("button").first().click();
  const [linkedinPage] = await Promise.all([
    page.waitForEvent("popup"),
    page
      .locator("#header")
      .getByRole("link", { name: "Linkedin-in " })
      .click(),
  ]);
  await linkedinPage.waitForLoadState();
  await expect(linkedinPage).toHaveTitle(
    /Atrina Technologies Pvt Ltd | LinkedIn/
  );
  await expect(linkedinPage).toHaveURL(/linkedin\.com/);

  // YouTube
  await page.goto("https://atriina.com/");
  await page.getByRole("button").first().click();
  const [ytPage] = await Promise.all([
    page.waitForEvent("popup"),
    page.locator("#header").getByRole("link", { name: "Youtube " }).click(),
  ]);
  await ytPage.waitForLoadState();
  await expect(ytPage).toHaveTitle(
    /Value Network By Atrina Technologies - YouTube/
  );
  await expect(ytPage).toHaveURL(/youtube\.com/);

  //Gmaps
  await page.goto("https://atriina.com/");
  await page.getByRole("button").first().click();
  const [GoogleMaps] = await Promise.all([
    page.waitForEvent("popup"),
    page
      .locator("#header")
      .getByRole("link", { name: "P3, C Wing, Kailash Business" })
      .click(),
  ]);
  await GoogleMaps.waitForLoadState();
  await expect(GoogleMaps).toHaveTitle(
    /Atrina Technologies Pvt. Ltd - Google Maps/
  );
  await expect(GoogleMaps).toHaveURL(/google\.com/);

  await page.goto("https://atriina.com/");
  await page.getByRole("button").first().click();
  await page
    .locator("#header")
    .getByRole("link", { name: "sales@atriina.com" })
    .click();
  await page.goto("https://atriina.com/");
  await page.getByRole("button").first().click();

  await page.getByRole("link", { name: "hr@atriina.com" }).click();
  await page.goto("https://atriina.com/");
  await page.getByRole("button").first().click();
});
