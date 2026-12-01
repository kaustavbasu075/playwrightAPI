import { expect, test } from "@playwright/test";
import mockData from '../testdata/mockData.json';


test('Mock request test', async ({ page }) => {


    // Intercept the API request and mock the response
    await page.route('*/**/api/v1/fruits', async route => {
        const json = mockData;
        await route.fulfill({ json });
    });

    // Go to the page URL
    await page.goto('https://demo.playwright.dev/api-mocking');

    // Assert that the mocked values
    for(const fruit of mockData) {
    await expect(page.getByText(fruit.name, { exact: true })).toBeVisible();
    }

});

test('Mock response test', async ({ page }) => {

const extraFruits = [
  { name: 'Loquat', id: 100 },
  { name: 'Dragonfruit', id: 101 },
];

await page.route('*/**/api/v1/fruits', async route => {
   // 1. Fetch the real API response
  const response = await route.fetch();
  const json = await response.json();

  // 2. Push your custom mock
  json.push(...extraFruits); // Spreads both items into the real response array

  // 3. Fulfill the request with the modified JSON array
  await route.fulfill({ response, json });
});
// Go to the page URL
await page.goto('https://demo.playwright.dev/api-mocking');

// Assert that your newly injected mock
for (const fruit of extraFruits) {
  await expect(page.getByText(fruit.name, { exact: true })).toBeVisible();
}


});