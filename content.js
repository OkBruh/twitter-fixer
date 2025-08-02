(function() {
  const url = document.location.href;
  if (url.startsWith("https://x.com/") && !url.includes("?lang=")) {
    let newUrl = url.replace(/\/$/, "");
    newUrl += "?lang=en";
    window.location.replace(newUrl);
  }
})();
