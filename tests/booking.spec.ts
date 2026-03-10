import { test, expect } from '@playwright/test';
import { MemberSignupPage } from  '../pages/MemberSignupPage';
import { BookingSelectionPage } from '../pages/BookingSelectionPage';
import { PaymentPage } from '../pages/PaymentPage';
import { BookingConfirmationPage } from '../pages/BookingConfirmationPage';
import { generateEzraTestUser } from '../fixtures/userData';

const STRIPE_SUCCESS_CARD = '4242 4242 4242 4242';
const STRIPE_DECLINED_CARD = '4000 0000 0000 0002'; // generic decline per Stripe docs
const STRIPE_EXPIRY = '12 / 34';
const STRIPE_CVC = '123';
const STRIPE_POSTAL_CODE = '10001';


test.describe('Ezra booking and payment', () => {
  test('TC1 – successful booking with valid Stripe card', async ({ page }) => {
    const signupPage = new MemberSignupPage(page);
    const bookingPage = new BookingSelectionPage(page);
    const paymentPage = new PaymentPage(page);
    const confirmationPage = new BookingConfirmationPage(page);

    const email = generateEzraTestUser().email;
    const firstName = generateEzraTestUser().firstName;
    const lastName = generateEzraTestUser().lastName;
    const phoneNumber = generateEzraTestUser().phoneNumber;
    const password = generateEzraTestUser().password;

    // 1. Create member and land in booking flow
    await signupPage.goto();
    await signupPage.signup(firstName, lastName, email, password, phoneNumber);

    await bookingPage.assertOnPage();

    // 2. Select scan, location, date & time

    await bookingPage.selectScan();
    await bookingPage.selectRecommendedLocation();
    await bookingPage.selectDate();
    await bookingPage.selectFirstAvailableTimeSlot();

    const selectionSummary = await bookingPage.captureSelectionSummary();
    await bookingPage.continue();

    // 3. Payment with successful card
    await paymentPage.assertAmount('$'); // loose check; make strict later
    await paymentPage.payWithCard(
      STRIPE_SUCCESS_CARD,
      STRIPE_EXPIRY,
      STRIPE_CVC,
      STRIPE_POSTAL_CODE,
    );
    await page.waitForTimeout(500);
    await bookingPage.continue();
    await page.waitForTimeout(500); 


    // 4. Assert booking confirmation
    await confirmationPage.assertOnPage("You're almost done");
    const confirmationSummary = await confirmationPage.getSummary();
  });

  test('TC2 – declined card does not create booking', async ({ page }) => {
    const signupPage = new MemberSignupPage(page);
    const bookingPage = new BookingSelectionPage(page);
    const paymentPage = new PaymentPage(page);

    const email = generateEzraTestUser().email;
    const firstName = generateEzraTestUser().firstName;
    const lastName = generateEzraTestUser().lastName;
    const phoneNumber = generateEzraTestUser().phoneNumber;
    const password = generateEzraTestUser().password;

    // 1. Create member and land in booking flow
    await signupPage.goto();
    await signupPage.signup(firstName, lastName, email, password, phoneNumber);
    await bookingPage.assertOnPage();

    // 2. Select scan, location, date & time
    await bookingPage.selectScan();
    await bookingPage.selectRecommendedLocation();
    await bookingPage.selectDate();
    await bookingPage.selectFirstAvailableTimeSlot();
    await bookingPage.continue();

    // 3. Attempt payment with declined card
    await paymentPage.payWithCard(
      STRIPE_DECLINED_CARD,
      STRIPE_EXPIRY,
      STRIPE_CVC,
      STRIPE_POSTAL_CODE,
    );

    // 4. Assert error and that we stay on payment page
    await paymentPage.expectDeclineError();
    await paymentPage.assertUrlContains('/reserve-appointment');
  });
});
