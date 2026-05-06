import { chromium, Browser, Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

interface PageInfo {
  title: string;
  url: string;
  elements: {
    buttons: string[];
    links: string[];
    forms: string[];
    headers: string[];
    tables: string[];
    navigation: string[];
  };
  screenshot: string;
}

const exploration: PageInfo[] = [];

async function capturePageInfo(page: Page, pageName: string): Promise<void> {
  try {
    const title = await page.title();
    const url = page.url();

    // Take screenshot
    const screenshotPath = `test-results/exploration/page-${pageName}.png`;
    const screenshotDir = path.dirname(screenshotPath);
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }
    await page.screenshot({ path: screenshotPath, fullPage: true });

    // Collect element information
    const buttons = await page.locator('button').allTextContents();
    const links = await page.locator('a').allTextContents();
    const forms = await page.locator('form').count();
    const headers = await page.locator('h1, h2, h3').allTextContents();
    const tables = await page.locator('table').count();
    const navItems = await page.locator('nav, [role="navigation"]').allTextContents();

    exploration.push({
      title,
      url,
      elements: {
        buttons: buttons.slice(0, 10),
        links: links.slice(0, 10),
        forms: [`${forms} form(s)`],
        headers: headers.slice(0, 10),
        tables: [`${tables} table(s)`],
        navigation: navItems.slice(0, 10),
      },
      screenshot: screenshotPath,
    });

    console.log(`✓ Captured: ${pageName} - ${title}`);
  } catch (error) {
    console.error(`✗ Error capturing ${pageName}:`, error);
  }
}

async function exploreApp(): Promise<void> {
  let browser: Browser | null = null;

  try {
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    console.log('Starting OrangeHRM exploration...\n');

    // 1. Navigate to login page
    console.log('1. Exploring Login Page');
    await page.goto('https://opensource-demo.orangehrmlive.com/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    await capturePageInfo(page, 'login');

    // 2. Login
    console.log('2. Logging in with provided credentials');
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    await capturePageInfo(page, 'dashboard');

    // 3. Explore Admin menu
    console.log('3. Exploring Admin menu');
    await page.click('[href="/web/index.php/admin/viewAdminModule"]');
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    await capturePageInfo(page, 'admin');

    // 4. Explore PIM menu
    console.log('4. Exploring PIM (Personnel Information Management)');
    await page.click('[href="/web/index.php/pim/viewPimModule"]');
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    await capturePageInfo(page, 'pim');

    // 5. Explore Leave menu
    console.log('5. Exploring Leave module');
    await page.click('[href="/web/index.php/leave/viewLeaveModule"]');
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    await capturePageInfo(page, 'leave');

    // 6. Explore Recruitment menu
    console.log('6. Exploring Recruitment module');
    await page.click('[href="/web/index.php/recruitment/viewRecruitmentModule"]');
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    await capturePageInfo(page, 'recruitment');

    // 7. Explore My Info
    console.log('7. Exploring My Info');
    await page.click('[href="/web/index.php/pim/viewMyDetails"]');
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    await capturePageInfo(page, 'myinfo');

    // 8. Explore Reports
    console.log('8. Exploring Reports');
    await page.click('[href="/web/index.php/pim/viewReportsModule"]');
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    await capturePageInfo(page, 'reports');

    // 9. Explore Settings
    console.log('9. Exploring Settings/Profile');
    await page.click('[data-testid="userProfileDropdown"]');
    await page.waitForTimeout(1000);

    console.log('\n✓ Exploration complete!');

    // Save exploration report
    const reportPath = 'test-results/exploration/report.json';
    const reportDir = path.dirname(reportPath);
    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
    }
    fs.writeFileSync(reportPath, JSON.stringify(exploration, null, 2));
    console.log(`✓ Report saved to: ${reportPath}`);

  } catch (error) {
    console.error('Error during exploration:', error);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

exploreApp();
