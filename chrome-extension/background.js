const STARTUP_URLS = [
  "https://www.apple.com",
  "https://www.paypal.com",
  "https://www.icloud.com",
  "https://www.whois.net"
];

chrome.runtime.onStartup.addListener(() => {
  STARTUP_URLS.forEach((url, index) => {
    if (index === 0) {
      chrome.tabs.create({ url, active: true });
    } else {
      chrome.tabs.create({ url, active: false });
    }
  });
});
