import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('should navigate through all main pages', async ({ page }) => {
    await page.goto('/');
    
    // Test home page loads
    await expect(page.locator('h1')).toContainText('Ekologik Dam Olishni');
    
    // Test navigation to rentals
    await page.click('text=Ijaralar');
    await expect(page).toHaveURL('/rentals');
    await expect(page.locator('h1')).toContainText('Ekologik Ijaralar');
    
    // Test navigation to packages
    await page.click('text=Paketlar');
    await expect(page).toHaveURL('/packages');
    await expect(page.locator('h1')).toContainText('Ekologik Turizm Paketlari');
    
    // Test navigation to contact
    await page.click('text=Aloqa');
    await expect(page).toHaveURL('/contact');
    await expect(page.locator('h1')).toContainText('Biz Bilan Bog\'laning');
  });

  test('should work with keyboard navigation', async ({ page }) => {
    await page.goto('/');
    
    // Test skip to content link
    await page.keyboard.press('Tab');
    const skipLink = page.locator('text=Asosiy kontent ga o\'tish');
    await expect(skipLink).toBeFocused();
    
    await page.keyboard.press('Enter');
    const mainContent = page.locator('#main-content');
    await expect(mainContent).toBeFocused();
  });

  test('should work on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Test mobile menu
    const menuButton = page.locator('[aria-label="Menu ochish"]');
    await expect(menuButton).toBeVisible();
    
    await menuButton.click();
    await expect(page.locator('text=Ijaralar')).toBeVisible();
    
    // Test navigation
    await page.click('text=Ijaralar');
    await expect(page).toHaveURL('/rentals');
  });
});