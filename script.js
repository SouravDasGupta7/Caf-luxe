document.addEventListener("DOMContentLoaded", () => {
  let user = JSON.parse(localStorage.getItem("user")) || {
    name: "Guest",
    email: "Not logged in",
    phone: "N/A",
    address: "N/A",
  };
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  let orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || [];

  const updateProfile = () => {
    document.getElementById("profileName").textContent = user.name;
    document.getElementById("profileEmail").textContent = user.email;
    document.getElementById("profilePhone").textContent = user.phone;
    document.getElementById("profileAddress").textContent = user.address;
  };
  updateProfile();

  const updateOrderHistory = () => {
    const orderHistoryDiv = document.getElementById("orderHistory");
    orderHistoryDiv.innerHTML = "";
    if (orderHistory.length === 0) {
      orderHistoryDiv.innerHTML = "<p>No orders yet.</p>";
    } else {
      orderHistory.forEach((order) => {
        const qty = order.quantity || 1;
        const historyItem = document.createElement("div");
        historyItem.className = "history-item";
        historyItem.innerHTML = `
                            <span>${order.product} x${qty} - $${(order.price * qty).toFixed(2)}${order.paymentMethod ? " <small>(" + order.paymentMethod + ")</small>" : ""}</span>
                            <span>${order.date}</span>
                        `;
        orderHistoryDiv.appendChild(historyItem);
      });
    }
  };
  updateOrderHistory();

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Message sent! Thank you for reaching out. (Simulation)");
      contactForm.reset();
    });
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;
      if (email && password) {
        user = { ...user, email, name: email.split("@")[0] };
        localStorage.setItem("user", JSON.stringify(user));
        updateProfile();
        alert("Logged in successfully! (Simulation)");
        bootstrap.Modal.getInstance(
          document.getElementById("authModal"),
        ).hide();
      } else {
        alert("Please fill in all fields.");
      }
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value;
      const email = document.getElementById("regEmail").value;
      const password = document.getElementById("regPassword").value;
      const confirmPassword =
        document.getElementById("regConfirmPassword").value;
      if (name && email && password && confirmPassword) {
        if (password === confirmPassword) {
          user = { name, email, phone: "N/A", address: "N/A" };
          localStorage.setItem("user", JSON.stringify(user));
          updateProfile();
          alert("Registered successfully! (Simulation)");
          bootstrap.Modal.getInstance(
            document.getElementById("authModal"),
          ).hide();
        } else {
          alert("Passwords do not match.");
        }
      } else {
        alert("Please fill in all fields.");
      }
    });
  }

  const profileForm = document.getElementById("profileForm");
  const editProfileBtn = document.getElementById("editProfileBtn");
  const cancelEditBtn = document.getElementById("cancelEditBtn");
  const profileDetails = document.getElementById("profileDetails");
  const profileFormDiv = document.getElementById("profileForm");

  editProfileBtn.addEventListener("click", () => {
    document.getElementById("editName").value = user.name;
    document.getElementById("editEmail").value = user.email;
    document.getElementById("editPhone").value = user.phone;
    document.getElementById("editAddress").value = user.address;
    profileDetails.style.display = "none";
    profileFormDiv.style.display = "block";
  });

  cancelEditBtn.addEventListener("click", () => {
    profileDetails.style.display = "block";
    profileFormDiv.style.display = "none";
  });

  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    user = {
      name: document.getElementById("editName").value,
      email: document.getElementById("editEmail").value,
      phone: document.getElementById("editPhone").value || "N/A",
      address: document.getElementById("editAddress").value || "N/A",
    };
    localStorage.setItem("user", JSON.stringify(user));
    updateProfile();
    profileDetails.style.display = "block";
    profileFormDiv.style.display = "none";
    alert("Profile updated successfully!");
  });

  const authModal = document.getElementById("authModal");
  authModal.addEventListener("show.bs.modal", (event) => {
    const button = event.relatedTarget;
    const formType = button.getAttribute("data-form");
    const modalTitle = authModal.querySelector(".modal-title");
    const loginFormEl = document.getElementById("loginForm");
    const registerFormEl = document.getElementById("registerForm");

    if (formType === "login") {
      modalTitle.textContent = "Login";
      loginFormEl.style.display = "block";
      registerFormEl.style.display = "none";
    } else {
      modalTitle.textContent = "Register";
      loginFormEl.style.display = "none";
      registerFormEl.style.display = "block";
    }
  });

  document.querySelectorAll(".switch-form").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const formType = e.target.getAttribute("data-form");
      const modalTitle = authModal.querySelector(".modal-title");
      const loginFormEl = document.getElementById("loginForm");
      const registerFormEl = document.getElementById("registerForm");

      if (formType === "login") {
        modalTitle.textContent = "Login";
        loginFormEl.style.display = "block";
        registerFormEl.style.display = "none";
      } else {
        modalTitle.textContent = "Register";
        loginFormEl.style.display = "none";
        registerFormEl.style.display = "block";
      }
    });
  });

  const profileModal = document.getElementById("profileModal");
  profileModal.addEventListener("show.bs.modal", () => {
    updateProfile();
    updateOrderHistory();
    profileDetails.style.display = "block";
    profileFormDiv.style.display = "none";
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      if (!this.getAttribute("data-bs-toggle")) {
        e.preventDefault();
        const href = this.getAttribute("href");
        const target = document.querySelector(href);
        if (!target) return;
        const navbarHeight = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--navbar-height",
          ),
        );
        const offsetTop =
          target.getBoundingClientRect().top + window.scrollY - navbarHeight;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });

  var swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: true,
    },
    pagination: {
      el: ".swiper-pagination",
    },
  });

  /* ===================================================
               ============  CART PAGE FUNCTIONALITY  =============
               =================================================== */

  const cartPage = document.getElementById("cartPage");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartTotalAmount = document.getElementById("cartTotalAmount");
  const cartPaymentSection = document.getElementById("cartPaymentSection");
  const cartBadge = document.getElementById("cartBadge");

  const saveOrders = () =>
    localStorage.setItem("orders", JSON.stringify(orders));

  const updateCartBadge = () => {
    const count = orders.reduce((sum, o) => sum + (o.quantity || 1), 0);
    cartBadge.textContent = count;
    cartBadge.style.display = count > 0 ? "inline-block" : "none";
  };

  const showCartPage = () => {
    renderCartPage();
    cartPage.style.display = "block";
    document.body.style.overflow = "hidden";
    cartPage.scrollTop = 0;
  };

  const hideCartPage = () => {
    cartPage.style.display = "none";
    document.body.style.overflow = "";
  };

  function renderCartPage() {
    cartItemsContainer.innerHTML = "";

    if (orders.length === 0) {
      cartItemsContainer.innerHTML =
        '<p class="cart-empty-msg">Your cart is empty. Add some delicious items from our Shop!</p>';
      cartPaymentSection.style.display = "none";
      cartTotalAmount.textContent = "$0.00";
      return;
    }

    orders.forEach((order, index) => {
      const qty = order.quantity || 1;
      const img = order.image || "image/s1.jpeg";
      const row = document.createElement("div");
      row.className = "cart-row";
      row.innerHTML = `
                        <img src="${img}" alt="${order.product}" class="cart-item-img">
                        <div class="cart-item-info">
                            <h6>${order.product}</h6>
                            <p>$${order.price.toFixed(2)} each</p>
                        </div>
                        <div class="cart-qty-controls">
                            <button type="button" class="btn btn-sm btn-outline-light qty-btn" data-action="decrease" data-index="${index}">-</button>
                            <span class="qty-value">${qty}</span>
                            <button type="button" class="btn btn-sm btn-outline-light qty-btn" data-action="increase" data-index="${index}">+</button>
                        </div>
                        <div class="cart-item-total">$${(order.price * qty).toFixed(2)}</div>
                        <button type="button" class="btn btn-sm btn-danger remove-cart-item" data-index="${index}"><i class="fas fa-trash"></i></button>
                    `;
      cartItemsContainer.appendChild(row);
    });

    cartItemsContainer.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const index = parseInt(e.currentTarget.getAttribute("data-index"), 10);
        const action = e.currentTarget.getAttribute("data-action");
        if (action === "increase") {
          orders[index].quantity = (orders[index].quantity || 1) + 1;
        } else {
          orders[index].quantity = (orders[index].quantity || 1) - 1;
          if (orders[index].quantity < 1) {
            orders.splice(index, 1);
          }
        }
        saveOrders();
        updateCartBadge();
        renderCartPage();
      });
    });

    cartItemsContainer.querySelectorAll(".remove-cart-item").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const index = parseInt(e.currentTarget.getAttribute("data-index"), 10);
        orders.splice(index, 1);
        saveOrders();
        updateCartBadge();
        renderCartPage();
      });
    });

    const total = orders.reduce(
      (sum, o) => sum + o.price * (o.quantity || 1),
      0,
    );
    cartTotalAmount.textContent = `$${total.toFixed(2)}`;
    cartPaymentSection.style.display = "block";
  }

  // Add to Cart buttons -> add item (with quantity) and open the cart page
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const product = btn.getAttribute("data-product");
      const price = parseFloat(btn.getAttribute("data-price"));
      const image = btn.getAttribute("data-image");

      const existing = orders.find((o) => o.product === product);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      } else {
        orders.push({ product, price, quantity: 1, image });
      }
      saveOrders();
      updateCartBadge();
      showCartPage();
    });
  });

  // Cart icon in navbar -> open cart page
  document.getElementById("cartNavLink").addEventListener("click", (e) => {
    e.preventDefault();
    showCartPage();
  });

  // Close / Continue shopping buttons
  document
    .getElementById("closeCartBtn")
    .addEventListener("click", hideCartPage);
  document
    .getElementById("continueShoppingBtn")
    .addEventListener("click", hideCartPage);

  // Payment method tab switching
  const paymentTabs = {
    bkash: document.getElementById("bkashTab"),
    nagad: document.getElementById("nagadTab"),
    bank: document.getElementById("bankTab"),
  };
  const paymentFields = {
    bkash: document.getElementById("bkashFields"),
    nagad: document.getElementById("nagadFields"),
    bank: document.getElementById("bankFields"),
  };

  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      const method = e.target.value;
      Object.keys(paymentFields).forEach((key) => {
        paymentFields[key].style.display = key === method ? "block" : "none";
        paymentTabs[key].classList.toggle("active-tab", key === method);
      });
    });
  });

  // Pay Now — process payment for all items currently in the cart
  const cartPaymentForm = document.getElementById("cartPaymentForm");
  cartPaymentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (orders.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const method = document.querySelector(
      'input[name="paymentMethod"]:checked',
    ).value;
    let valid = false;
    let methodLabel = "";

    if (method === "bkash") {
      valid = !!document.getElementById("cartBkashNumber").value.trim();
      methodLabel = "bKash";
    } else if (method === "nagad") {
      valid = !!document.getElementById("cartNagadNumber").value.trim();
      methodLabel = "Nagad";
    } else if (method === "bank") {
      const accName = document.getElementById("bankAccountName").value.trim();
      const accNumber = document
        .getElementById("bankAccountNumber")
        .value.trim();
      const bankName = document.getElementById("bankNameInput").value.trim();
      valid = !!(accName && accNumber && bankName);
      methodLabel = "Bank Transfer";
    }

    if (!valid) {
      alert("Please fill in the required payment details.");
      return;
    }

    const currentDate = new Date().toLocaleDateString();
    const total = cartTotalAmount.textContent;

    orders.forEach((order) => {
      orderHistory.push({
        ...order,
        date: currentDate,
        paymentMethod: methodLabel,
      });
    });
    localStorage.setItem("orderHistory", JSON.stringify(orderHistory));

    alert(
      `Payment of ${total} processed successfully via ${methodLabel}! (Simulation)`,
    );

    orders = [];
    saveOrders();
    updateCartBadge();
    updateOrderHistory();
    cartPaymentForm.reset();
    renderCartPage();
    hideCartPage();
  });

  /* ===================================================
               ==========  PRODUCT DETAILS PAGE  ==================
               =================================================== */

  const productsData = {
    Espresso: {
      price: 3.0,
      image: "image/Espresso.jpeg",
      category: "Menu",
      description:
        "A bold, concentrated shot of pure coffee pulled from freshly roasted, single-origin beans. Rich crema on top, intense flavor underneath — the purest way to taste great coffee.",
    },
    Latte: {
      price: 4.5,
      image: "image/Latte coffe cup.jpeg",
      category: "Menu",
      description:
        "Smooth espresso layered with velvety steamed milk and a light layer of foam. Mild, creamy, and endlessly customizable with your favorite syrup.",
    },
    Cappuccino: {
      price: 4.0,
      image: "image/Cappuccino.jpeg",
      category: "Menu",
      description:
        "Equal parts espresso, steamed milk, and airy foam, finished with a dusting of cocoa. A classic Italian favorite with bold flavor and a light, frothy top.",
    },
    Croissant: {
      price: 2.5,
      image: "image/Croissant.jpeg",
      category: "Menu",
      description:
        "Buttery, flaky, and baked fresh every morning in-house. The perfect light and crisp companion to any of our coffee drinks.",
    },
    "House Blend Beans": {
      price: 12.0,
      image: "image/s1.jpeg",
      category: "Shop",
      description:
        "A 1lb bag of our signature house blend, roasted in small batches for a balanced, full-bodied flavor with notes of chocolate and caramel. Take the Caféluxe experience home.",
    },
    "Caféluxe Mug": {
      price: 8.0,
      image: "image/s2.jpeg",
      category: "Shop",
      description:
        "A sturdy ceramic mug featuring the Caféluxe logo. Dishwasher and microwave safe — the perfect way to enjoy your morning brew or take a piece of Caféluxe home.",
    },
    "Gift Card": {
      price: 25.0,
      image: "image/s3.jpeg",
      category: "Shop",
      description:
        "Give the gift of great coffee. Redeemable on any drink, pastry, or shop item at Caféluxe. Delivered instantly and never expires.",
    },
  };

  const productDetailsPage = document.getElementById("productDetailsPage");
  const detailsImage = document.getElementById("detailsImage");
  const detailsCategory = document.getElementById("detailsCategory");
  const detailsTitle = document.getElementById("detailsTitle");
  const detailsPrice = document.getElementById("detailsPrice");
  const detailsDescription = document.getElementById("detailsDescription");
  const detailsQtyValue = document.getElementById("detailsQtyValue");

  let detailsQty = 1;
  let currentDetailsProduct = null;

  const openProductDetails = (name) => {
    const p = productsData[name];
    if (!p) return;
    currentDetailsProduct = name;
    detailsQty = 1;
    detailsImage.src = p.image;
    detailsImage.alt = name;
    detailsCategory.textContent = p.category;
    detailsTitle.textContent = name;
    detailsPrice.textContent = `$${p.price.toFixed(2)}`;
    detailsDescription.textContent = p.description;
    detailsQtyValue.textContent = detailsQty;
    productDetailsPage.style.display = "block";
    document.body.style.overflow = "hidden";
    productDetailsPage.scrollTop = 0;
  };

  const hideProductDetails = () => {
    productDetailsPage.style.display = "none";
    document.body.style.overflow = "";
  };

  document
    .querySelectorAll(".view-details, .clickable-product-img")
    .forEach((el) => {
      el.addEventListener("click", (e) => {
        openProductDetails(e.currentTarget.getAttribute("data-product"));
      });
    });

  document
    .getElementById("closeDetailsBtn")
    .addEventListener("click", hideProductDetails);
  document
    .getElementById("backToShopBtn")
    .addEventListener("click", hideProductDetails);

  document.getElementById("detailsQtyMinus").addEventListener("click", () => {
    if (detailsQty > 1) detailsQty--;
    detailsQtyValue.textContent = detailsQty;
  });
  document.getElementById("detailsQtyPlus").addEventListener("click", () => {
    detailsQty++;
    detailsQtyValue.textContent = detailsQty;
  });

  document
    .getElementById("detailsAddToCartBtn")
    .addEventListener("click", () => {
      if (!currentDetailsProduct) return;
      const p = productsData[currentDetailsProduct];
      const existing = orders.find((o) => o.product === currentDetailsProduct);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + detailsQty;
      } else {
        orders.push({
          product: currentDetailsProduct,
          price: p.price,
          quantity: detailsQty,
          image: p.image,
        });
      }
      saveOrders();
      updateCartBadge();
      hideProductDetails();
      showCartPage();
    });

  // Initialize badge on page load
  updateCartBadge();
});
