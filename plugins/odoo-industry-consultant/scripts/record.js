const {chromium} = require('playwright');
const fs = require('fs');
const STEP_PAUSE = 1800;
const END_PAUSE = 4000;
const TYPE_DELAY = 50;
async function main() {
  const stepsFile = process.argv[2];
  const url = process.argv[3];
  const outDir = process.argv[4];
  fs.mkdirSync(outDir, {recursive: true});
  const browser = await chromium.launch({ channel: 'chrome', headless: true});
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const animations = fs.readFileSync(__dirname + '/animations.js', 'utf8');
  await page.addInitScript('(() => {\n' + animations + '\n})();');
  await page.goto(url + '/web/login');
  await page.fill('input[name="login"]', 'admin');
  await page.fill('input[name="password"]', 'admin');
  await page.click('form.oe_login_form button[type="submit"]');
  await page.waitForSelector('.o_web_client');
  const flow = JSON.parse(fs.readFileSync(stepsFile, 'utf8'));
  await page.screencast.start({ path: outDir + '/' + flow.flow + '.webm', size: { width: 1920, height: 1080 } });
  const t0 = Date.now();
  let report = { status: 'passed', flow: flow.flow, steps: flow.steps.length };
  if (flow.intro){
    await page.evaluate(() => window.odooAnim.intro());
  }
  for (const step of flow.steps){
    try {
      await page.evaluate((text) => window.odooAnim.caption(text), step.caption);
      step.start = Date.now() - t0;
      if (step.animation){
        for (const name of step.animation){
          if (step.selector){
            // gentle scroll, and only if needed (scrollIntoViewIfNeeded jumps at once)
            await page.locator(step.selector).waitFor();
            await page.locator(step.selector).evaluate((el) => window.odooAnim.smoothScroll(el));
            await page.locator(step.selector).evaluate((el, n) => window.odooAnim.animations[n](el), name);
          } else {
            await page.evaluate((n) => window.odooAnim.animations[n](document.body), name);
          }
        }
      }
      if (step.selector){
        await page.locator(step.selector).evaluate((el) => window.odooAnim.moveCursor(el));
      }
      const validActions = ['click', 'fill', 'press', 'goto', 'select'];
      if (step.action && !validActions.includes(step.action)) {
        throw new Error('unknown action: ' + step.action);
      }
      if (step.action === 'click'){
        await page.click(step.selector);
      }
      if (step.action === 'fill'){
        const element = page.locator(step.selector);
        await element.click();
        await element.pressSequentially(step.value, { delay: TYPE_DELAY });
      }
      if (step.action === 'press'){
        await page.keyboard.press(step.value);
      }
      if (step.action === 'goto'){
        await page.goto(url + step.value);
      }
      if (step.action === 'select'){
        await page.locator(step.selector).selectOption({label: step.value});
      }
      await page.waitForLoadState();
      // the ring stays during the pause, so the viewer can see what the step was about
      await page.waitForTimeout(step.hold || STEP_PAUSE);
      await page.locator('.o_loading_indicator').waitFor({ state: 'hidden' }); // Odoo still busy (PDF, email...)
      await page.evaluate(() => window.odooAnim.ringOff());
    } catch (error) {
      await page.screenshot({ path: outDir + '/fail.png' });
      report = {
        status: 'failed',
        step: step.step,
        selector: step.selector,
        url: page.url(),
        error: error.message.split('\n')[0]
      };
      break;
    }
  }
  fs.writeFileSync(stepsFile, JSON.stringify(flow, null, 2));
  if (report.status === 'passed') {
    await page.waitForTimeout(END_PAUSE);
    if (flow.outro){
      await page.evaluate(() => window.odooAnim.odooOutro());
    }
  }
  await page.screencast.stop();
  await browser.close();
  fs.writeFileSync(outDir + '/report.json', JSON.stringify(report, null, 2));
  process.exit(report.status === 'passed' ? 0 : 1);
}

main().catch((error) => {
  const outDir = process.argv[4];
  const report = { status: 'failed', step: 0, error: 'before the steps: ' + error.message.split('\n')[0] };
  fs.writeFileSync(outDir + '/report.json', JSON.stringify(report, null, 2));
  process.exit(1);
});
