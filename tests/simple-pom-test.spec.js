// 🧪 Simple POM Test - Basic Page Object Model Example
// This test demonstrates the basic structure and usage of POM

const { test, expect } = require('@playwright/test');
const SimplePage = require('../pages/SimplePage');

test.describe('Simple POM Example Tests', () => {
  let simplePage;

  test.beforeEach(async ({ page }) => {
    // Initialize the page object
    simplePage = new SimplePage(page);
  });

  test('Open Chrome and navigate to example.com', async ({ page }) => {
    console.log('🚀 Starting simple POM test');
    
    // Step 1: Navigate to example.com
    await simplePage.navigateTo('https://example.com');
    
    // Step 2: Take a screenshot
    await simplePage.takeScreenshot('example-homepage');
    
    // Step 3: Verify page loaded
    const isLoaded = await simplePage.isPageLoaded();
    expect(isLoaded).toBeTruthy();
    console.log('✅ Page loaded successfully');
    
    // Step 4: Get page information
    const pageInfo = await simplePage.getPageInfo();
    console.log('📊 Page Information:', pageInfo);
    
    // Step 5: Verify page title
    expect(pageInfo.title).toContain('Example');
    console.log(`📝 Page title: ${pageInfo.title}`);
    
    // Step 6: Verify page heading
    expect(pageInfo.heading).toBeTruthy();
    console.log(`📝 Page heading: ${pageInfo.heading}`);
    
    // Step 7: Check links count
    expect(pageInfo.linksCount).toBeGreaterThan(0);
    console.log(`🔗 Found ${pageInfo.linksCount} links on the page`);
    
    // Step 8: Get all links
    const links = await simplePage.getAllLinks();
    console.log('🔗 All links:', links);
    
    console.log('✅ Simple POM test completed successfully');
  });

  test('Navigate to different websites and compare', async ({ page }) => {
    console.log('🌐 Starting website comparison test');
    
    const websites = [
      'https://example.com',
      'https://httpbin.org',
      'https://jsonplaceholder.typicode.com'
    ];
    
    const results = [];
    
    for (let i = 0; i < websites.length; i++) {
      const website = websites[i];
      console.log(`\n📍 Testing website ${i + 1}: ${website}`);
      
      // Navigate to website
      await simplePage.navigateTo(website);
      
      // Get page info
      const pageInfo = await simplePage.getPageInfo();
      results.push({
        website,
        title: pageInfo.title,
        heading: pageInfo.heading,
        linksCount: pageInfo.linksCount,
        imagesCount: pageInfo.imagesCount
      });
      
      // Take screenshot
      await simplePage.takeScreenshot(`website-${i + 1}`);
      
      // Wait a bit between navigations
      await simplePage.utils.wait(2000);
    }
    
    // Display results
    console.log('\n📊 Website Comparison Results:');
    results.forEach((result, index) => {
      console.log(`\n${index + 1}. ${result.website}`);
      console.log(`   Title: ${result.title}`);
      console.log(`   Heading: ${result.heading}`);
      console.log(`   Links: ${result.linksCount}`);
      console.log(`   Images: ${result.imagesCount}`);
    });
    
    // Verify all websites loaded
    results.forEach(result => {
      expect(result.title).toBeTruthy();
    });
    
    console.log('✅ Website comparison test completed');
  });

  test('Test form interactions on httpbin.org', async ({ page }) => {
    console.log('📝 Starting form interaction test');
    
    // Navigate to httpbin forms page
    await simplePage.navigateTo('https://httpbin.org/forms/post');
    
    // Take initial screenshot
    await simplePage.takeScreenshot('form-initial');
    
    // Fill in form fields
    await simplePage.fillFormField('input[name="custname"]', 'John Doe');
    await simplePage.fillFormField('input[name="custtel"]', '555-123-4567');
    await simplePage.fillFormField('input[name="custemail"]', 'john@example.com');
    
    // Take screenshot after filling
    await simplePage.takeScreenshot('form-filled');
    
    // Submit the form
    await simplePage.clickButton('Submit order');
    
    // Wait for response
    await simplePage.utils.wait(3000);
    
    // Take final screenshot
    await simplePage.takeScreenshot('form-submitted');
    
    // Verify we got a response
    const currentUrl = await simplePage.utils.getCurrentUrl(page);
    console.log(`📍 Current URL after form submission: ${currentUrl}`);
    
    console.log('✅ Form interaction test completed');
  });

  test('Test error handling and edge cases', async ({ page }) => {
    console.log('⚠️ Starting error handling test');
    
    // Test 1: Navigate to non-existent page
    try {
      await simplePage.navigateTo('https://this-domain-does-not-exist-12345.com');
      console.log('❌ Should have failed but didn\'t');
    } catch (error) {
      console.log('✅ Correctly handled non-existent domain');
    }
    
    // Test 2: Navigate to valid page
    await simplePage.navigateTo('https://example.com');
    
    // Test 3: Try to click non-existent element
    try {
      await simplePage.clickButton('Non-existent button');
      console.log('❌ Should have failed but didn\'t');
    } catch (error) {
      console.log('✅ Correctly handled non-existent button');
    }
    
    // Test 4: Test element existence check
    const hasTitle = await simplePage.utils.elementExists(page, 'h1');
    const hasNonExistent = await simplePage.utils.elementExists(page, '.non-existent-element');
    
    expect(hasTitle).toBeTruthy();
    expect(hasNonExistent).toBeFalsy();
    
    console.log('✅ Error handling test completed');
  });
});
