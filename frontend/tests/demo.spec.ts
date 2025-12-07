import { test, expect } from '@playwright/test';

test('demo button click changes status', async ({ page }) => {
    // Go to the homepage
    await page.goto('/');

    // Check initial status
    await expect(page.getByTestId('demo-status')).toHaveText('Not Clicked');

    // Click the button
    await page.getByTestId('demo-button').click();

    // Check status after click
    await expect(page.getByTestId('demo-status')).toHaveText('Clicked!');
});
