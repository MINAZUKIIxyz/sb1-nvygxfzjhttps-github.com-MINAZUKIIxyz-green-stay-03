import { test, expect } from '@playwright/test';

test.describe('Rentals Page', () => {
  test('should display rentals and filters', async ({ page }) => {
    await page.goto('/rentals');
    
    // Check page loads correctly
    await expect(page.locator('h1')).toContainText('Ekologik Ijaralar');
    
    // Check filters are present
    await expect(page.locator('text=Filtrlar')).toBeVisible();
    await expect(page.locator('text=Narx diapazoni')).toBeVisible();
    await expect(page.locator('text=Joylashuv')).toBeVisible();
    
    // Check rental cards are displayed
    const rentalCards = page.locator('[id^="rental-"]');
    await expect(rentalCards.first()).toBeVisible();
  });

  test('should filter rentals by city', async ({ page }) => {
    await page.goto('/rentals');
    
    // Wait for rentals to load
    await page.waitForSelector('[id^="rental-"]');
    const initialCount = await page.locator('[id^="rental-"]').count();
    
    // Apply city filter
    await page.click('text=Shaharni tanlang');
    await page.click('text=Toshkent');
    
    // Wait for filter to apply
    await page.waitForTimeout(1000);
    
    // Check results are filtered
    const filteredCount = await page.locator('[id^="rental-"]').count();
    expect(filteredCount).toBeLessThanOrEqual(initialCount);
    
    // Check active filter badge appears
    await expect(page.locator('text=Toshkent')).toBeVisible();
  });

  test('should clear all filters', async ({ page }) => {
    await page.goto('/rentals');
    
    // Apply a filter first
    await page.click('text=Shaharni tanlang');
    await page.click('text=Toshkent');
    
    // Wait for filter to apply
    await page.waitForTimeout(1000);
    
    // Clear all filters
    await page.click('text=Barchasini tozalash');
    
    // Check filter is cleared
    await expect(page.locator('text=Barcha shaharlar')).toBeVisible();
  });

  test('should work on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/rentals');
    
    // Check mobile layout
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('text=Filtrlar')).toBeVisible();
    
    // Check rental cards are responsive
    const rentalCard = page.locator('[id^="rental-"]').first();
    await expect(rentalCard).toBeVisible();
  });
});