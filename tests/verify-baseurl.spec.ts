import { test, expect } from '@playwright/test';

test.describe('verify baseURL', () => {

    test('verify the base URL', async ({ page }) => {

        await page.goto(String(process.env.BASEURL));
        await expect(page).toHaveURL(String(process.env.BASEURL));
        await expect(page).toHaveTitle("Atrina Technologies | Digital Transformation | Consulting | IT Services");
    })

});