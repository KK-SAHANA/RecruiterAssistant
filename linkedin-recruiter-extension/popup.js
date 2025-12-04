// =====================
// EXISTING COLLECTION BUTTON
// =====================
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

  chrome.storage.local.set({ savedUrls: urls }, () => {
    console.log("Saved URLs to chrome.storage:", urls);
  });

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

    urls.forEach(url => chrome.tabs.create({ url }));
    const dashboardUrl = chrome.runtime.getURL("dashboard.html");
    chrome.tabs.create({ url: dashboardUrl });

  } catch (err) {
    console.error("Failed to send URLs:", err);
    alert("Backend might be OFF. Please run npm run dev.");
  }
});


// =====================
// DASHBOARD BUTTON
// =====================
document.getElementById("dashboardBtn").addEventListener("click", () => {
  const dashboardUrl = chrome.runtime.getURL("dashboard.html");
  chrome.tabs.create({ url: dashboardUrl });
});


// =====================
// NEW : LIKE & COMMENT SECTION
// =====================
const likeInput = document.getElementById("likeCount");
const commentInput = document.getElementById("commentCount");
const startFeedBtn = document.getElementById("startFeedBtn");

// Enable button only when both inputs valid
function validateInputs() {
  startFeedBtn.disabled = !(likeInput.value > 0 && commentInput.value > 0);
}

likeInput.addEventListener("input", validateInputs);
commentInput.addEventListener("input", validateInputs);

// On start engagement → Go to feed
startFeedBtn.addEventListener("click", () => {
  const likeCount = Number(likeInput.value);
  const commentCount = Number(commentInput.value);

  chrome.storage.local.set({ likeCount, commentCount }, () => {
    console.log("Engagement counts saved:", { likeCount, commentCount });
  });

  // Open LinkedIn Feed page
  chrome.tabs.create({ url: "https://www.linkedin.com/feed/" });
});
