import { Page } from '@playwright/test';
import { BasePage } from './basePage';
import { ClientDetailPageLocators } from 'src/utils/types';

export class ClientDetailPage extends BasePage {
  elements: ClientDetailPageLocators;
  constructor(page: Page) {
    super(page);
    this.elements = {
      clientHeaderName: this.page.locator(`//a[@data-testid="client-header-name"]`),
      backToClientsLink: this.page.locator(`//a[@href="/clients"]`),
      clientUploadFileSection: this.page.locator(`//div[@data-testid="client-upload-files-cta"]`),
      courtBadge: this.page.locator(`//div[contains(@class, "ghost-Badge-root")]/span[text()="Court"]`),
    };
  }

  async getClientHeaderName() {
    return await this.elements.clientHeaderName.innerText();
  }

  async clickBackToClientsLink() {
    await this.elements.backToClientsLink.click();
    return this;
  }

  async clientUploadFileSectionIsVisible() {
    await this.isVisible(this.elements.clientUploadFileSection);
    return this;
  }

  async getClientIdFromUrl() {
    const url = this.page.url();
    const clientId = url.split('/').pop();
    return `client-${clientId}`;
  }

  async courtBadgeIsVisible() {
    return await this.isVisible(this.elements.courtBadge);
  }
}