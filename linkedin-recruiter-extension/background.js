chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "OPEN_LINKS") {
    let delay = 0;
    msg.urls.forEach(url => {
      setTimeout(() => chrome.tabs.create({ url }), delay);
      delay += 5000; // 5 sec so page loads fully
    });
  }
});
