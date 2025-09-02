(function () {
  function addButton() {
    const btn = document.createElement("button");
    btn.innerText = "🚀 Start Filling Surveys";
    Object.assign(btn.style, {
      position: "fixed",
      bottom: "20px",
      right: "20px",
      padding: "12px 18px",
      background: "#4CAF50",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      cursor: "pointer",
      zIndex: "9999",
      boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
    });

    btn.addEventListener("click", () => {
      const links = document.querySelectorAll("a.btn.btn-primary");
      links.forEach(link => {
        if (link.innerText.includes("Fill Survey")) {
          window.open(link.href, "_blank");
        }
      });
    });

    document.body.appendChild(btn);
  }
  
  window.addEventListener("load", addButton);
})();

