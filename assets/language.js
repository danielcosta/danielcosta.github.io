(() => {
  const routes = new Map([["en", "/"], ["pt", "/pt/"], ["es", "/es/"]]);
  const key = "preferred-language";
  const url = new URL(window.location.href);
  const pageLanguage = document.documentElement.lang.split("-")[0];

  if (url.searchParams.get("lang") === pageLanguage) {
    try {
      window.localStorage.setItem(key, pageLanguage);
      url.searchParams.delete("lang");
      window.history.replaceState(window.history.state, "", url);
    } catch {
      // Keep the explicit language in the URL if storage is unavailable.
    }
    return;
  }

  if (url.pathname !== "/") return;

  let savedLanguage;
  try {
    savedLanguage = window.localStorage.getItem(key);
  } catch {
    // The browser's languages still work when storage is unavailable.
  }

  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
  const preferredLanguage = [savedLanguage, ...browserLanguages]
    .map((language) => language?.toLowerCase().split("-")[0])
    .find((language) => routes.has(language));

  const target = routes.get(preferredLanguage);
  if (target && target !== url.pathname) {
    url.pathname = target;
    document.documentElement.dataset.languageRedirect = "true";
    window.location.replace(url);
  }
})();
