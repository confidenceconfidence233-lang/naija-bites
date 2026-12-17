// ============================================
// NAIJA BITES - COMPLETE JAVASCRIPT
// ============================================


// ============================================
// 1. WEBSITE SETTINGS
// ============================================

const WHATSAPP_NUMBER = "2349017301052";

const DELIVERY_FEE = 1000;


// ============================================
// 2. FOOD MENU
// ============================================

const foods = [

    {
        id: 1,
        name: "Jollof Rice",
        category: "rice",
        description: "Delicious Nigerian party jollof rice.",
        price: 3500,
        image: "food-1"
    },

    {
        id: 2,
        name: "Fried Rice",
        category: "rice",
        description: "Tasty fried rice with fresh vegetables.",
        price: 4000,
        image: "food-2"
    },

    {
        id: 3,
        name: "Egusi Soup",
        category: "soups",
        description: "Traditional egusi soup with assorted meat.",
        price: 4500,
        image: "food-3"
    },

    {
        id: 4,
        name: "Pounded Yam",
        category: "soups",
        description: "Soft pounded yam served with delicious soup.",
        price: 3000,
        image: "food-4"
    },

    {
        id: 5,
        name: "Pepper Soup",
        category: "soups",
        description: "Hot and spicy Nigerian pepper soup.",
        price: 5000,
        image: "food-5"
    },

    {
        id: 6,
        name: "Grilled Chicken",
        category: "grills",
        description: "Well-seasoned and grilled chicken.",
        price: 4500,
        image: "food-6"
    },

    {
        id: 7,
        name: "Suya",
        category: "grills",
        description: "Spicy Nigerian grilled meat.",
        price: 3500,
        image: "food-7"
    },

    {
        id: 8,
        name: "Moi Moi",
        category: "snacks",
        description: "Freshly prepared Nigerian bean pudding.",
        price: 1500,
        image: "food-8"
    },

    {
        id: 9,
        name: "Puff Puff",
        category: "snacks",
        description: "Soft, sweet and freshly fried puff puff.",
        price: 1200,
        image: "food-9"
    }

];


// ============================================
// 3. SELECT HTML ELEMENTS
// ============================================

const foodContainer = document.getElementById("food-container");

const specialContainer = document.getElementById("special-container");

const cartItems = document.getElementById("cart-items");

const subtotalElement = document.getElementById("subtotal");

const deliveryElement = document.getElementById("delivery");

const totalElement = document.getElementById("total");

const checkoutButton = document.getElementById("checkout");

const themeButton = document.getElementById("theme-toggle");

const reservationForm = document.getElementById("reservation-form");


// ============================================
// 4. SHOPPING CART
// ============================================

let cart = [];


// ============================================
// 5. FORMAT NIGERIAN CURRENCY
// ============================================

function formatPrice(amount) {

    return amount.toLocaleString("en-NG");

}


// ============================================
// 6. DISPLAY FOOD CARDS
// ============================================

function displayFoods(category = "all") {

    foodContainer.innerHTML = "";

    const filteredFoods = category === "all"
        ? foods
        : foods.filter(food => food.category === category);

    if (filteredFoods.length === 0) {

        foodContainer.textContent = "No food available in this category.";

        return;

    }

    filteredFoods.forEach(food => {

        const foodCard = document.createElement("div");

        foodCard.className = "food-card";

        foodCard.innerHTML = `

            <img
                src="${document.getElementById(food.image) .src}"
                alt="${food.name}"
                loading="lazy"
            >

            <h3>${food.name}</h3>

            <p>${food.description}</p>

            <div class="price">
                ₦${formatPrice(food.price)}
            </div>

            <button type="button" class="add-to-cart">
                Add to Cart +
            </button>

        `;

        const addButton = foodCard.querySelector(".add-to-cart");

        addButton.addEventListener("click", function () {

            addToCart(food.id);

        });

        foodContainer.appendChild(foodCard);

    });

}


// ============================================
// 7. DISPLAY TODAY'S SPECIAL
// ============================================

function displaySpecials() {

    specialContainer.innerHTML = "";

    const specialFoods = [foods[0], foods[2], foods[5]];

    specialFoods.forEach(food => {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `

            <img
                src="${ document.getElementById(food.image).src}"
                alt="${food.name}"
                loading="lazy"
            >

            <h3>${food.name}</h3>

            <p>${food.description}</p>

            <div class="price">
                ₦${formatPrice(food.price)}
            </div>

            <button type="button" class="add-to-cart">
                Order This Meal
            </button>

        `;

        card.querySelector("button").addEventListener("click", function () {

            addToCart(food.id);

        });

        specialContainer.appendChild(card);

    });

}


// ============================================
// 8. ADD FOOD TO CART
// ============================================

function addToCart(foodId) {

    const food = foods.find(item => item.id === foodId);

    if (!food) return;

    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            ...food,

            quantity: 1

        });

    }

    displayCart();

    showNotification(food.name + " added to your cart!");

}


// ============================================
// 9. DISPLAY SHOPPING CART
// ============================================

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";

    } else {

        cart.forEach(item => {

            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";

            cartItem.innerHTML = `

                <div>

                    <strong>${item.name}</strong>

                    <p>
                        ₦${formatPrice(item.price)} × ${item.quantity}
                    </p>

                    <strong>
                        ₦${formatPrice(item.price * item.quantity)}
                    </strong>

                </div>

                <div class="cart-controls">

                    <button
                        type="button"
                        class="decrease-button"
                        aria-label="Decrease quantity"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        type="button"
                        class="increase-button"
                        aria-label="Increase quantity"
                    >+</button>

                    <button
                        type="button"
                        class="remove-button"
                    >Remove</button>

                </div>

            `;

            cartItem.querySelector(".increase-button")
                .addEventListener("click", function () {

                    changeQuantity(item.id, 1);

                });

            cartItem.querySelector(".decrease-button")
                .addEventListener("click", function () {

                    changeQuantity(item.id, -1);

                });

            cartItem.querySelector(".remove-button")
                .addEventListener("click", function () {

                    removeFromCart(item.id);

                });

            cartItems.appendChild(cartItem);

        });


        const clearButton = document.createElement("button");

        clearButton.type = "button";

        clearButton.textContent = "Clear Cart";

        clearButton.addEventListener("click", clearCart);

        cartItems.appendChild(clearButton);

    }

    calculateTotal();

}


// ============================================
// 10. INCREASE OR DECREASE QUANTITY
// ============================================

function changeQuantity(foodId, amount) {

    const item = cart.find(food => food.id === foodId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeFromCart(foodId);

    } else {

        displayCart();

    }

}


// ============================================
// 11. REMOVE FOOD FROM CART
// ============================================

function removeFromCart(foodId) {

    cart = cart.filter(item => item.id !== foodId);

    displayCart();

}


// ============================================
// 12. CLEAR CART
// ============================================

function clearCart() {

    if (cart.length === 0) return;

    const confirmation = confirm(
        "Are you sure you want to clear your cart?"
    );

    if (confirmation) {

        cart = [];

        displayCart();

    }

}


// ============================================
// 13. CALCULATE TOTAL
// ============================================

function calculateTotal() {

    const subtotal = cart.reduce(function (sum, item) {

        return sum + item.price * item.quantity;

    }, 0);

    const delivery = cart.length > 0 ? DELIVERY_FEE : 0;

    const total = subtotal + delivery;

    subtotalElement.textContent = formatPrice(subtotal);

    deliveryElement.textContent = formatPrice(delivery);

    totalElement.textContent = formatPrice(total);

}


// ============================================
// 14. NOTIFICATION MESSAGE
// ============================================

function showNotification(message) {

    let notification = document.getElementById("notification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "notification";

        notification.setAttribute("role", "status");

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(notification.timer);

    notification.timer = setTimeout(function () {

        notification.classList.remove("show");

    }, 2500);

}


// ============================================
// 15. CHECKOUT
// ============================================

function checkout() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty. Please add food first.");

        return;

    }

    const customerName = prompt("Enter your full name:");

    if (!customerName || !customerName.trim()) {

        alert("Please enter your name.");

        return;

    }

    const customerPhone = prompt("Enter your phone number:");

    if (!customerPhone || !customerPhone.trim()) {

        alert("Please enter your phone number.");

        return;

    }

    const customerAddress = prompt("Enter your delivery address:");

    if (!customerAddress || !customerAddress.trim()) {

        alert("Please enter your delivery address.");

        return;

    }

    const instructions = prompt("Any additional instructions?") || "None";


    let orderDetails = "";

    cart.forEach(item => {

        orderDetails +=
            `${item.name} x ${item.quantity} = ₦${formatPrice(item.price * item.quantity)}\n`;

    });


    const subtotal = cart.reduce((sum, item) => {

        return sum + item.price * item.quantity;

    }, 0);

    const delivery = DELIVERY_FEE;

    const total = subtotal + delivery;


    const message = `

*NEW ORDER - NAIJA BITES*

CUSTOMER DETAILS

Name: ${customerName.trim()}

Phone: ${customerPhone.trim()}

Delivery Address: ${customerAddress.trim()}


ORDER DETAILS

${orderDetails}

Subtotal: ₦${formatPrice(subtotal)}

Delivery Fee: ₦${formatPrice(delivery)}

TOTAL: ₦${formatPrice(total)}

Extra Instructions: ${instructions.trim()}

Thank you for choosing Naija Bites!

`;


    const whatsappLink =

        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;


    window.location.href = whatsappLink;

}


// ============================================
// 16. CONNECT CHECKOUT BUTTON
// ============================================

checkoutButton.addEventListener("click", checkout);


// ============================================
// 17. FOOD CATEGORY FILTER
// ============================================

const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        categoryButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        this.classList.add("active");

        const selectedCategory = this.dataset.category;

        displayFoods(selectedCategory);

    });

});


// ============================================
// 18. DARK MODE
// ============================================

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const darkModeEnabled = document.body.classList.contains("dark-mode");

    themeButton.textContent = darkModeEnabled ? "☀️" : "🌙";

    localStorage.setItem("naijaBitesDarkMode", darkModeEnabled);

});


// Remember dark mode after refreshing.

if (localStorage.getItem("naijaBitesDarkMode") === "true") {

    document.body.classList.add("dark-mode");

    themeButton.textContent = "☀️";

}


// ============================================
// 19. TABLE RESERVATION
// ============================================

reservationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("reservation-name").value.trim();

    const phone = document.getElementById("reservation-phone").value.trim();

    const date = document.getElementById("reservation-date").value;

    const time = document.getElementById("reservation-time").value;

    const guests = document.getElementById("reservation-guests").value;

    const message = document.getElementById("reservation-message").value.trim();


    if (!name || !phone || !date || !time || !guests) {

        alert("Please complete all required reservation fields.");

        return;

    }

    if (Number(guests) < 1) {

        alert("Please enter a valid number of guests.");

        return;

    }


    const reservationMessage = `

*NEW TABLE RESERVATION - NAIJA BITES*

Name: ${name}

Phone: ${phone}

Date: ${date}

Time: ${time}

Number of Guests: ${guests}

Additional Message: ${message || "None"}

Thank you!

`;


    const whatsappLink =

        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(reservationMessage)}`;


    window.location.href = whatsappLink;

});


// ============================================
// 20. SET MINIMUM RESERVATION DATE
// ============================================

const reservationDate = document.getElementById("reservation-date");

const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

reservationDate.min = localToday;


// ============================================
// 21. START THE WEBSITE
// ============================================

displayFoods();

displaySpecials();

displayCart();

console.log("Naija Bites is running successfully!");