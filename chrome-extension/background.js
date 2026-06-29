const STARTUP_URLS = [
  "https://www.apple.com",
  "https://www.paypal.com",
  "https://www.icloud.com",
  "https://www.whoer.net",
  "https://www.youtube.com/watch?v=GvZOMRGdY1w"
];

chrome.runtime.onStartup.addListener(async () => {
  const existingTabs = await chrome.tabs.query({});
  const openUrls = existingTabs.map(tab => tab.url || "");

  let firstNew = true;
  for (const url of STARTUP_URLS) {
    const urlObj = new URL(url);
    const alreadyOpen = openUrls.some(open => {
      try {
        const openObj = new URL(open);
        // For YouTube, match full path+search; for others, match hostname only
        if (urlObj.hostname === "www.youtube.com") {
          return openObj.hostname === urlObj.hostname &&
                 openObj.pathname === urlObj.pathname &&
                 openObj.searchParams.get("v") === urlObj.searchParams.get("v");
        }
        return openObj.hostname === urlObj.hostname;
      } catch {
        return false;
      }
    });

    if (alreadyOpen) continue;
    chrome.tabs.create({ url, active: firstNew });
    firstNew = false;
  }
});
