// 📄 SimplePage.js - Simple page object for basic web interactions
// This demonstrates the basic structure of a page object

const CommonLocators = require('../locators/CommonLocators');
const CommonUtils = require('../utils/CommonUtils');

class SimplePage {
  constructor(page) {
    this.page = page;
    this.locators = CommonLocators;
    this.utils = CommonUtils;
  }

  /**
   * Navigate to a URL
   * @param {string} url - URL to navigate to
   */
  async navigateTo(url) {
    this.utils.log(`🌐 Navigating to: ${url}`);
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getPageTitle() {
    this.utils.log('📝 Getting page title');
    return await this.utils.getPageTitle(this.page);
  }

  /**
   * Get page heading (h1)
   * @returns {Promise<string>} Page heading
   */
  async getPageHeading() {
    this.utils.log('📝 Getting page heading');
    return await this.utils.getElementText(this.page, this.locators.page.title);
  }

  /**
   * Check if page loaded successfully
   * @returns {Promise<boolean>} True if page loaded
   */
  async isPageLoaded() {
    this.utils.log('🔍 Checking if page is loaded');
    const hasTitle = await this.utils.elementExists(this.page, this.locators.page.title);
    const hasContent = await this.utils.elementExists(this.page, this.locators.page.paragraph);
    return hasTitle || hasContent;
  }

  /**
   * Click on a link
   * @param {string} linkText - Text of the link to click
   */
  async clickLink(linkText) {
    this.utils.log(`🔗 Clicking link: ${linkText}`);
    await this.page.click(`text=${linkText}`);
  }

  /**
   * Fill in a form field
   * @param {string} fieldSelector - CSS selector of the field
   * @param {string} text - Text to fill
   */
  async fillFormField(fieldSelector, text) {
    this.utils.log(`✍️ Filling form field: ${fieldSelector}`);
    await this.utils.fillField(this.page, fieldSelector, text);
  }

  /**
   * Click a button
   * @param {string} buttonText - Text of the button to click
   */
  async clickButton(buttonText) {
    this.utils.log(`🔘 Clicking button: ${buttonText}`);
    await this.page.click(`text=${buttonText}`);
  }

  /**
   * Wait for page to load completely
   * @param {number} timeout - Timeout in milliseconds
   */
  async waitForPageLoad(timeout = 10000) {
    this.utils.log('⏳ Waiting for page to load completely');
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Take a screenshot
   * @param {string} name - Screenshot name
   */
  async takeScreenshot(name) {
    this.utils.log(`📸 Taking screenshot: ${name}`);
    return await this.utils.takeScreenshot(this.page, name);
  }

  /**
   * Get all links on the page
   * @returns {Promise<Array<string>>} Array of link texts
   */
  async getAllLinks() {
    this.utils.log('🔗 Getting all links on page');
    const links = await this.page.locator(this.locators.page.link).all();
    const linkTexts = [];
    
    for (const link of links) {
      const text = await link.textContent();
      if (text && text.trim()) {
        linkTexts.push(text.trim());
      }
    }
    
    return linkTexts;
  }

  /**
   * Get all images on the page
   * @returns {Promise<Array<string>>} Array of image sources
   */
  async getAllImages() {
    this.utils.log('🖼️ Getting all images on page');
    const images = await this.page.locator(this.locators.page.image).all();
    const imageSources = [];
    
    for (const image of images) {
      const src = await image.getAttribute('src');
      if (src) {
        imageSources.push(src);
      }
    }
    
    return imageSources;
  }

  /**
   * Scroll to element
   * @param {string} selector - Element selector
   */
  async scrollToElement(selector) {
    this.utils.log(`📜 Scrolling to element: ${selector}`);
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Get page information summary
   * @returns {Promise<Object>} Page information object
   */
  async getPageInfo() {
    this.utils.log('📊 Getting page information');
    return {
      title: await this.getPageTitle(),
      heading: await this.getPageHeading(),
      url: await this.utils.getCurrentUrl(this.page),
      linksCount: (await this.getAllLinks()).length,
      imagesCount: (await this.getAllImages()).length,
      isLoaded: await this.isPageLoaded()
    };
  }
}

module.exports = SimplePage;
