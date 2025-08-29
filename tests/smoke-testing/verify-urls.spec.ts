import { test, expect } from '@playwright/test';

test.describe('smoke testing - verify URLs', () => {

    test('verify the base URL', async ({ page }) => {

        await page.goto(String(process.env.BASEURL));
        await page.getByRole('link', { name: 'About Us' }).first().click();
        await page.getByRole('link', { name: 'Business Solutions' }).click();
        await page.getByRole('link', { name: 'AI Solutions' }).click();
        await page.getByRole('link', { name: 'Services', exact: true }).click();
        await page.getByRole('link', { name: 'Case Study' }).click();
        await page.getByRole('link', { name: 'Blog', exact: true }).click();
        await page.getByRole('link', { name: 'Contact Us', exact: true }).click();

    });



});
