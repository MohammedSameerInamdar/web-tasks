// Interactive Greeting - DOM manipulation

const greeting = document.getElementById("greeting");
const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const colorBoxes = document.querySelectorAll(".color-box");

// change the greeting message when the button is clicked
greetBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();

    if (name === "") {
        greeting.textContent = "Hello";
    } else {
        greeting.textContent = `Hello, ${name}`;
    }
});

// fill each box with the colour written in it when clicked
colorBoxes.forEach((box) => {
    box.addEventListener("click", () => {
        box.style.backgroundColor = box.textContent.toLowerCase();
    });
});
