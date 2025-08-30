import { test, expect } from '@playwright/test';

test.describe('Accessibility', () => {
  test('should have accessibility toolbar', async ({ page }) => {
    await page.goto('/');
    
    // Check accessibility toolbar is present
    await expect(page.locator('text=A−')).toBeVisible();
    await expect(page.locator('text=A+')).toBeVisible();
    await expect(page.locator('text=Kontrast')).toBeVisible();
  });

  test('should increase font size', async ({ page }) => {
    await page.goto('/');
    
    // Get initial font size
    const body = page.locator('body');
    const initialFontSize = await body.evaluate(el => 
      window.getComputedStyle(el).fontSize
    );
    
    // Click font increase button
    await page.click('text=A+');
    
    // Check font size increased
    const newFontSize = await body.evaluate(el => 
      window.getComputedStyle(el).fontSize
    );
    
    expect(parseFloat(newFontSize)).toBeGreaterThan(parseFloat(initialFontSize));
  });

  test('should toggle high contrast mode', async ({ page }) => {
    await page.goto('/');
    
    // Toggle high contrast
    await page.click('text=Kontrast');
    
    // Check high contrast class is applied
    const html = page.locator('html');
    await expect(html).toHaveClass(/high-contrast/);
  });

  test('should persist accessibility settings', async ({ page }) => {
    await page.goto('/');
    
    // Apply settings
    await page.click('text=A+');
    await page.click('text=Kontrast');
    
    // Reload page
    await page.reload();
    
    // Check settings are still applied
    const html = page.locator('html');
    await expect(html).toHaveClass(/high-contrast/);
  });

  test('should have proper heading hierarchy', async ({ page }) => {
    await page.goto('/');
    
    // Check h1 exists and is unique
    const h1Elements = page.locator('h1');
    await expect(h1Elements).toHaveCount(1);
    
    // Check heading hierarchy
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('h2')).toBeVisible();
  });

  test('should have skip to content link', async ({ page }) => {
    await page.goto('/');
    
    // Tab to skip link
    await page.keyboard.press('Tab');
    
    // Check skip link is focused and visible
    const skipLink = page.locator('text=Asosiy kontent ga o\'tish');
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
  });
});