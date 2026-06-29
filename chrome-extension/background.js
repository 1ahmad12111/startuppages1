const STARTUP_URLS = [
  "https://www.apple.com",
  "https://www.paypal.com",
  "https://www.icloud.com",
  "https://www.whoer.net"
];

chrome.runtime.onStartup.addListener(async () => {
  const existingTabs = await chrome.tabs.query({});
  const openUrls = existingTabs.map(tab => tab.url && new URL(tab.url).hostname);

  let firstNew = true;
  for (const url of STARTUP_URLS) {
    const hostname = new URL(url).hostname;
    if (openUrls.includes(hostname)) continue;
    chrome.tabs.create({ url, active: firstNew });
    firstNew = false;
  }
});
