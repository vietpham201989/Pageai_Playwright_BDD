import { Page } from '@playwright/test';
import { BasePage } from './basePage';
import { ClientPageLocators } from 'src/utils/types';
import { expect } from '@playwright/test';

export class ClientPage extends BasePage {
  elements: ClientPageLocators;

  constructor(page: Page) {
    super(page);
    this.elements = {
      firstNameInput: this.page.locator(`//input[@placeholder="Enter first name..."]`),
      lastNameInput: this.page.locator(`//input[@placeholder="Enter last name..."]`),
      typeAgencyOption: this.page.locator(`//label[text()="Agency"]`),
      typeCourtOption: this.page.locator(`//label[text()="Court"]`),
      createClientButton: this.page.locator(`//button[@data-testid="create-client-button"]`),
      createButton: this.page.locator(`//button[div[span[text()="Create"]]]`),
      cancelButton: this.page.locator(`//button[div[span[text()="Cancel"]]]`),
      clientsTable: this.page.locator(`//table[@data-testid="clients-table"]`),
      clientRow: `//tr[@data-testid="__CLIENT_ID__"]`,
      clientRowName: `//tr[@data-testid="__CLIENT_ID__"]//div[@data-testid="client-name"]//span | //tr[@data-testid="__CLIENT_ID__"]//div[@data-testid="client-name"]//mark`,
      clientRowCreatedDate: `//tr[@data-testid="__CLIENT_ID__"]/td/div[text()="__TEXT__"]`,
      clientRowAssingedTo: `//tr[@data-testid="__CLIENT_ID__"]//div[@data-testid="assignee-name"]`,
      clientRowArchivedButton: `//tr[@data-testid="__CLIENT_ID__"]//button[@data-testid="archive-client"]`,
      clientRowViewClientButton: `//tr[@data-testid="__CLIENT_ID__"]//span[text()="View client"]`,
      archiveClientPopupTitle: this.page.locator(`//section[@role="dialog"]//h2`),
      archiveClientPopupText: this.page.locator(`//section[@role="dialog"]/div[contains(@class, "ghost-Modal-body")]/div/div[1]`),
      archiveClientPopupCancelButton: this.page.locator(`//section[@role="dialog"]//button[@data-test-id="cancel-archive"]`),
      archiveClientPopupArchiveButton: this.page.locator(`//section[@role="dialog"]//button[@data-testid="confirm-archive"]`),
      archiveSuccessTitle: this.page.locator(`//div[contains(@class, "ghost-Notification-title")]`),
      archiveSuccessDescription: this.page.locator(`//div[contains(@class, "ghost-Notification-description")]`),
      searchClientInput: this.page.locator(`//input[@placeholder="Search for clients..."]`),
    }
  }

  async clickCreateClientButton() {
    await this.click(this.elements.createClientButton);
  }

  async fillFirstName(firstName: string) {
    await this.fill(this.elements.firstNameInput, firstName);
  }

  async fillLastName(lastName: string) {
    await this.fill(this.elements.lastNameInput, lastName);
  }

  async selectAgencyType() {
    await this.click(this.elements.typeAgencyOption);
  }

  async selectCourtType() {
    await this.click(this.elements.typeCourtOption);
  }

  async clickCreateButton() {
    await this.click(this.elements.createButton);
  }

  async clickCancelButton() {
    await this.click(this.elements.cancelButton);
  }

  async clientsTableIsVisible() {
    await this.isVisible(this.elements.clientsTable);
    return this;
  }

  async clientNameShouldBe(clientId: string, expectedName: string) {
    const locator = this.elements.clientRowName.replace(/__CLIENT_ID__/g, clientId)
    await this.waitForSelector(locator);
    await this.waitForSelectorToBeVisible(locator);
    expect((await this.page.locator(locator).innerText()).trim()).toContain(expectedName);
    
  }

  async clientCreatedDateShouldBe(clientId: string, expectedDate: string) {
    expect(await this.isVisible(this.elements.clientRowCreatedDate.replace('__CLIENT_ID__', clientId).replace('__TEXT__', expectedDate))).toBeTruthy();
    
  }

  async clientAssignedToShouldBe(clientId: string, expectedName: string) {
    expect((await this.page.locator(this.elements.clientRowAssingedTo.replace('__CLIENT_ID__', clientId)).innerText()).trim()).toBe(expectedName);
    
  }

  async archiveClient(clientId: string) {
    const locator = this.elements.clientRowArchivedButton.replace('__CLIENT_ID__', clientId);
    await this.waitForSelectorToBeVisible(locator);
    await this.click(locator);
    return this;
  }

  async clickViewClientButton(clientId: string) {
    await this.click(this.elements.clientRowViewClientButton.replace('__CLIENT_ID__', clientId));
    return this;
  }

  async archivePopupShouldBeVisible(title: string, text: string) {
    await this.isVisible(this.elements.archiveClientPopupTitle);
    expect(await this.elements.archiveClientPopupTitle.innerText()).toBe(title);
    expect(await this.elements.archiveClientPopupText.innerText()).toBe(text);
    return this;
  }

  async clickArchivePopupCancelButton() {
    await this.click(this.elements.archiveClientPopupCancelButton);
    return this;
  }

  async clickArchivePopupArchiveButton() {
    await this.click(this.elements.archiveClientPopupArchiveButton);
    return this;
  }

  async archiveNotificationShouldBeVisible(title: string = "Success", description: string = "Client archived") {
    await this.isVisible(this.elements.archiveSuccessTitle, 15000);
    await this.waitForTimeout(1000);
    expect(await this.elements.archiveSuccessTitle.innerText()).toBe(title);
    expect(await this.elements.archiveSuccessDescription.innerText()).toBe(description);
    return this;
  }

  async verifyClientIsNotVisible(clientId: string) {
    const locator = this.elements.clientRow.replace('__CLIENT_ID__', clientId);
    await this.page.locator(locator).waitFor({
      state: 'detached',
      timeout: 10000,
    });
    return this;
  }

  async searchClient(clientName: string) {
    await this.fill(this.elements.searchClientInput, clientName);
    return this;
  }
}