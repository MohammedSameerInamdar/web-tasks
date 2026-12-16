// Laundry Services Web App - JavaScript DOM project

// ---------- EmailJS settings ----------
const EMAILJS_PUBLIC_KEY = "EzA1sIWylVjBKpQmP";
const EMAILJS_SERVICE_ID = "service_vcv7c3w";
const EMAILJS_TEMPLATE_ID = "template_h1widh2";
// -----------------------------------------------------------------------------

// all the services
const services = [
    { id: 1, icon: "\uD83D\uDC54", name: "Dry Cleaning", price: 200 },
    { id: 2, icon: "\uD83E\uDDFA", name: "Wash & Fold", price: 100 },
    { id: 3, icon: "\uD83D\uDC55", name: "Ironing", price: 30 },
    { id: 4, icon: "\uD83E\uDDFD", name: "Stain Removal", price: 500 },
    { id: 5, icon: "\uD83D\uDC5C", name: "Leather & Suede Cleaning", price: 999 },
    { id: 6, icon: "\uD83D\uDC70", name: "Wedding Dress Cleaning", price: 2800 }
];

let cart = [];   // services added by the user

const serviceList = document.getElementById("serviceList");
const itemsList = document.getElementById("itemsList");
const totalAmount = document.getElementById("totalAmount");
const bookBtn = document.getElementById("bookBtn");
const bookMessage = document.getElementById("bookMessage");

// ---------- Services list (left div) ----------
function showServices() {
    // map is used to make a row for every service
    const rows = services.map((service) => {
        const added = cart.some((item) => item.id === service.id);
        const btnText = added ? "Remove Item &#8854;" : "Add Item &#8853;";
        const btnClass = added ? "service-btn remove" : "service-btn";

        return `
            <div class="service-row">
                <div>
                    <span class="service-name">${service.icon} ${service.name}</span>
                    <span class="service-price">\u20B9${service.price}.00</span>
                </div>
                <button class="${btnClass}" data-id="${service.id}">${btnText}</button>
            </div>
        `;
    });

    serviceList.innerHTML = rows.join("");
}

// ---------- Added items (right div) ----------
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
        totalAmount.textContent = "\u20B9 0";
        return;
    }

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

    // total amount updates dynamically
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalAmount.textContent = `\u20B9 ${total}.00`;
}

function showBookMessage(text, type) {
    bookMessage.textContent = text;
    bookMessage.className = `message ${type}`;
}

// Add Item / Remove Item buttons
serviceList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);
    const alreadyAdded = cart.some((item) => item.id === id);

    if (alreadyAdded) {
        // filter is used to remove the service from the cart
        cart = cart.filter((item) => item.id !== id);
    } else {
        cart.push(services.find((service) => service.id === id));
    }

    showServices();
    showCart();
    showBookMessage("", "");
});

// ---------- Book Now + email confirmation ----------
bookBtn.addEventListener("click", () => {
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (cart.length === 0) {
        showBookMessage("Add the items to the cart to book", "error");
        return;
    }

    if (fullName === "" || email === "" || phone === "") {
        showBookMessage("Please fill in your name, email and phone number", "error");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        showBookMessage("Please enter a valid email", "error");
        return;
    }

    if (typeof emailjs === "undefined") {
        showBookMessage("Email service could not be loaded. Check your internet connection.", "error");
        return;
    }

    // details of the order that go in the email
    const orderDetails = cart
        .map((item, index) => `${index + 1}. ${item.name} - Rs.${item.price}`)
        .join("\n");
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    // these names match the variables in the EmailJS template
    const templateParams = {
        name: fullName,
        email: email,
        time: new Date().toLocaleString(),
        message: `Phone: ${phone}\n\nServices booked:\n${orderDetails}\n\nTotal amount: Rs.${total}`
    };

    showBookMessage("Sending your booking...", "info");
    bookBtn.disabled = true;

    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

    emailjs
        .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(() => {
            showBookMessage("Thank you For Booking the Service We will get back to you soon!", "success");

            // clear the cart and the form
            cart = [];
            showServices();
            showCart();
            document.getElementById("fullName").value = "";
            document.getElementById("email").value = "";
            document.getElementById("phone").value = "";
        })
        .catch((error) => {
            console.log("EmailJS error:", error);
            showBookMessage("Sorry, the confirmation email could not be sent. Please try again.", "error");
        })
        .finally(() => {
            bookBtn.disabled = false;
        });
});

// ---------- Newsletter ----------
const subscribeBtn = document.getElementById("subscribeBtn");
const newsMessage = document.getElementById("newsMessage");

subscribeBtn.addEventListener("click", () => {
    const name = document.getElementById("newsName").value.trim();
    const email = document.getElementById("newsEmail").value.trim();

    if (name === "" || email === "") {
        newsMessage.textContent = "Please enter your name and email.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        newsMessage.textContent = "Please enter a valid email.";
        return;
    }

    newsMessage.textContent = `Thanks for subscribing, ${name}!`;
    document.getElementById("newsName").value = "";
    document.getElementById("newsEmail").value = "";
});

// when the page loads
showServices();
showCart();
