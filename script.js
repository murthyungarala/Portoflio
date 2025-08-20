function navClick() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("see");
}
const roles = [
  "Web Developer",
  "Front-End Developer",
  "UI Designer",
  "Freelancer",
];
let index = 0;
const element = document.getElementById("element");

function changeText() {
  element.textContent = roles[index];
  index = (index + 1) % roles.length;
}
changeText();
setInterval(changeText, 2000);
