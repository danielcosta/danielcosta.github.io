(() => {
  if (window.location.hostname !== "danielcosta.info" ||
      document.documentElement.dataset.languageRedirect === "true") {
    return;
  }

  const endpoint = "https://nalytics.worldwideweb.com.br/";
  const queue = window._paq = window._paq || [];
  queue.push(
    ["setTrackerUrl", endpoint + "matomo.php"],
    ["setSiteId", "19"],
    ["trackPageView"],
    ["enableLinkTracking"]
  );

  const script = document.createElement("script");
  script.async = true;
  script.src = endpoint + "matomo.js";
  document.head.append(script);
})();
