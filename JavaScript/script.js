// JavaScript Document
// PRODUCT PAGE CAROUSEL
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);

const nextButton = document.querySelector('.next');
const prevButton = document.querySelector('.prev');

const slideWidth = slides[0].getBoundingClientRect().width;

// Arrange slides next to each other
slides.forEach((slide, index) => {
    slide.style.left = slideWidth * index + 'px';
});

// Move to slide function
function moveToSlide(track, currentSlide, targetSlide) {
    track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
    currentSlide.classList.remove('current-slide');
    targetSlide.classList.add('current-slide');
}

// Next button
nextButton.addEventListener('click', () => {
    const currentSlide = track.querySelector('.current-slide');
    let nextSlide = currentSlide.nextElementSibling;

    if (!nextSlide) {
        nextSlide = slides[0]; // loop back to first slide
    }

    moveToSlide(track, currentSlide, nextSlide);
});

// Prev button
prevButton.addEventListener('click', () => {
    const currentSlide = track.querySelector('.current-slide');
    let prevSlide = currentSlide.previousElementSibling;

    if (!prevSlide) {
        prevSlide = slides[slides.length - 1]; // loop to last slide
    }

    moveToSlide(track, currentSlide, prevSlide);
});

// CART SYSTEM

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count in header
function updateCartCount() {
    document.getElementById("cart-count").textContent = cart.length;
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Add item to cart
function addToCart(name, price) {
    cart.push({ name, price: parseFloat(price) });
    saveCart();
    updateCartCount();
    renderCartItems();
}

// Render cart drawer items
function renderCartItems() {
    const cartList = document.getElementById("cart-items");
    const totalDisplay = document.getElementById("cart-total");

    if (!cartList) return; // If not on a page with the drawer

    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.name} - $${item.price.toFixed(2)}
            <button class="remove-item" data-index="${index}">Remove</button>
        `;
        cartList.appendChild(li);
    });

    totalDisplay.textContent = total.toFixed(2);

    // Remove item buttons
    document.querySelectorAll(".remove-item").forEach(btn => {
        btn.addEventListener("click", () => {
            const index = btn.getAttribute("data-index");
            cart.splice(index, 1);
            saveCart();
            updateCartCount();
            renderCartItems();
        });
    });
}

// Open/close cart drawer
const cartDrawer = document.getElementById("cart-drawer");
const cartIcon = document.querySelector(".cart-icon");
const closeCart = document.getElementById("close-cart");

if (cartIcon) {
    cartIcon.addEventListener("click", () => {
        cartDrawer.classList.add("open");
        renderCartItems();
    });
}

if (closeCart) {
    closeCart.addEventListener("click", () => {
        cartDrawer.classList.remove("open");
    });
}

// Add-to-cart buttons
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.getAttribute("data-name");
        const price = button.getAttribute("data-price");
        addToCart(name, price);
    });
});

// Initialize cart count on page load
updateCartCount();
