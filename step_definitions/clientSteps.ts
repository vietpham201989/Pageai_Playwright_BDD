import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { generateFakeClient } from '../src/utils/fakeData'
import * as apiHelper from '../src/utils/apiHelper'

const createClient = async (world: CustomWorld, firstName: string, lastName: string, clientType: string) => {
  if (firstName.toLowerCase() === 'random') {
    firstName = world.faker.person.firstName() + ' ' + world.faker.string.alphanumeric(10);
  }

  if (lastName.toLowerCase() === 'random') {
    lastName = world.faker.person.lastName();
  }

  const today = new Date();
  const createdDate = today.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  // Add to shareData

  world.shareData.client = {
    firstName,
    lastName,
    clientType,
    createdDate: createdDate
  };

  await world.clientPage?.clickCreateClientButton();
  await world.clientPage?.waitForSelector(world.clientPage?.elements.firstNameInput);
  await world.clientPage?.waitForSelectorToBeVisible(world.clientPage?.elements.firstNameInput);
  await world.clientPage?.fillFirstName(firstName);
  await world.clientPage?.fillLastName(lastName);

  if (clientType === 'Agency') {
    await world.clientPage?.selectAgencyType();
  } else if (clientType === 'Court') {
    await world.clientPage?.selectCourtType();
  }

  await world.clientPage?.clickCreateButton();
}

const searchClient = async (world: CustomWorld, firstName: string, lastName: string) => {
  if (firstName.toLowerCase() === 'random') {
    firstName = world.shareData.client?.firstName ?? ""
  }
  if (lastName.toLowerCase() === 'random') {
    lastName = world.shareData.client?.lastName ?? ""
  }

  const clientName = `${firstName} ${lastName}`;
  await world.clientPage?.searchClient(clientName);
}

Given(`I am on Clients page`, async function (this: CustomWorld) {
  await this.mainMenu?.clickClientsMenu();
  await this.clientPage?.waitForPageLoaded();
});

When(`I create a new client with the following details:`, async function (this: CustomWorld, dataTable: DataTable) {
  const data = dataTable.hashes()[0];

  let firstName = data["First Name"];
  let lastName = data["Last Name"];
  const clientType = data["Client Type"];

  await createClient(this, firstName, lastName, clientType);
});

When(`I create a new client with {string} and {string} with client type {string}`, async function (this: CustomWorld, firstName: string, lastName: string, clientType: string) {
  await createClient(this, firstName, lastName, clientType);
});

When(`I create a new client with {string} and {string} and client type {string} by API`, async function (this: CustomWorld, firstName: string, lastName: string, clientType: string) {
  if (firstName.toLowerCase() === 'random') {
    firstName = this.faker.person.firstName() + ' ' + this.faker.string.alphanumeric(10);
  }
  if (lastName.toLowerCase() === 'random') {
    lastName = this.faker.person.lastName();
  }
  const today = new Date();
  const createdDate = today.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  this.shareData.client = {
    firstName,
    lastName,
    clientType,
    createdDate: createdDate
  };
  const clientData = {
    firstName: firstName,
    lastName: lastName,
    type: clientType.toUpperCase(),
    bio: "",
  };
  if (this.apiContext) {
    const response = await apiHelper.createClient(this.apiContext, clientData, this.shareData.token);
    this.shareData.client.clientId = `client-${response.data.createClient.id}`;
    this.shareData.clientId = response.data.createClient.id;
  }
});

When(`I archive the client by API`, async function (this: CustomWorld) {
  const clientId = this.shareData.clientId;
  if (this.apiContext && clientId) {
    await apiHelper.archiveClient(this.apiContext, clientId, this.shareData.token);
  }
});

When(`I create a random client`, async function (this: CustomWorld) {
  const clientInfo = generateFakeClient();
  await createClient(this, clientInfo.firstName, clientInfo.lastName, clientInfo.clientType);
});


Then(`I should be navigated to the newly created client page`, async function (this: CustomWorld) {
  await this.clientDetailPage?.waitForPageLoaded();
  await this.clientDetailPage?.waitForSelector(this.clientDetailPage?.elements.clientUploadFileSection);
  await this.clientDetailPage?.waitForSelectorToBeVisible(this.clientDetailPage?.elements.clientUploadFileSection);
  const headerName = await this.clientDetailPage?.getClientHeaderName();
  const expectedName = `${this.shareData.client?.firstName} ${this.shareData.client?.lastName}`;

  expect(headerName).toBe(expectedName);

  await this.clientDetailPage?.clientUploadFileSectionIsVisible();

  if (this.shareData.client?.clientType === 'Agency') {
    await this.clientDetailPage?.pageShouldContainText(`Upload Case Files`);
    await this.clientDetailPage?.pageShouldContainText(`Start by uploading your client's case files.`);
    await this.clientDetailPage?.pageShouldContainText(`Page will quickly review the documents and generate in-depth summaries and a detailed timeline of events,`);
    await this.clientDetailPage?.pageShouldContainText(`which is inclusive of medical records, service history highlights, and previous claims.`);
  } else if (this.shareData.client?.clientType === 'Court') {
    const result = await this.clientDetailPage?.courtBadgeIsVisible();
    expect(result).toBeTruthy();

    await this.clientDetailPage?.pageShouldContainText(`Upload RBA`);
    await this.clientDetailPage?.pageShouldContainText(`Start by uploading your client's RBA.`);
    await this.clientDetailPage?.pageShouldContainText(`Page will quickly review the documents and generate in-depth summaries and a detailed timeline of events,`);
    await this.clientDetailPage?.pageShouldContainText(`which is inclusive of medical records, service history highlights, and previous claims.`);
  }

  const clientId = await this.clientDetailPage?.getClientIdFromUrl();
  if (this.shareData.client) {
    this.shareData.client.clientId = clientId;
  }
});

When(`I am back to the Clients page`, async function (this: CustomWorld) {
  await this.clientDetailPage?.waitForTimeout(1000);
  await this.clientDetailPage?.clickBackToClientsLink();
  await this.clientPage?.waitForPageLoaded();
  await this.clientDetailPage?.waitForTimeout(2000);
});

Then(`I should see the client in the list`, async function (this: CustomWorld) {
  await this.clientPage?.clientsTableIsVisible();
  const clientId = this.shareData.client?.clientId;
  const expectedName = `${this.shareData.client?.firstName} ${this.shareData.client?.lastName}`;
  const expectedDate = this.shareData.client?.createdDate;

  if (clientId) {
    await this.clientPage?.clientNameShouldBe(clientId, expectedName);
    await this.clientPage?.clientCreatedDateShouldBe(clientId, expectedDate!);
    await this.clientPage?.clientAssignedToShouldBe(clientId, 'Viet Pham');
  }
});

When(`I archive the client`, async function (this: CustomWorld) {
  const clientId = this.shareData.client?.clientId;
  const clientName = `${this.shareData.client?.firstName} ${this.shareData.client?.lastName}`;
  if (clientId) {
    await this.clientPage?.archiveClient(clientId);
    await this.clientPage?.archivePopupShouldBeVisible('Archive client', `Are you sure you want to archive ${clientName}?`);
    await this.clientPage?.clickArchivePopupArchiveButton();
    await this.clientPage?.archiveNotificationShouldBeVisible('Success', `Client archived`);
    await this.clientPage?.waitForTimeout(2000);
  }
});

Then(`I should not see the client in the list`, async function (this: CustomWorld) {
  const clientId = this.shareData.client?.clientId;
  if (clientId) {
    await this.clientPage?.verifyClientIsNotVisible(clientId);
  }
});

When(`I search for a client with the following details:`, async function (this: CustomWorld, dataTable: DataTable) {
  searchClient(this, dataTable.hashes()[0]["First Name"], dataTable.hashes()[0]["Last Name"]);
});

When(`I search for a client with {string} and {string}`, async function (this: CustomWorld, firstName: string, lastName: string) {
  await searchClient(this, firstName, lastName);
});
