// 🛠️ CommonUtils.js - Common utility functions
// This file contains reusable utility functions for all tests

class CommonUtils {
  /**
   * Wait for a specific amount of time
   * @param {number} milliseconds - Time to wait
   */
  static async wait(milliseconds) {
    console.log(`⏱️ Waiting for ${milliseconds}ms`);
    await new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  /**
   * Take a screenshot with timestamp
   * @param {Object} page - Playwright page object
   * @param {string} name - Screenshot name
   */
  static async takeScreenshot(page, name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `screenshots/${name}-${timestamp}.png`;
    await page.screenshot({ path: filename });
    console.log(`📸 Screenshot saved: ${filename}`);
    return filename;
  }

  /**
   * Get current timestamp
   * @returns {string} Current timestamp
   */
  static getCurrentTimestamp() {
    return new Date().toISOString();
  }

  /**
   * Log a message with timestamp
   * @param {string} message - Message to log
   * @param {string} level - Log level (info, warn, error)
   */
  static log(message, level = 'info') {
    const timestamp = new Date().toLocaleTimeString();
    const emoji = level === 'error' ? '❌' : level === 'warn' ? '⚠️' : 'ℹ️';
    console.log(`${emoji} [${timestamp}] ${message}`);
  }

  /**
   * Wait for element to be visible
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   * @param {number} timeout - Timeout in milliseconds
   */
  static async waitForElement(page, selector, timeout = 10000) {
    console.log(`🔍 Waiting for element: ${selector}`);
    await page.waitForSelector(selector, { timeout });
  }

  /**
   * Check if element exists on page
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   * @returns {boolean} True if element exists
   */
  static async elementExists(page, selector) {
    try {
      await page.waitForSelector(selector, { timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get element text content
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   * @returns {string} Element text
   */
  static async getElementText(page, selector) {
    const element = page.locator(selector);
    return await element.textContent();
  }

  /**
   * Click element safely
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   */
  static async clickElement(page, selector) {
    console.log(`🖱️ Clicking element: ${selector}`);
    await page.click(selector);
  }

  /**
   * Fill input field safely
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   * @param {string} text - Text to fill
   */
  static async fillField(page, selector, text) {
    console.log(`✍️ Filling field ${selector} with: ${text}`);
    await page.fill(selector, text);
  }

  /**
   * Get page title
   * @param {Object} page - Playwright page object
   * @returns {string} Page title
   */
  static async getPageTitle(page) {
    return await page.title();
  }

  /**
   * Get current URL
   * @param {Object} page - Playwright page object
   * @returns {string} Current URL
   */
  static async getCurrentUrl(page) {
    return page.url();
  }
}

module.exports = CommonUtils;
