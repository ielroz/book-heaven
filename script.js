// ================================
// Book Haven Bookstore - script.js
// ================================

document.addEventListener("DOMContentLoaded", function () {
    // ===== SUBSCRIBE FEATURE =====
    const subscribeBtn = document.getElementById("subscribeBtn");
    const subscribeInput = document.getElementById("subscribeEmail");

    if (subscribeBtn) {
        subscribeBtn.addEventListener("click", function () {
            if (subscribeInput.value.trim() === "") {
                alert("Please fill out this field.");
            } else {
                alert("Thank you for subscribing!");
                subscribeInput.value = "";
            }
        });
    }

    // ===== CART FEATURE USING sessionStorage =====
    const addToCartBtns = document.querySelectorAll(".add-to-cart");
    const viewCartBtn = document.getElementById("viewCartBtn");
    const clearCartBtn = document.getElementById("clearCartBtn");
    const processOrderBtn = document.getElementById("processOrderBtn");
    const cartModal = document.getElementById("cartModal");
    const cartItemsContainer = document.getElementById("cartItems");

    function getCart() {
        return JSON.parse(sessionStorage.getItem("cart")) || [];
    }

    function saveCart(cart) {
        sessionStorage.setItem("cart", JSON.stringify(cart));
    }

    // --- Add to Cart ---
    addToCartBtns.forEach(button => {
        button.addEventListener("click", function () {
            const product = this.getAttribute("data-product");
            const price = parseFloat(this.getAttribute("data-price"));
            let cart = getCart();
            cart.push({ product, price });
            saveCart(cart);
            alert(`${product} has been added to your cart.`);
        });
    });

    // --- Display Cart Items ---
    function displayCart() {
        const cart = getCart();
        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
        } else {
            let total = 0;
            cart.forEach(item => {
                const li = document.createElement("li");
                li.textContent = `${item.product} - $${item.price.toFixed(2)}`;
                cartItemsContainer.appendChild(li);
                total += item.price;
            });
            const totalEl = document.createElement("p");
            totalEl.textContent = `Total: $${total.toFixed(2)}`;
            cartItemsContainer.appendChild(totalEl);
        }
    }

    // --- View Cart Modal ---
    if (viewCartBtn) {
        viewCartBtn.addEventListener("click", function () {
            displayCart();
            cartModal.style.display = "flex";
        });
    }

    // --- Clear Cart ---
    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", function () {
            sessionStorage.removeItem("cart");
            displayCart();
            alert("Your cart has been cleared.");
        });
    }

    // --- Process Order ---
    if (processOrderBtn) {
        processOrderBtn.addEventListener("click", function () {
            const cart = getCart();
            if (cart.length === 0) {
                alert("Your cart is empty.");
            } else {
                alert("Thank you for your order! Your cart will now be cleared.");
                sessionStorage.removeItem("cart");
                displayCart();
            }
        });
    }

    // --- Close Modal when clicking outside it ---
    window.addEventListener("click", function (e) {
        if (e.target === cartModal) {
            cartModal.style.display = "none";
        }
    });

    // ===== CONTACT FORM FEATURE USING localStorage =====
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const feedback = document.getElementById("feedback").value.trim();

            if (!name || !email || !feedback) {
                alert("Please fill out all fields before submitting.");
                return;
            }

            let feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];
            feedbackList.push({
                name: name,
                email: email,
                message: feedback,
                date: new Date().toLocaleString()
            });

            localStorage.setItem("feedbackList", JSON.stringify(feedbackList));

            alert(`Thank you for your feedback, ${name}!`);
            contactForm.reset();
        });

        const clearFormBtn = document.getElementById("clearFormBtn");
        if (clearFormBtn) {
            clearFormBtn.addEventListener("click", function () {
                contactForm.reset();
            });
        }
    }
});
