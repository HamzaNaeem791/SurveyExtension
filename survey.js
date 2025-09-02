(function () {
  function autoFill() {
    const radios = document.querySelectorAll("input[type='radio']");
    let delay = 0;

    radios.forEach(radio => {
      const text = radio.value.toLowerCase();
      const isChoice = text.includes("excellent") || text.includes("good");
      if (isChoice) {
        const pickExcellent = Math.random() < 0.6; // 60% Excellent, 40% Good
        if ((pickExcellent && text.includes("excellent")) || (!pickExcellent && text.includes("good"))) {
          setTimeout(() => radio.click(), delay);
          delay += 300;
        }
      }
    });

    setTimeout(() => {
      const form = document.querySelector("form");
      if (form) {
        form.submit();
        setTimeout(() => window.close(), 2000);
      }
    }, delay + 1000);
  }

  window.addEventListener("load", autoFill);
})();

