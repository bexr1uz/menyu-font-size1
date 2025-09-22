function myFunction() {
  document.querySelectorAll(".navbar a").forEach(el => {
    let size = parseInt(window.getComputedStyle(el).fontSize);
    el.style.fontSize = (size + 3) + "px";
  });
}