// 🎯 CommonLocators.js - Centralized locator management
// This file contains all the common selectors used across the application

class CommonLocators {
  // Navigation elements
  static navigation = {
    logo: '.logo',
    menu: '.menu',
    homeLink: 'a[href="/"]',
    aboutLink: 'a[href="/about"]',
    contactLink: 'a[href="/contact"]'
  };

  // Form elements
  static forms = {
    input: 'input',
    button: 'button',
    submitButton: 'button[type="submit"]',
    textarea: 'textarea',
    select: 'select'
  };

  // Common page elements
  static page = {
    title: 'h1',
    subtitle: 'h2',
    paragraph: 'p',
    link: 'a',
    image: 'img'
  };

  // Loading states
  static loading = {
    spinner: '.spinner',
    loadingText: '.loading',
    progressBar: '.progress-bar'
  };

  // Error messages
  static errors = {
    errorMessage: '.error',
    validationError: '.validation-error',
    alert: '.alert'
  };

  // Success messages
  static success = {
    successMessage: '.success',
    confirmation: '.confirmation',
    toast: '.toast'
  };
}

module.exports = CommonLocators;
