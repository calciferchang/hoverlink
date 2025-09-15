document.addEventListener("mousemove", function (event) {
  const x = event.clientX; // X-coordinate relative to the viewport
  const y = event.clientY; // Y-coordinate relative to the viewport

  // If you need coordinates relative to the entire document (including scroll)
  // const pageX = event.pageX;
  // const pageY = event.pageY;

  console.log(`Mouse position: X=${x}, Y=${y}`);
});

const content = document.querySelector("#content");
const internalLinks = content.querySelectorAll("a.internal");
console.log(internalLinks);
