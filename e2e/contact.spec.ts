import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {
  test('should display contact form and information', async ({ page }) => {
    await page.goto('/contact');
    
    // Check page loads correctly
    await expect(page.locator('h1')).toContainText('Biz Bilan Bog\'laning');
    
    // Check contact information is displayed
    await expect(page.locator('text=Aloqa Ma\'lumotlari')).toBeVisible();
    await expect(page.locator('text=+998 71 123 45 67')).toBeVisible();
    
    // Check form is present
    await expect(page.locator('text=Xabar Yuborish')).toBeVisible();
    await expect(page.locator('input[placeholder="Ismingizni kiriting"]')).toBeVisible();
  });

  test('should validate form fields', async ({ page }) => {
    await page.goto('/contact');
    
    // Try to submit empty form
    await page.click('text=Xabar Yuborish');
    
    // Check validation messages appear
    await expect(page.locator('text=Ism kamida 2 ta harfdan iborat bo\'lishi kerak')).toBeVisible();
  });

  test('should submit form successfully', async ({ page }) => {
    await page.goto('/contact');
    
    // Fill out form
    await page.fill('input[placeholder="Ismingizni kiriting"]', 'Aziz');
    await page.fill('input[placeholder="Familiyangizni kiriting"]', 'Karimov');
    await page.fill('input[placeholder="email@example.com"]', 'aziz@example.com');
    await page.fill('input[placeholder="+998 90 123 45 67"]', '+998901234567');
    
    // Select subject
    await page.click('text=Xabar mavzusini tanlang');
    await page.click('text=Umumiy savol');
    
    // Fill message
    await page.fill('textarea[placeholder="Xabaringizni yozing..."]', 'Bu test xabari');
    
    // Submit form
    await page.click('text=Xabar Yuborish');
    
    // Check success message
    await expect(page.locator('text=Xabaringiz muvaffaqiyatli yuborildi!')).toBeVisible();
  });

  test('should work on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/contact');
    
    // Check mobile layout
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('text=Aloqa Ma\'lumotlari')).toBeVisible();
    
    // Check form is usable on mobile
    const nameInput = page.locator('input[placeholder="Ismingizni kiriting"]');
    await expect(nameInput).toBeVisible();
    await nameInput.fill('Test');
    await expect(nameInput).toHaveValue('Test');
  });
});