import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am on the login page', async function (this: CustomWorld) {
  await this.loginPage?.openLoginPage();
  await this.loginPage?.waitForPageLoaded();
});

Given('I login to dashboard', async function (this: CustomWorld) {
  await this.loginPage?.openLoginPage();
  await this.loginPage?.waitForPageLoaded();
  await this.loginPage?.fillEmail(process.env.USERNAME!);
  await this.loginPage?.clickContinue();
  await this.loginPage?.waitForPageLoaded();
  await this.loginPage?.fillPassword(process.env.PASSWORD!);

  const responsePromise = this.page?.waitForResponse((response) => {
    return response.url().includes('/oauth/token') && response.status() === 200;
  });

  await this.loginPage?.clickContinue(),
  await this.mainMenu?.waitForPageLoaded(),
  await this.mainMenu?.waitForSelector(this.mainMenu?.elements.clientsMenu)
  
  try {
    const responseBody = await responsePromise;
    const response = await responseBody?.json();
    if (response){
      const token = response.access_token;
      this.shareData.token = token;
    }
  } catch {}

  const isClientsMenuVisible = await this.mainMenu?.isClientsMenuVisible();
  const isOrgMenuVisible = await this.mainMenu?.isOrgMenuVisible();
  const isSettingsMenuVisible = await this.mainMenu?.isSettingsMenuVisible();
  expect(isClientsMenuVisible).toBeTruthy();
  expect(isOrgMenuVisible).toBeTruthy();
  expect(isSettingsMenuVisible).toBeTruthy();

});

When('I login with credentials', async function (this: CustomWorld, dataTable: DataTable) {
  const data = dataTable.hashes()[0];
  const email = data.email;
  const password = data.password;
  await this.loginPage?.fillEmail(email);
  await this.loginPage?.clickContinue();
  await this.loginPage?.waitForPageLoaded();
  await this.loginPage?.fillPassword(password);
  await this.loginPage?.clickContinue();
});

Then('I should be redirected to the dashboard', async function (this: CustomWorld) {
  await this.mainMenu?.waitForPageLoaded();
  await this.mainMenu?.waitForSelector(this.mainMenu?.elements.clientsMenu);

  const isClientsMenuVisible = await this.mainMenu?.isClientsMenuVisible();
  const isOrgMenuVisible = await this.mainMenu?.isOrgMenuVisible();
  const isSettingsMenuVisible = await this.mainMenu?.isSettingsMenuVisible();

  expect(isClientsMenuVisible).toBeTruthy();
  expect(isOrgMenuVisible).toBeTruthy();
  expect(isSettingsMenuVisible).toBeTruthy();
});