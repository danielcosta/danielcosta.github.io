(() => {
  const caption = document.querySelector("figcaption");
  const label = caption.querySelector("[data-forms]");
  const forms = label.dataset.forms.split(",");
  const image = document.querySelector(".art img");
  let index = 0;

  function showFigure() {
    label.textContent = `Fig. 0${index + 1} — ${forms[index]}`;
    image.src = `/assets/figure-${index}.webp`;
  }

  caption.querySelector("button").addEventListener("click", () => {
    index = (index + 1) % forms.length;
    showFigure();
  });
  showFigure();
  caption.hidden = false;

  const time = document.querySelector(".local time");
  const clock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit"
  });
  function updateClock() {
    time.textContent = clock.format(new Date());
  }
  updateClock();
  time.parentElement.hidden = false;
  setInterval(updateClock, 10000);
})();
