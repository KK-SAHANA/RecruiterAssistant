document.getElementById("startBtn").addEventListener("click", async () => {
  const input = document.getElementById("profiles").value.trim();
  if (!input) {
    alert("Paste at least one URL!");
    return;
  }

  const urls = input.split("\n").map(url => url.trim()).filter(Boolean);
  if (urls.length > 5) {
    alert("Max 5 URLs allowed!");
    return;
  }

  // Save URLs locally (for dashboard convenience)
  chrome.storage.local.set({ savedUrls: urls }, () => {
    console.log("Saved URLs to chrome.storage:", urls);
  });

  // Also send URLs to backend so rows exist in DB
  try {
    for (const url of urls) {
      console.log("Sending URL to backend:", url);
      await fetch("http://localhost:3000/api/profiles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });
    }

    alert("Profiles saved to backend!");

    // Open LinkedIn tabs (optional)
    urls.forEach(url => chrome.tabs.create({ url }));

    // Auto-open dashboard
    const dashboardUrl = chrome.runtime.getURL("dashboard.html");
    chrome.tabs.create({ url: dashboardUrl });

  } catch (err) {
    console.error("Failed to send URLs to backend:", err);
    alert("Could not reach backend. Is npm run dev running?");
  }
});

document.getElementById("dashboardBtn").addEventListener("click", () => {
  const dashboardUrl = chrome.runtime.getURL("dashboard.html");
  chrome.tabs.create({ url: dashboardUrl });
});
