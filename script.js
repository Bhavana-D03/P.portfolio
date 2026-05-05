// Typing Effect
const text = ["Hi, I'm Bhavana ⚡", "Creative Developer", "AI Explorer"];
let i = 0, j = 0;
let current = "";
let deleting = false;

function type() {
  current = text[i];
  
  if (!deleting) {
    document.querySelector(".typing").textContent = current.substring(0, j++);
    if (j > current.length) {
      deleting = true;
      setTimeout(type, 1000);
      return;
    }
  } else {
    document.querySelector(".typing").textContent = current.substring(0, j--);
    if (j === 0) {
      deleting = false;
      i = (i + 1) % text.length;
    }
  }
  setTimeout(type, deleting ? 50 : 100);
}
type();

// Cursor Glow
document.addEventListener("mousemove", e => {
  const cursor = document.querySelector(".cursor");
  cursor.style.top = e.clientY + "px";
  cursor.style.left = e.clientX + "px";
});

// Scroll
function scrollToProjects() {
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
}

// Popup
window.onload = () => {
  const popup = document.getElementById("popup");
  popup.style.display = "block";
  setTimeout(() => popup.style.display = "none", 3000);
};