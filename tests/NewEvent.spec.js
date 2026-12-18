import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://eventhub.rahulshettyacademy.com/login');
  await page.getByRole('textbox', { name: 'Email' }).fill('poojakalkura@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Dheemahi@1301');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'Admin' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();
  const eventName ='Test-1'
  await page.getByTestId('event-title-input').fill(eventName);
  await page.getByRole('textbox', { name: 'Describe the event…' }).fill('DescriptionDescriptionDescriptionDescriptionDescriptionDescription');
  await page.getByLabel('Category*').selectOption('Concert');
  await page.getByRole('textbox', { name: 'City*' }).fill('Bangalore');
  await page.getByRole('textbox', { name: 'Venue*' }).fill('Shisha Mahal');
  await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill('2026-11-07T17:00');
  await page.getByRole('spinbutton', { name: 'Price ($)*' }).fill('2000');
  const seats = 500;
  await page.getByRole('spinbutton', { name: 'Total Seats*' }).fill(String(seats));
  await page.getByTestId('add-event-btn').click();
  await page.getByTestId('nav-home').click();
  //await page.pause();
  await page.getByRole('article').filter({ hasText: eventName}).getByTestId('book-now-btn').click();
  await page.getByRole('textbox', { name: 'Full Name*' }).fill('Pooja');
  await page.getByTestId('customer-email').fill('poojakalkura@gmail.com');
  await page.getByRole('textbox', { name: 'Phone Number*' }).fill('9876543211');
  await page.getByRole('button', { name: 'Confirm Booking' }).click();
  await page.getByTestId('nav-events').click();
const message =await page.getByRole('article').filter({ hasText: eventName}).locator("span.text-emerald-600").textContent();
 console.log(message);
const totalSeats = Number(message.split(" ")[0]);
  console.log(totalSeats);
  expect(totalSeats).toBe(seats-1);
});