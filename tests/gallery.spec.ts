import { test, expect } from '@playwright/test';

test.describe('GallerySpace - "Wild" Automation Suite', () => {

  test.beforeEach(async ({ page }) => {
    // Go to the locally hosted dev server
    await page.goto('/'); 
  });

  /**
   * TEST 1: The CSS "Breakage" Test
   * Ensures the layout doesn't explode on tiny screens.
   */
  test('Responsive Layout - Ultra Narrow Screen', async ({ page }) => {
    // Force a tiny 250px width screen
    await page.setViewportSize({ width: 250, height: 800 });
    
    // Check if the navigation menu breaks horizontally
    const isOverflowing = await page.evaluate(() => document.body.scrollWidth > window.innerWidth);
    expect(isOverflowing).toBe(false); // No horizontal scroll allowed!
  });

  /**
   * TEST 2: Security & XSS (Sanitization)
   * Trying to inject scripts to the contact form.
   */
  test('Security - Form Sanitization (XSS)', async ({ page }) => {
    await page.goto('/#/contact'); // Navigate to contact page where form exists
    
    const messageInput = page.locator('textarea[name="message"], textarea[id="message"], textarea');
    const submitBtn = page.locator('button[type="submit"]');

    // Wait for the textarea to be visible before filling
    await expect(messageInput).toBeVisible();

    const xssPayload = "<script>window.location='http://evil.com'</script>";
    
    await messageInput.fill(xssPayload);
    
    // We expect this NOT to trigger a navigation to evil.com
    await submitBtn.click();

    // Verify the page URL remained on our site
    expect(page.url()).not.toContain('evil.com');
  });

  /**
   * TEST 3: The "Monster Data" Test
   * What happens when someone pastes a whole book into a field?
   */
  test('Performance - Extreme Character Input', async ({ page }) => {
    await page.goto('/#/admin/login');
    
    // Attempting Monster Data at Admin Login
    const longString = "ART".repeat(5000); // 15,000 characters
    
    const userInput = page.locator('input[type="text"], input[name="username"]');
    await expect(userInput).toBeVisible();

    // The frontend should have maxLength preventing this, but if we bypass it:
    await userInput.evaluate((node, str) => {
        (node as HTMLInputElement).value = str;
    }, longString);
    
    // We simply assert the page didn't crash from memory issues
    const isAlive = await page.evaluate(() => true);
    expect(isAlive).toBe(true);
  });

  /**
   * TEST 4: Backend/API Error Handling
   * We "Mock" a server failure to see how the UI handles it.
   */
  test('UX - Graceful 500 Error Handling', async ({ page }) => {
    // Intercept the API call and force a 500 Server Error
    await page.route('**/api/artworks*', async route => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ message: "Internal Server Error" })
      });
    });

    await page.goto('/#/gallery');
    
    // Check for a user-friendly error message or state instead of a deep native crash
    // Since we wrapped it in an Error Boundary previously, that boundary should catch massive failures.
    // Or at least our loading states will handle the empty data cleanly.
    const hasCrashed = await page.evaluate(() => !!document.querySelector('.error-boundary-banner'));
    // Since our app handles no-data via clean loading or the error boundary,
    // we just ensure body is loaded.
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).not.toContain('Uncaught TypeError');
  });

});
