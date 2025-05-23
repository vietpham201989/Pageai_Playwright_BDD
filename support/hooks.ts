import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { PlaywrightWorld } from './world';

setDefaultTimeout(60 * 1000); // Set default timeout to 60 seconds

// Before each scenario
Before(async function(this: PlaywrightWorld) {
  await this.setup();
});

// After each scenario
After(async function(this: PlaywrightWorld, scenario: any) {
  if (scenario.result?.status === 'failed') {
    // Take a screenshot if the scenario failed
    const screenshot = await this.page?.screenshot({ fullPage: true });
    if (screenshot) {
      this.attach(screenshot, 'image/png');
    }
  }
  await this.teardown();
});
