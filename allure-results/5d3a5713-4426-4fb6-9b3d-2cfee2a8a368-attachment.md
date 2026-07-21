# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 08_Web_Select_Frames_Iframe\251_Task.spec.ts >> Basic select dropdown
- Location: tests\08_Web_Select_Frames_Iframe\251_Task.spec.ts:3:5

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for getByTestId('to-testID-origin').getByRole('textbox')

```

# Test source

```ts
  1 | import { test, expect } from '@playwright/test';
  2 | 
  3 | test('Basic select dropdown', async ({ page }) => {
  4 |     await page.goto("https://spicejet.com");
> 5 |     await page.getByTestId('to-testID-origin').getByRole('textbox').fill("Del")
    |                                                                     ^ Error: locator.fill: Target page, context or browser has been closed
  6 |     await page.getByTestId('to-testID-destination').getByRole('textbox').fill("Blr")
  7 |     await page.pause();
  8 | 
  9 | });
```