// Run with Playwright MCP browser_run_code_unsafe filename, serving this repo
// using python3 -m http.server 8779 --bind 127.0.0.1. No browser dependency ships.
async function test_theme_switch_in_browser(page) {
  await page.route('**/favicon.ico', route => route.fulfill({ status: 204 }));
  await page.goto('http://127.0.0.1:8779/tokens.css');
  await page.setContent('<link rel="stylesheet" href="/tokens.css"><main></main>');
  await page.locator('link').evaluate(link => new Promise((resolve, reject) => {
    if (link.sheet) resolve();
    else { link.onload = resolve; link.onerror = reject; }
  }));
  const result = await page.evaluate(() => {
    const families = ['positive', 'negative', 'warning', 'info', 'neutral', 'brand'];
    const roles = ['tint', 'border', 'ink', 'solid', 'on-solid'];
    const rules = [...document.styleSheets[0].cssRules];
    const rootRule = rules.find(rule => rule.selectorText === ':root');
    const darkRule = rules.find(rule => rule.selectorText === '[data-theme="dark"]');
    const read = theme => {
      if (theme === 'dark') document.documentElement.dataset.theme = 'dark';
      else document.documentElement.removeAttribute('data-theme');
      const output = {};
      for (const family of families) for (const role of roles) {
        const token = `--status-${family}-${role}`;
        const expected = (theme === 'dark' ? darkRule : rootRule).style.getPropertyValue(token).trim();
        const element = document.createElement('span');
        element.style.backgroundColor = `var(${token})`;
        document.querySelector('main').append(element);
        const actual = getComputedStyle(element).backgroundColor;
        element.style.backgroundColor = expected;
        if (!expected || actual !== getComputedStyle(element).backgroundColor) throw Error(token);
        output[token] = actual;
        element.remove();
      }
      return output;
    };
    const light = read('light');
    const dark = read('dark');
    const restored = read('light');
    if (JSON.stringify(light) !== JSON.stringify(restored)) throw Error('theme reset failed');
    if (light['--status-positive-border'] === dark['--status-positive-border']) throw Error('dark remap failed');
    return { verdict: 'PASS', checked: 90, sequence: ['light', 'dark', 'light'], light, dark };
  });
  return result;
}
