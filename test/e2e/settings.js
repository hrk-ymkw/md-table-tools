'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const net = require('node:net');
const { spawn, spawnSync } = require('node:child_process');
const { chromium } = require('playwright-core');
const root = path.resolve(__dirname, '../..');
const executable = process.env.VSCODE_BIN || (process.platform === 'win32'
  ? path.join(process.env.LOCALAPPDATA, 'Programs', 'Microsoft VS Code', 'Code.exe') : 'code');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'mdt-settings-gui-'));
fs.copyFileSync(path.join(root, 'test/fixtures/demo.md'), path.join(temp, 'demo.md'));
fs.copyFileSync(path.join(root, 'test/fixtures/icon.png'), path.join(temp, 'icon.png'));
async function until(fn, name, timeout = 60000) {
  const end = Date.now() + timeout;
  let last;
  while (Date.now() < end) {
    try { if (await fn()) return; } catch (e) { last = e; }
    await new Promise(r => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for ${name}: ${last || ''}`);
}
async function main() {
  const server = net.createServer();
  await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  await new Promise(resolve => server.close(resolve));
  const child = spawn(executable, [
    `--remote-debugging-port=${port}`, '--new-window', '--locale=en', '--skip-welcome', '--skip-release-notes',
    '--disable-workspace-trust', `--user-data-dir=${path.join(temp, 'user')}`, `--extensions-dir=${path.join(temp, 'extensions')}`,
    `--extensionDevelopmentPath=${root}`, path.join(temp, 'demo.md')
  ], { stdio: 'ignore' });
  let browser, page;
  try {
    await until(async () => { try { browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`, { timeout: 1000 }); return true; } catch { return false; } }, 'debugging');
    const context = browser.contexts()[0];
    await until(() => context.pages().length, 'window');
    page = context.pages()[0];
    await page.locator('.monaco-editor').first().waitFor({ state: 'visible', timeout: 60000 });
    await page.keyboard.press('Control+,');
    await page.waitForTimeout(1000);
    await page.keyboard.insertText('mdTableTools.language');
    const select = page.locator('select[aria-label="mdTableTools.language"]');
    await select.waitFor({ state: 'attached', timeout: 30000 });
    const initial = fs.readFileSync(path.join(temp, 'demo.md'), 'utf8');
    for (const [language, menuText] of [['ja', '行を下に追加'], ['en', 'Insert Row Below']]) {
      await select.selectOption(language);
      await until(() => {
        const file = path.join(temp, 'user', 'User', 'settings.json');
        return fs.existsSync(file) && fs.readFileSync(file, 'utf8').includes(`"mdTableTools.language": "${language}"`);
      }, `save ${language} in settings`);
      console.log(`PASS selected ${language} in settings and verified the saved preference`);
      await page.keyboard.press('Escape');
      await page.locator('.monaco-modal-editor-block').waitFor({ state: 'hidden', timeout: 10000 });
      await page.locator('.tab').filter({ hasText: 'demo.md' }).first().click();
      await page.keyboard.press('Control+Shift+p');
      const palette = page.locator('.quick-input-widget:visible');
      await palette.waitFor({ state: 'visible', timeout: 10000 });
      await page.keyboard.insertText('Developer: Reload Window');
      await palette.getByText('Developer: Reload Window', { exact: false }).first().waitFor({ timeout: 30000 });
      await page.keyboard.press('Enter');
      await page.waitForTimeout(5000);
      await until(async () => (await page.locator('.monaco-editor').count()) > 0, 'window reload');
      await page.locator('.tab').filter({ hasText: 'demo.md' }).first().click();
      await page.keyboard.press('Control+Shift+p');
      const openPalette = page.locator('.quick-input-widget:visible');
      await openPalette.waitFor({ state: 'visible', timeout: 10000 });
      await page.keyboard.insertText('Open Table Preview');
      await openPalette.getByText('Open Table Preview / テーブルプレビューを開く', { exact: false }).first().waitFor({ timeout: 30000 });
      await page.keyboard.press('Enter');
      let frame;
      await until(async () => {
        for (const candidate of page.frames()) {
          if (await candidate.locator('#mdt-body').count() && await candidate.locator('table.mdt').count()) { frame = candidate; return true; }
        }
        return false;
      }, `${language} preview`);
      await frame.locator('table.mdt tbody tr').first().locator('td').first().click({ button: 'right' });
      await frame.getByRole('button', { name: menuText, exact: true }).waitFor({ timeout: 30000 });
      console.log(`PASS ${language} preview menu after reloading the window`);
      if (language === 'ja') {
        await page.keyboard.press('Escape');
        await page.keyboard.press('Control+,');
        await page.waitForTimeout(1000);
        await page.keyboard.press('Control+a');
        await page.keyboard.insertText('mdTableTools.language');
        await select.waitFor({ state: 'attached', timeout: 30000 });
      }
    }
    if (fs.readFileSync(path.join(temp, 'demo.md'), 'utf8') !== initial) throw new Error('The sample Markdown changed');
    console.log('PASS sample Markdown remained unchanged');
  } catch (e) {
    if (page) {
      const results = path.join(root, 'test-results');
      fs.mkdirSync(results, { recursive: true });
      await page.screenshot({ path: path.join(results, 'settings-failure.png') }).catch(() => {});
      console.log((await page.locator('body').innerText()).slice(0, 6000));
    }
    console.error(e.stack || e); process.exitCode = 1;
  } finally {
    if (browser) await browser.close().catch(() => {});
    if (process.platform === 'win32' && child.pid) spawnSync('taskkill', ['/pid', String(child.pid), '/t', '/f'], { stdio: 'ignore' });
    else child.kill();
  }
}
main().catch(e => { console.error(e); process.exitCode = 1; });
