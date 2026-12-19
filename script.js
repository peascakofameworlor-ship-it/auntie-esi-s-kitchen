const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

//2. Mobile menu: show and hide the links
const menuButton = document.querySelector("#menu-button");
const nav = document.querySelector("#site-nav");


menuButton.addEventListener("click", function(){
    nav.classList.toggle("open");
    if (nav.classList.contains("open")){
        menuButton.textContent = "Close";
    }else{
        menuButton.textContent = "Menu";
    }
});

//3. Dark mode
const themeButton = document.querySelector("#theme-button");

if(localStorage.getItem("theme")==="dark"){
    document.body.classList.add("dark");
    themeButton.textContent = "Light mode";
}

themeButton.addEventListener("click", function(){
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")){
        themeButton.textContent = "Light mode";
        localStorage.setItem("theme", "dark");
    }else {
        themeButton.textContent = "Dark mode";
        localStorage.setItem("theme", "light")
    }
});



// changing Eyebrow to greeting 
const greeting = document.querySelector("#greeting");
const hours = new Date().getHours();

if (hours >= 5 && hours <12 ){ 
    greeting.textContent ="Good Morning,";
    document.body.style.backgroundColor = "lightblue";
}
else if(hours >= 12 && hours < 17){
    greeting.textContent = "Good Afternoon,";
    
}
else if(hours >= 17 && hours < 21){
    greeting.textContent = "Good Evening,";
   // document.body.style.backgroundColor = "purple";
}
else {
    greeting.textContent = "Good Night";
    document.body.style.backgroundColor = "";
}

//Array of dishes

const dishes = [
    {
        name: "Fufu with light soup",
        description: "With goat meat",
        price: 60.00,
        category: "local",
    },
    {
        name: "Fufu with palm nut soup",
        description: "With fish",
        price: 55.00,
        category: "local",
    },
    {
        name: "Banku with okro stew",
        description: "With fish",
        price: 45.00,
        category: "local",
    },
    {
        name: "Fufu with Tilapia",
        description: "With pepper",
        price: 85.00,
        category: "local",
    },
    {
        name: "Jollof rice",
        description: "With chicken",
        price: 55.00,
        category: "rice dishes",
    },
    {
        name: "Waakye special",
        description: "",
        price: 40.00,
        category: "rice dishes",
    },
    {
        name: "Fried rice",
        description: "With chicken",
        price: 55.00,
        category: "rice dishes",
    },
    {
        name: "Plain rice",
        description: "With kontomire stew",
        price: 40.00,
        category: "rice dishes",
    },
    {
        name: "Sobolo",
        description: "With meat pie",
        price: 20.00,
        category: "drinks"
    },
    {
        name: "Asaana",
        description: "",
        price: 10.00,
        category: "drinks",
    },
    {
        name: "Lamugin",
        description: "",
        price: 10.00,
        category: "drinks",
    },
    {
        name: "Bottled water",
        description: "",
        price: 5.00,
        category:"drinks"

        
    }
];

// ORDER PLANNER

const orderDish = document.querySelector("#order-dish");
const orderQuantity = document.querySelector("#order-quantity");
const orderTotal = document.querySelector("#order-total");
const orderForm = document.querySelector("#order-form");

// Ghana cedi price formatter
const orderPriceFormat = new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS"
});

// Populate the dropdown using the existing dishes array
for (const dish of dishes) {

    const option = document.createElement("option");

    option.value = dish.name;
    option.textContent = `${dish.name} - ${orderPriceFormat.format(dish.price)}`;

    orderDish.appendChild(option);
}

// Calculate the total
function calculateOrderTotal() {

    const selectedDish = dishes.find(
        dish => dish.name === orderDish.value
    );

    const quantity = Number(orderQuantity.value);

    if (!selectedDish || !Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
        orderTotal.textContent = "GH₵ 0.00";
        return;
    }

    const total = selectedDish.price * quantity;

    orderTotal.textContent = orderPriceFormat.format(total);
}

// Update total when dish or quantity changes
orderDish.addEventListener("change", calculateOrderTotal);

orderQuantity.addEventListener("input", calculateOrderTotal);

// Send order to WhatsApp
orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const selectedDish = dishes.find(
        dish => dish.name === orderDish.value
    );

    const quantity = Number(orderQuantity.value);

    if (!selectedDish || !Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
        alert("Please select a dish and enter a valid quantity.");
        return;
    }

    const total = selectedDish.price * quantity;

    const message = `
Hello Auntie Esi's Kitchen!

I would like to place an order:

Dish: ${selectedDish.name}
Quantity: ${quantity}
Unit Price: ${orderPriceFormat.format(selectedDish.price)}
Total: ${orderPriceFormat.format(total)}

Thank you!
    `;

    // Replace with Auntie Esi's actual WhatsApp number
    const whatsappNumber = "233541365464";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});
// 1. Display dishes according to category

function showDishes(category) {
    dishList.innerHTML = "";
    function formatPrice(price) {
    return new Intl.NumberFormat("en-GH", {
        style: "currency",
        currency: "GHS"
    }).format(price);
}

    for (const dish of dishes) {
        if (category === "all" || dish.category === category) {
            dishList.innerHTML += `
                <article class="dish">
                    <div>
                        <h3>${dish.name}</h3>
                        <p>${dish.description}</p>
                    </div>
                    <p class="price">${formatPrice(dish.price)}</p>
                </article>
            `;
        }
    }
}

// 2. Filter buttons
const dishList = document.querySelector("#dish-list");
const filterButtons = document.querySelectorAll(".filter");
for (const button of filterButtons) {
    button.addEventListener("click", function() {
        for (const other of filterButtons) {
            other.classList.remove("active");
        }
        button.classList.add("active");
        showDishes(button.dataset.category);

    });
}
showDishes("all");

// 3. Display all dishes when the page loads


// 4. Open/Closed status
const badge = document.querySelector("#open-badge");
const now = new Date();
const hour = now.getHours() + now.getMinutes() / 60;

let opens = 7;
let closes = 21;

if (now.getDay() === 0) {
    opens = 12;
    closes = 20;
}

if (hour >= opens && hour < closes) {

    badge.textContent = `Open now, until ${closes > 12 ? closes - 12 : closes} PM`;
    badge.classList.add("open");
    badge.style.backgroundColor = "green";
    badge.style.color = "white";

} else {

    badge.textContent = "Closed now. See our hours below";
    badge.classList.add("closed");
    badge.style.backgroundColor = "var(--accent)";
    badge.style.color = "white";

}