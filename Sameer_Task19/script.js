// Service Booking Web App - DOM

// services that can be browsed
const services = [
    { name: "Dry Cleaning", price: 200, image: "drycleaning.jpg" },
    { name: "Ironing", price: 30, image: "ironing.jpg" },
    { name: "Wash And Fold", price: 140, image: "wash.jpg" }
];

let currentIndex = 0;   // which service is shown on the right
let cart = [];          // services added by the user

const itemsList = document.getElementById("itemsList");
const totalAmount = document.getElementById("totalAmount");
const serviceImg = document.getElementById("serviceImg");
const serviceName = document.getElementById("serviceName");
const servicePrice = document.getElementById("servicePrice");
const skipBtn = document.getElementById("skipBtn");
const addBtn = document.getElementById("addBtn");
const bookBtn = document.getElementById("bookBtn");
const message = document.getElementById("message");

// show the current service on the right side
function showService() {
    const service = services[currentIndex];
    serviceImg.src = service.image;
    serviceImg.alt = service.name;
    serviceName.textContent = service.name;
    servicePrice.textContent = `\u20B9${service.price}.00`;
}

// go to the next service (starts again after the last one)
function nextService() {
    currentIndex = (currentIndex + 1) % services.length;
    showService();
}

// show the added items and the total on the left side
function showCart() {
    if (cart.length === 0) {
        itemsList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">&#9432;</div>
                <p class="empty-title">No Items Added</p>
                <p class="empty-sub">Add items to the cart from the services bar</p>
            </div>
        `;
        bookBtn.classList.add("disabled");
    } else {
        const rows = cart.map((item, index) => {
            return `
                <div class="item-row">
                    <span class="col-sno">${index + 1}</span>
                    <span class="col-name">${item.name}</span>
                    <span class="col-price">\u20B9${item.price}.00</span>
                </div>
            `;
        });
        itemsList.innerHTML = rows.join("");
        bookBtn.classList.remove("disabled");
    }

    // total amount updates every time
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalAmount.textContent = `\u20B9 ${total}`;
}

function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
}

// Skip Item - show the next service
skipBtn.addEventListener("click", () => {
    nextService();
});

// Add Item - add to cart, then show the next service
addBtn.addEventListener("click", () => {
    cart.push(services[currentIndex]);
    showCart();
    showMessage("", "");
    nextService();
});

// Book now
bookBtn.addEventListener("click", () => {
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value.trim();

    if (cart.length === 0) {
        showMessage("Add the items to the cart to book", "error");
        return;
    }

    if (fullName === "" || email === "" || phone === "" || password === "") {
        showMessage("Please fill in all the details to book", "error");
        return;
    }

    showMessage(`Thank you ${fullName}, your booking is confirmed!`, "success");

    // clear the cart and the form
    cart = [];
    showCart();
    document.getElementById("fullName").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("password").value = "";
});

// when the page loads
showService();
showCart();
