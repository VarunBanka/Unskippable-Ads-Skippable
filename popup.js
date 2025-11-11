document.addEventListener("DOMContentLoaded", () => {
  const checkBtn = document.getElementById("check");

  if (!checkBtn) {
    console.error("❌ Button with id 'check' not found in popup.html");
    return;
  }

  checkBtn.addEventListener("click", async () => {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      if (!tab || !tab.url || !tab.url.includes("youtube.com/watch")) {
        alert("Please open a YouTube video first!");
        return;
      }

      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: checkFullscreenAndRedirect
      });
    } catch (err) {
      console.error("Error executing script:", err);
      alert("Something went wrong. Try reloading the page!");
    }
  });
});

function checkFullscreenAndRedirect() {
  try {
    const player = document.querySelector(".html5-video-player");
    const isFullscreen =
      document.fullscreenElement ||
      (player && player.classList.contains("ytp-fullscreen"));

    if (!isFullscreen) {
      alert("Video is not in fullscreen!");
      return;
    }

    const currentUrl = window.location.href;
    const modifiedUrl = currentUrl.replace("youtube.com", "yout-ube.com");

    window.location.href = modifiedUrl;
  } catch (error) {
    console.error("Redirection error:", error);
    alert("Could not redirect — please try again.");
  }
}
