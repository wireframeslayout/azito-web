// AZITO 実機スクリーンショット撮影ヘルパー
// 使い方: node shots/capture.mjs <script>  — <script> は login 後に実行する関数名
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire('/home/server01/workspace/azito-agent-base/package.json');
const { chromium } = require('playwright');

const SHOTS = '/home/server01/workspace/azito-web/shots';

// 起動中の AZITO サーバープロセスから UI トークンを取得（PID は毎回探索）
function findToken() {
  for (const pid of fs.readdirSync('/proc').filter((d) => /^\d+$/.test(d))) {
    try {
      const cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8');
      if (!cmd.includes('src/main.ts') || !cmd.includes('tsx')) continue;
      const env = fs.readFileSync(`/proc/${pid}/environ`, 'utf8').split('\0');
      const t = (env.find((l) => l.startsWith('AZITO_UI_TOKEN=')) || '').slice(15);
      if (t) return t;
    } catch {}
  }
  throw new Error('AZITO server process with AZITO_UI_TOKEN not found');
}
const token = findToken();

export async function withApp(fn, { width = 1440, height = 900, mobile = false } = {}) {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    ...(mobile ? { isMobile: true, hasTouch: true } : {}),
  });
  const page = await context.newPage();
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  const input = page.locator('input');
  if ((await input.count()) > 0) {
    await input.first().fill(token);
    await page.getByRole('button', { name: '接続' }).click();
    await page.waitForTimeout(3000);
  }
  try {
    await fn(page, SHOTS);
  } finally {
    await browser.close();
  }
}
