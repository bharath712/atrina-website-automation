
import { test, expect, Page } from "@playwright/test";


const checkFooterLinks = async (page: Page, links: { name: string; url: string }[]) => {
  for (const { name, url } of links) {
    await page.locator("#footer").getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(url);
    await page.goBack(); // return to main page
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2500); // small wait for footer to load
  }
};

test("Footer - Company & Services section links", async ({ page }) => {
  test.setTimeout(120000);
  await page.goto("https://atriina.com/");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

  // Company section
  const companyLinks = [
    { name: "About Us", url: "https://atriina.com/about-us/" },
    { name: "Portfolio", url: "https://atriina.com/case-study/" },
    { name: "Careers", url: "https://atriina.com/careers/" },
    { name: "Contact us", url: "https://atriina.com/contact-us/" },
    { name: "Blogs", url: "https://atriina.com/blogs/" },
  ];

  //  Services 
  const serviceLinks = [
    { name: "Digital Transformation", url: "https://atriina.com/services/digital-transformation-agency/" },
    { name: "Product Development", url: "https://atriina.com/services/software-product-development/" },
    { name: "Mobility", url: "https://atriina.com/services/enterprise-mobility-services/" },
    { name: "Cloud Services", url: "https://atriina.com/services/cloud-services/" },
    { name: "ERP Implementation", url: "https://atriina.com/services/erp-implementation/" },
    { name: "Legacy Modernization", url: "https://atriina.com/services/legacy-modernization-services/" },
    { name: "Software Development", url: "https://atriina.com/services/software-development/" },
    { name: "AI/ML Service", url: "https://atriina.com/services/ai-ml-solutions/" },
    { name: "ERPNext Solutions", url: "https://atriina.com/services/erpnext-development-customization/" },
  ];

  // Run both sets of checks
  await checkFooterLinks(page, companyLinks);
  await checkFooterLinks(page, serviceLinks);
});
