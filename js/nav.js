(function () {
  var button = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (!button || !links) return;
  button.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    button.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();
