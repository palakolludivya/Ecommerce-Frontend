const CartItems = document.querySelector(".cart-items");

function displayCartItems() {

  fetch("http://localhost:8080/api/cart")  // Backend API call
    .then(response => response.json())
    .then(items => {

      CartItems.innerHTML = ""; // Clear old items

      items.forEach(item => {
        const cartItem = document.createElement("div");
        cartItem.className = "cart_item";

        cartItem.innerHTML = `
          <p class="cart_id">ID: ${item.id}</p>

          <p class="cart_title">${item.product.name}</p>

          <img src="${item.product.imageUrl}" 
               alt="${item.product.name}" 
               class="cart_img" />

          <p class="cart_price">₹ ${item.product.price}</p>

          <p class="cart_qty">Qty: ${item.quantity}</p>

          <p class="cart_delete" data-id="${item.id}">Delete</p>
        `;

        CartItems.appendChild(cartItem);
      });

      setupDeleteButtons();
    })
    .catch(err => console.error("⚠ Error fetching cart:", err));
}

function setupDeleteButtons() {
  document.querySelectorAll(".cart_delete").forEach(btn => {
    btn.addEventListener("click", function () {
      const cartId = this.getAttribute("data-id");

      fetch(`http://localhost:8080/api/cart/${cartId}`, {
        method: "DELETE"
      })
        .then(() => {
          displayCartItems(); // Reload after delete
        })
        .catch(err => console.error("⚠ Delete failed:", err));
    });
  });
}

displayCartItems();
