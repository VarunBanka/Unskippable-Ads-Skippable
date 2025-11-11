document.getElementById("check").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab.url.includes("youtube.com/watch")) {
    alert("Not a YouTube video page!");
    return;
  }

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    function: checkFullscreenAndRedirect
  });
});

function checkFullscreenAndRedirect() {
  const player = document.querySelector(".html5-video-player");
  const isFullscreen =
    document.fullscreenElement ||
    (player && player.classList.contains("ytp-fullscreen"));

  if (!isFullscreen) {
    alert("Video is not in fullscreen!");
    return;
  }

  const currentUrl = window.location.href;
  const modified = currentUrl.replace("youtube.com", "yout-ube.com");
  window.location.href = modified;
}
