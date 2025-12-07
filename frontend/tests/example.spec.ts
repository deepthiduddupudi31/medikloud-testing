import { test, expect } from '@playwright/test';

test('has title and backend message', async ({ page }) => {
    await page.goto('/');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Create Next App/);

    // Expect the backend message to be visible
    await expect(page.getByText('Hello from Express Backend!')).toBeVisible();
});
