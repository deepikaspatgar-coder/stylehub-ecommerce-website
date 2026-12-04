// Shopping Cart
let cart = [];

// Add Product to Cart
function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    updateCart();

    alert(name + " added to cart!");
}

// Update Cart Details
function updateCart() {
    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    cartCount.textContent = cart.length;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function(item, index) {
        total += item.price;

        cartItems.innerHTML += `
            <p>
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </p>
        `;
    });

    cartTotal.textContent = total;
}

// Remove Product
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Show Shopping Cart
function showCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

// Demo Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully! Thank you for shopping with StyleHub.");

        cart = [];
        updateCart();
    }
}

// Initial Cart Display
updateCart();