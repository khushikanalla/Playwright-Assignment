const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('UI | Book Store Application flow', async ({ page }) => {

  // ---------- CONFIG ----------
  const USERNAME = 'khushika_nalla';   // <-- replace
  const PASSWORD = 'Khushika@123';   // <-- replace
  const BOOK_NAME = 'Learning JavaScript Design Patterns';
  // ----------------------------

  // Step 1: Navigate to site
  await page.goto('https://demoqa.com/', { waitUntil: 'domcontentloaded' });

  // Step 2: Navigate to Book Store Application
  await page.getByText('Book Store Application').click();

  // Step 3: Login
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('#userName').fill(USERNAME);
  await page.locator('#password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  // Step 4: Validate username & logout button
  const usernameValue = page.locator('#userName-value');
  await expect(usernameValue).toBeVisible();
  await expect(usernameValue).toHaveText('khushika_nalla');
  
  await expect(page.getByRole('button', { name: 'Log out' })).toBeVisible();

  // Step 5: Go to Book Store
  const bookStoreMenu = page.getByText('Book Store', { exact: true });
  await bookStoreMenu.scrollIntoViewIfNeeded();
  await expect(bookStoreMenu).toBeVisible();
  await bookStoreMenu.click();

  // Step 6: Search for book
  await page.locator('#searchBox').fill(BOOK_NAME);

  // Step 7: Validate search result
const bookRow = page
.locator('.rt-tbody .rt-tr-group')
.filter({ hasText: BOOK_NAME });

await expect(bookRow).toBeVisible();

// Step 8: Extract book details
const title = await bookRow.locator('a').innerText();
const author = await bookRow.locator('.rt-td').nth(2).innerText();
const publisher = await bookRow.locator('.rt-td').nth(3).innerText();


console.log(title, author, publisher);
  // Step 9: Write details to file
  const content = `
Title: ${title}
Author: ${author}
Publisher: ${publisher}
`;
  fs.writeFileSync('bookDetails.txt', content);

  // Step 10: Logout
  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});