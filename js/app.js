// ==========================
// LOAD PRODUCTS FROM BACKEND
// ==========================

function loadProducts() {
  fetch("http://localhost:8080/api/products")
    .then(res => res.json())
    .then(products => {
      const productContainer = document.querySelector(".products"); 
      productContainer.innerHTML = ""; // clear existing UI

      products.forEach(product => {
        const item = document.createElement("div");
        item.className = "product_item";

        item.innerHTML = `
          <img src="${product.imageUrl}" class="product_img" alt="${product.name}">
          <h3>${product.name}</h3>
          <p class="product_price">₹ ${product.price}</p>
          <button class="add_to_cart" 
              data-id="${product.id}" 
              data-name="${product.name}"
              data-image="${product.imageUrl}"
              data-price="${product.price}">
              Add to Cart
          </button>
        `;

        productContainer.appendChild(item);
      });

      setupAddToCart();
    })
    .catch(err => console.log("Product Load Error:", err));
}

loadProducts();


// ==========================
// ADD TO CART (Backend API)
// ==========================

function setupAddToCart() {
  const AddToCartButtons = document.querySelectorAll(".add_to_cart");

  AddToCartButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const productId = btn.getAttribute("data-id");

      fetch(`http://localhost:8080/api/cart/add/${productId}`, {
        method: "POST",
      })
      .then(() => {
        alert("Added to cart!");
      })
      .catch(err => console.error("Add to Cart Failed:", err));
    });
  });
}


// ==========================
// ====== YOUR EXISTING CODE
// ==========================

// countdown timer
var countDownDate = new Date("Jan 5, 2024 15:37:25").getTime();

var x = setInterval(function () {
  var now = new Date().getTime();
  var distance = countDownDate - now;
  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("demo").innerHTML =
    days + "d " + hours + "h " + minutes + "m " + seconds + "s ";

  if (distance < 0) {
    clearInterval(x);
    document.getElementById("demo").innerHTML = "EXPIRED";
  }
}, 1000);


// swiper
var swiper = new Swiper(".mySwiper", {
  slidesPerView: 2,
  spaceBetween: 10,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    640: { slidesPerView: 2, spaceBetween: 10 },
    768: { slidesPerView: 3, spaceBetween: 10 },
    1024: { slidesPerView: 4, spaceBetween: 10 },
  },
});


// Scroll reveal
ScrollReveal().reveal(".top_nav", {
  origin: "bottom",
  distance: "20px",
  opacity: 0,
});
ScrollReveal().reveal(".nav", {
  origin: "bottom",
  distance: "20px",
  opacity: 0,
  delay: 100,
});
ScrollReveal().reveal(".header", {
  origin: "bottom",
  distance: "20px",
  opacity: 0,
  delay: 200,
});
ScrollReveal().reveal(".section", {
  origin: "bottom",
  distance: "20px",
  opacity: 0,
  duration: 1000,
  delay: 100,
});
ScrollReveal().reveal(".footer", {
  origin: "bottom",
  distance: "20px",
  opacity: 0,
  duration: 1000,
  delay: 100,
});


// mobile nav
const hamburger = document.querySelector(".hamburger");
const Nav = document.querySelector(".mobile_nav");

hamburger.addEventListener("click", () => {
  Nav.classList.toggle("mobile_nav_hide");
});
<script src="js/app.js"></script>
