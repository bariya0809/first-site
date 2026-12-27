const button = document.querySelector("button");
const heading = document.querySelector("h1");
const page = document.querySelector("body");

let isGreeting = false;

button.addEventListener("click", function () {
  if (isGreeting === false) {
    heading.textContent = "Namaste, Intern! 🚀";
    page.style.backgroundColor = "#dbeafe";
    button.textContent = "Reset";
    isGreeting = true;
  } else {
    heading.textContent = "Hello Kathmandu!";
    page.style.backgroundColor = "#f0f4f8";
    button.textContent = "Say Hi";
    isGreeting = false;
  }
});
