(function () {
  // Create the persistent button once
  function createAdblockButton() {
    if (document.getElementById("yt-adblock-popup")) return;

    const popup = document.createElement("div");
    popup.id = "yt-adblock-popup";
    popup.textContent = "🚫 Block Ads";
    Object.assign(popup.style, {
      position: "fixed",
      bottom: "100px",
      right: "40px",
      background: "#ff0000",
      color: "white",
      padding: "16px 28px",
      borderRadius: "14px",
      fontWeight: "bold",
      fontSize: "18px",
      cursor: "pointer",
      zIndex: "999999",
      boxShadow: "0 8px 18px rgba(0,0,0,0.4)",
      fontFamily: "Arial, sans-serif",
      opacity: "0.95",
      transition: "transform 0.2s ease, opacity 0.3s ease",
    });

    popup.addEventListener("mouseenter", () => {
      popup.style.transform = "scale(1.05)";
    });
    popup.addEventListener("mouseleave", () => {
      popup.style.transform = "scale(1)";
    });

    popup.addEventListener("click", () => {
      const currentUrl = window.location.href;
      if (currentUrl.includes("youtube.com/watch")) {
        const newUrl = currentUrl.replace("youtube.com", "yout-ube.com");
        window.location.href = newUrl;
      } else {
        alert("Go to a YouTube video to use this!");
      }
    });

    document.body.appendChild(popup);
  }

  // Create button immediately
  createAdblockButton();

  // YouTube uses SPA navigation, so re-check when content changes
  const observer = new MutationObserver(() => {
    if (!document.getElementById("yt-adblock-popup")) {
      createAdblockButton();
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
})();
