// main.js - Complete JavaScript code to link website functionalities

// Helper functions and constants for local storage management
const STORAGE_KEY = 'shoppingCart';

const getCart = () => {
    const cart = localStorage.getItem(STORAGE_KEY);
    // If no cart exists, return an empty array
    return cart ? JSON.parse(cart) : [];
};

const saveCart = (cart) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
};

// =========================================================
// 1. Add to Cart function
// =========================================================

const addToCart = (productName, productPriceText) => {
    let cart = getCart();

    // Extract price as a number
    const priceMatch = productPriceText.match(/(\d+(\.\d+)?)/);
    const price = priceMatch ? parseFloat(priceMatch[0]) : 0;
    
    // Attempt to find the product in the cart to increment quantity
    let existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        // Add the new product
        const newItem = {
            id: Date.now(), // Use timestamp as a unique identifier
            name: productName,
            price: price,
            quantity: 1
        };
        cart.push(newItem);
    }

    saveCart(cart);
    alert(`${productName} added to cart successfully (${getCartTotalItems()} item(s)).`);
};

// Helper function to calculate the total number of items
const getCartTotalItems = () => {
    return getCart().reduce((total, item) => total + item.quantity, 0);
};

// =========================================================
// 2. Cart Update and Rendering (cart.html page)
// =========================================================

const renderCart = () => {
    const cart = getCart();
    const tableBody = document.querySelector('#cart-table tbody');
    const summaryDiv = document.querySelector('#cart-summary');

    if (!tableBody || !summaryDiv) return; // Ensure we are on the cart page

    tableBody.innerHTML = ''; // Clear old content

    let subtotal = 0;
    const shippingCost = 25.00; // Fixed shipping cost for North Riyadh

    if (cart.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 20px;">Cart is empty. Start shopping!</td></tr>';
    } else {
        cart.forEach(item => {
            const row = tableBody.insertRow();
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            row.innerHTML = `
                <td>${item.name}</td>
                <td><input type="number" value="${item.quantity}" min="1" data-id="${item.id}" class="cart-quantity" style="width: 60px;"></td>
                <td>${item.price.toFixed(2)} ر.س</td>
                <td>${itemTotal.toFixed(2)} ر.س</td>
            `;
        });
    }

    const finalTotal = subtotal + shippingCost;

    // Update cart summary
    const summaryHTML = `
        <div><span>Subtotal:</span><span>${subtotal.toFixed(2)} ر.س</span></div>
        <div><span>Shipping Cost (North Riyadh):</span><span>${shippingCost.toFixed(2)} ر.س</span></div>
        
        <div style="margin: 15px 0;">
            <input type="text" placeholder="Enter Discount Code" style="padding: 10px; width: 60%;" disabled>
            <button class="btn btn-primary" style="padding: 10px;" disabled>Apply</button>
        </div>

        <hr style="margin: 15px 0;">
        <div style="font-size: 1.5em; font-weight: 700;"><span>Total:</span><span>${finalTotal.toFixed(2)} ر.س</span></div>
        
        <a href="#" class="btn btn-primary" style="width: 100%; text-align: center; margin-top: 20px;">
            Proceed to Checkout
        </a>
    `;

    summaryDiv.innerHTML = summaryHTML;
};


// =========================================================
// 3. Event Listeners Setup (on page load)
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 3.1 Setup 'Add to Cart' button listeners on all product pages
    const addButtons = document.querySelectorAll('.add-to-cart');
    addButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault(); 
            
            const card = button.closest('.product-card'); 
            // Ensure the element containing the price with class .product-price exists
            const priceElement = card.querySelector('.product-price');
            
            // Check for the existence of h4 and .product-price before adding
            if (card.querySelector('h4') && priceElement) {
                const name = card.querySelector('h4').innerText;
                const priceText = priceElement.innerText;
                addToCart(name, priceText);
            } else {
                console.error("Could not find product name or price.");
            }
        });
    });

    // 3.2 Run the cart rendering function only if we are on cart.html
    if (document.querySelector('#cart-table')) {
        renderCart();
    }
    
    // 3.3 Additional listeners can be added here (e.g., subscription form validation)
});