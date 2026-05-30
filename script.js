// Typing Effect

const text = [
  "CSE Student",
  "Frontend Learner",
  "Future Full Stack Developer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

  if(count === text.length){
    count = 0;
  }

  currentText = text[count];
  letter = currentText.slice(0, ++index);

  document.getElementById("typing").textContent = letter;

  if(letter.length === currentText.length){
    count++;
    index = 0;
  }

  setTimeout(type, 150);

})();

// Contact Form

document.getElementById("contactForm")
.addEventListener("submit", function(e){

  e.preventDefault();

  alert("Message Sent Successfully!");
});

// Dark Light Mode

const themeToggle = document.getElementById("themeToggle");

themeToggle.onclick = () => {
  document.body.classList.toggle("light-mode");
};

// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.onclick = () => {
  menu.classList.toggle("active");
};
