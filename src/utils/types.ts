import { Locator } from "@playwright/test";

export type LoginPageLocators = {
  emailInput: Locator;
  passwordInput: Locator;
  continueButton: Locator;
}

export type MainMenuLocators = {
  clientsMenu: Locator;
  orgMenu: Locator;
  settingsMenu: Locator;
}

export type ClientPageLocators = {
  firstNameInput: Locator;
  lastNameInput: Locator;
  typeAgencyOption: Locator;
  typeCourtOption: Locator;
  createClientButton: Locator;
  createButton: Locator;
  cancelButton: Locator;
  clientsTable: Locator;
  clientRow: String;
  clientRowName: String;
  clientRowCreatedDate: String;
  clientRowAssingedTo: String;
  clientRowArchivedButton: String;
  clientRowViewClientButton: String;
  archiveClientPopupTitle: Locator;
  archiveClientPopupText: Locator;
  archiveClientPopupCancelButton: Locator;
  archiveClientPopupArchiveButton: Locator;
  archiveSuccessTitle: Locator;
  archiveSuccessDescription: Locator;
  searchClientInput: Locator;
}

export type ClientDetailPageLocators = {
  clientHeaderName: Locator;
  backToClientsLink: Locator;
  clientUploadFileSection: Locator;
  courtBadge: Locator;
}
