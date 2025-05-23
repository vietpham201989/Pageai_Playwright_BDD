import { Page } from "@playwright/test";
import { BasePage } from "./basePage";
import { MainMenuLocators } from "../utils/types";

export class MainMenu extends BasePage {
  elements: MainMenuLocators;

  constructor(page: Page) {
    super(page);
    this.elements = {
      clientsMenu: this.page.locator(`//a[@data-testid="/clients"]`),
      orgMenu: this.page.locator(`//a[@data-testid="/organizations"]`),
      settingsMenu: this.page.locator(`//a[@data-testid="/settings"]`),
    }
  }

  async clickClientsMenu() {
    await this.waitForSelector(this.elements.clientsMenu);
    await this.click(this.elements.clientsMenu);
    return this;
  }

  async clickOrgMenu() {
    await this.waitForSelector(this.elements.orgMenu);
    await this.click(this.elements.orgMenu);
    return this;
  }

  async clickSettingsMenu() {
    await this.waitForSelector(this.elements.settingsMenu);
    await this.click(this.elements.settingsMenu);
    return this;
  }

  async isClientsMenuVisible() {
    await this.waitForSelectorToBeVisible(this.elements.clientsMenu);
    return this.elements.clientsMenu.isVisible();
  }

  async isOrgMenuVisible() {
    await this.waitForSelectorToBeVisible(this.elements.orgMenu);
    return this.elements.orgMenu.isVisible();
  }

  async isSettingsMenuVisible() {
    await this.waitForSelectorToBeVisible(this.elements.settingsMenu);
    return this.elements.settingsMenu.isVisible();
  }

}