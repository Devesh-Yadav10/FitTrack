const { chromium } = require('playwright');
const path = require('path');

const screenshotsDir = path.join(__dirname, 'documentation', 'screenshots');

async function runBrowserVerification() {
  console.log('Launching headless Chromium to test and capture screenshots...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();

  try {
    // 1. Landing Page
    console.log('1. Visiting Landing Page (http://localhost:5173)...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(screenshotsDir, '01-landing-page.png') });
    console.log('Captured 01-landing-page.png');

    // 2. Login Page
    console.log('2. Visiting Login Page...');
    await page.goto('http://localhost:5173/login', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(screenshotsDir, '03-login.png') });
    console.log('Captured 03-login.png');

    // 3. Perform Login
    console.log('3. Performing Demonstration Login...');
    await page.fill('input[type="email"]', 'demo.fittrack@example.com');
    await page.fill('input[type="password"]', 'DemoPass123!');
    await page.click('button[type="submit"]');

    // Wait for Dashboard redirection
    await page.waitForURL('**/dashboard', { timeout: 10000 });
    await page.waitForTimeout(1500); // Wait for animations & chart rendering
    await page.screenshot({ path: path.join(screenshotsDir, '04-dashboard.png') });
    console.log('Captured 04-dashboard.png');

    // 4. Exercise Library
    console.log('4. Visiting Exercise Library (/exercises)...');
    await page.goto('http://localhost:5173/exercises', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(screenshotsDir, '07-exercise-library.png') });
    console.log('Captured 07-exercise-library.png');

    // 5. Workout Logging Form
    console.log('5. Visiting Workout Logging Form (/workouts/new)...');
    await page.goto('http://localhost:5173/workouts/new', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(screenshotsDir, '08-workout-logging.png') });
    console.log('Captured 08-workout-logging.png');

    // 6. Workout History
    console.log('6. Visiting Workout History (/workouts)...');
    await page.goto('http://localhost:5173/workouts', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(screenshotsDir, '09-workout-history.png') });
    console.log('Captured 09-workout-history.png');

    // 7. Goals Management
    console.log('7. Visiting Goals Management (/goals)...');
    await page.goto('http://localhost:5173/goals', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(screenshotsDir, '06-goal-management.png') });
    console.log('Captured 06-goal-management.png');

    // 8. Progress Analytics
    console.log('8. Visiting Progress Analytics (/progress)...');
    await page.goto('http://localhost:5173/progress', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(screenshotsDir, '10-progress-analytics.png') });
    console.log('Captured 10-progress-analytics.png');

    // 9. Recommendations
    console.log('9. Visiting Recommendations (/recommendations)...');
    await page.goto('http://localhost:5173/recommendations', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(screenshotsDir, '11-recommendations.png') });
    console.log('Captured 11-recommendations.png');

    // 10. User Profile
    console.log('10. Visiting User Profile (/profile)...');
    await page.goto('http://localhost:5173/profile', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(screenshotsDir, '05-user-profile.png') });
    console.log('Captured 05-user-profile.png');

    // 11. Mobile Viewport Test (iPhone 14 size)
    console.log('11. Testing Mobile Responsive Viewport (390x844)...');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(screenshotsDir, '12-mobile-responsive.png') });
    console.log('Captured 12-mobile-responsive.png');

    console.log('--- All automated browser verification steps succeeded! ---');
  } catch (error) {
    console.error('Browser testing failed:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

runBrowserVerification();
