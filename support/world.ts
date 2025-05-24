import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { BrowserContext, Browser, chromium, Page, APIRequestContext } from '@playwright/test';
import { ClientPage } from "../src/pages/clientPage";
import { LoginPage } from "../src/pages/loginPage";
import { MainMenu } from "../src/pages/mainMenu";
import { ClientDetailPage } from "../src/pages/clientDetailPage";
import { faker } from '@faker-js/faker';

// Define a type for shared data across steps
export interface SharedData {
  client?: {
    firstName?: string;
    lastName?: string;
    clientType?: string;
    clientId?: string;
    createdDate?: string;
  };
  [key: string]: any; // Allow storing any other data
}

export interface CustomWorld extends World {
  browser: Browser | null;
  context: BrowserContext | null;
  page: Page | null;
  apiContext: APIRequestContext | null;
  loginPage: LoginPage | null;
  mainMenu: MainMenu | null;
  clientPage: ClientPage | null;
  clientDetailPage: ClientDetailPage | null;
  shareData: SharedData;
  faker: typeof faker;

  setup: () => Promise<void>;
  teardown: () => Promise<void>;
}

export class PlaywrightWorld extends World implements CustomWorld {
  browser: Browser | null = null;
  context: BrowserContext | null = null;
  page: Page | null = null;
  apiContext: APIRequestContext | null = null;
  loginPage: LoginPage | null = null;
  mainMenu: MainMenu | null = null;
  clientPage: ClientPage | null = null;
  clientDetailPage: ClientDetailPage | null = null;
  shareData: SharedData = {};
  faker = faker;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async setup() {
    // Launch the browser in headless mode
    this.browser = await chromium.launch({ headless: false });

    // Create a new context with the configured viewport size
    this.context = await this.browser.newContext({
      viewport: { width: 1920, height: 1080 }
    });

    // Create a new page
    this.page = await this.context.newPage();
    this.apiContext = this.page.request;
    this.loginPage = new LoginPage(this.page);
    this.mainMenu = new MainMenu(this.page);
    this.clientPage = new ClientPage(this.page);
    this.clientDetailPage = new ClientDetailPage(this.page);
  }

  async teardown() {
    // Close the page, context and browser
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();

    this.page = null;
    this.context = null;
    this.browser = null;
  }
}

setWorldConstructor(PlaywrightWorld);
