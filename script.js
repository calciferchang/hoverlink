const hoverElements = document.querySelectorAll(".internal-hover");

hoverElements.forEach((element) => {
  const video = element.querySelector("video");

  element.addEventListener("mousemove", (e) => {
    video.style.left =
      Math.min(e.pageX + 10, window.innerWidth - video.offsetWidth - 16) + "px";
    video.style.top = e.pageY + 10 + "px";
  });

  element.addEventListener("mouseenter", () => {
    video.style.display = "block";
    video.style.position = "absolute";
  });

  element.addEventListener("mouseleave", () => {
    video.style.display = "none";
  });
});
