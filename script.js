const hoverElement = document.querySelector(".internal-hover");
const video = hoverElement.querySelector("video");

hoverElement.addEventListener("mousemove", (e) => {
  video.style.left =
    Math.min(e.pageX + 10, window.innerWidth - video.offsetWidth) + "px";
  video.style.top = e.pageY + 10 + "px";
});

hoverElement.addEventListener("mouseenter", () => {
  video.style.display = "block";
  video.style.position = "absolute";
});

hoverElement.addEventListener("mouseleave", () => {
  video.style.display = "none";
});
