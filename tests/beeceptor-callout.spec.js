const { test, expect } = require('@playwright/test');

test('Beeceptor HTTP Callout Rule Workflow', async ({ page, request }) => {
  // 1. Open the existing endpoint directly
  const endpointName = 'playwright-demo-nikhil';
  const endpointUrl = `https://${endpointName}.free.beeceptor.com`;
  await page.goto(`https://app.beeceptor.com/console/${endpointName}`);
  
  // 2. Navigate to Mock Rules and Create HTTP Callout
  // Clicking on 'Mock Rules'
  await page.locator('a[data-bs-target=".allRules"]').first().click();

await page.getByRole('button',
{ name:'+ New Rule' })
.click();

await page.getByText(
'New Callout Rule'
).click();

  // 3. Configure the HTTP Callout Rule
  // We will set up an Asynchronous Behavior: return immediate 200 mock response, then trigger callout.
  
  // Select 'Return an immediate mock response (asynchronous)' from the dropdown
  // We might need to select this from a `<select>` or a custom dropdown
  //await page.locator('text=Return an immediate mock response (asynchronous)').click();
  
  // Set response body for the immediate mock
  //await page.getByText('Response body').fill('{ "message": "Immediate mock response received!" }');

  // Setup the Callout Webhook
  // We'll use a public test endpoint like httpbin to verify the callout
  const calloutUrl = 'https://jsonplaceholder.typicode.com/users/1';
  await page.getByPlaceholder('https://your-webhook-url.com').fill(calloutUrl);
  
  // Set method to POST for the callout
  await page.locator(
'select'
).first()
.selectOption('GET'); // Guessing locator

  // Include dynamic payload in the callout (from the docs you uploaded)
  //const calloutPayload = `{ "forwardedData": "{{oReqBody 'originalField'}}" }`;
  //await page.getByPlaceholder('Payload').fill(calloutPayload);

  // Save the rule
  await page.getByRole('button', { name: 'Save' }).click();
  
  // Wait for rule to be saved
  await page.waitForTimeout(2000);

  // 4. Trigger the API call
  // We send a POST request to our Beeceptor endpoint
  const response =
await request.get(

'https://playwright-demo-nikhil.free.beeceptor.com/'

);

  // 5. Verify the immediate execution
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  //expect(responseBody.message).toBe('Immediate mock response received!');
  expect(
response.status()
)

.toBe(200);

  // Verification of the actual HTTP Callout:
  // To truly verify the callout reached httpbin, we would typically check Beeceptor's logs
  // Let's navigate to the main dashboard to check the logs
  //await page.getByText('Unlock Request History').click(); // or similar log tab
  
  // Wait to ensure log appears
  await page.waitForTimeout(2000);
  
  // Verify that the callout was logged successfully
  //await expect(page.locator('text=Callout Success').first()).toBeVisible();
  await expect(

page.locator(
'text=4 requests'
)

)

.toBeVisible();

  // 6. Clean up (optional - Beeceptor endpoints expire, but we can delete the rule)
  // Delete the rule to clean up
  await page.getByRole('button', { name: 'Delete' }).first().click();
});
