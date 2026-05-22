let cart = JSON.parse(localStorage.getItem("urbanCart")) || [];

const selectors = {
    cartCount: document.querySelector(".cart-count"),
    thumbnails: document.querySelectorAll(".thumbnail"),
    mainImage: document.getElementById("mainProductImage"),
    productTitle: document.querySelector(".product-details h1"),
    productDescription: document.querySelector(".product-description"),
    productPrice: document.querySelector(".price-section h2"),
    plusBtn: document.getElementById("plusBtn"),
    minusBtn: document.getElementById("minusBtn"),
    quantityValue: document.getElementById("quantityValue"),
    addCartBtn: document.querySelector(".add-cart-btn"),
    sizeButtons: document.querySelectorAll(".size-buttons button"),
    wishlistBtn: document.querySelector(".wishlist-btn"),
    cartItemsContainer: document.getElementById("cartItems"),
    subtotalElement: document.getElementById("subtotal"),
    totalElement: document.getElementById("total"),
    checkoutItems: document.getElementById("checkoutItems"),
    checkoutTotal: document.getElementById("checkoutTotal"),
    paymentCards: document.querySelectorAll(".payment-card"),
    placeOrderBtn: document.getElementById("placeOrderBtn"),
    orderPopup: document.getElementById("orderPopup"),
    checkoutBtn: document.querySelector(".checkout-btn"),
    checkoutForm: document.getElementById("checkoutForm"),
    searchInput: document.getElementById("searchInput"),
    searchResults: document.getElementById("searchResults"),
    productsGrid: document.querySelector(".products-grid"),
    sortSelect: document.querySelector(".filter-right select"),
    filterButtons: document.querySelectorAll(".filter-left button")
};

let basePrice = 7999;
let quantity = 1;
let selectedSize = "9";
let selectedPayment = "";

let allProducts = [];

if(selectors.productsGrid){
    allProducts = Array.from(
        selectors.productsGrid.querySelectorAll(".product-card")
    );
}

const websiteProducts = [

    {
        name: "Nike Air Max",
        description: "Lightweight running sneaker built for everyday comfort and premium streetwear styling.",
        price: "₹7,999",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop"
    },

    {
        name: "Puma Retro",
        description: "Retro-inspired sneaker featuring bold urban aesthetics and all-day cushioning comfort.",
        price: "₹6,499",
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop"
    },

    {
        name: "Adidas Street",
        description: "Modern streetwear sneaker designed with sporty performance and stylish daily wear appeal.",
        price: "₹8,299",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop"
    },

    {
        name: "Nike Highs",
        description: "High-top performance sneaker crafted for sports activities and modern sneaker culture.",
        price: "₹9,199",
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1200&auto=format&fit=crop"
    },

    {
        name: "Azure Blossom Heels",
        description: "Elegant floral high heels crafted for luxury fashion, party wear, and premium modern styling.",
        price: "₹7,299",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop"
    },

    {
        name: "Adidas Pink Motion",
        description: "Trendy women sneaker crafted for modern fashion and daily streetwear styling.",
        price: "₹6,899",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
    },

    {
        name: "Puma Flex Street",
        description: "Stylish sneaker combining sporty performance with premium urban fashion vibes.",
        price: "₹8,199",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop"
    },

    {
        name: "Nike Rose Max",
        description: "Premium women sneaker made for fashion-forward streetwear and all-day comfort.",
        price: "₹9,499",
        image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1200&auto=format&fit=crop"
    },

    {
        name: "New Drop White Sneakers",
        description: "Premium white sneakers featuring futuristic design and all-day comfort.",
        price: "₹8,899",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
    },

];

function saveCart() {
    localStorage.setItem("urbanCart", JSON.stringify(cart));
}

function updateCartCount() {

    if (selectors.cartCount) {
        selectors.cartCount.innerText = cart.length;
    }

}

function showMessage(message) {
    alert(message);
}

function updatePrice() {

    if (selectors.productPrice) {

        selectors.productPrice.innerText =
            `₹${(basePrice * quantity).toLocaleString()}`;

    }

}

function updateQuantityText() {

    if (selectors.quantityValue) {
        selectors.quantityValue.innerText = quantity;
    }  
}

function buttonSuccess(button, successText, defaultText) {

    button.innerText = successText;

    setTimeout(() => {
        button.innerText = defaultText;
    }, 1500);
}

function addToCart(product) {

    cart.push(product);
    saveCart();
    updateCartCount();
}

updateCartCount();

if (selectors.thumbnails.length > 0) {

    selectors.thumbnails.forEach((thumbnail) => {

        thumbnail.addEventListener("click", () => {

            if (selectors.mainImage) {
                selectors.mainImage.src = thumbnail.src;
            }

            selectors.thumbnails.forEach((thumb) => {
                thumb.classList.remove("active-thumb");
            });

            thumbnail.classList.add("active-thumb");

            const { name, price, description } = thumbnail.dataset;

            if (selectors.productTitle) {
                selectors.productTitle.innerText = name;
            }

            if (selectors.productDescription) {
                selectors.productDescription.innerText = description;
            }

            basePrice = Number(price);

            updatePrice();
        });
    });
}

if (selectors.sizeButtons.length > 0) {
    
    selectors.sizeButtons.forEach((button) => {
        
        button.addEventListener("click", () => {
            
            selectors.sizeButtons.forEach((btn) => {
                btn.classList.remove("active-size");
            });
            button.classList.add("active-size");

            selectedSize = button.innerText;

        });
    });
}

if (selectors.plusBtn) {
    selectors.plusBtn.addEventListener("click", () => {

        quantity++;
        updateQuantityText();
        updatePrice();
    });
}

if (selectors.minusBtn) {

    selectors.minusBtn.addEventListener("click", () => {

        if (quantity > 1) {

            quantity--;

            updateQuantityText();

            updatePrice();

        }
    });
}

if (selectors.addCartBtn) {

    selectors.addCartBtn.addEventListener("click", () => {

        const product = {
            name: selectors.productTitle
                ? selectors.productTitle.innerText
                : "Sneaker",

            price: basePrice * quantity,

            unitPrice: basePrice,

            size: selectedSize,

            quantity: quantity,

            image: selectors.mainImage
                ? selectors.mainImage.src
                : ""
        };

        addToCart(product);
        buttonSuccess(
            selectors.addCartBtn,
            "Added Successfully",
            "Add To Cart"
        );
    });
}

if (selectors.wishlistBtn) {

    selectors.wishlistBtn.addEventListener("click", () => {

        selectors.wishlistBtn.classList.toggle("active-wishlist");

    });
}

function displayCart() {

    if (!selectors.cartItemsContainer) return;
    if (cart.length === 0) {
        selectors.cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart Is Empty</h2>
            </div>
        `;

        if (selectors.subtotalElement) {
            selectors.subtotalElement.innerText = "₹0";
        }

        if (selectors.totalElement) {
            selectors.totalElement.innerText = "₹0";
        }

        return;

    }

    selectors.cartItemsContainer.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item, index) => {

        subtotal += item.price;

        selectors.cartItemsContainer.innerHTML += `

            <div class="cart-item">
                <img src="${item.image}" alt="shoe">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>Size: ${item.size}</p>
                    <div class="cart-quantity">
                        <button onclick="decreaseQuantity(${index})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="increaseQuantity(${index})">+</button>
                    </div>
                    <div class="cart-price">
                        ₹${item.price.toLocaleString()}
                    </div>
                    <button
                        class="remove-btn"
                        onclick="removeItem(${index})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    });

    if (selectors.subtotalElement) {

        selectors.subtotalElement.innerText =
            `₹${subtotal.toLocaleString()}`;

    }

    if (selectors.totalElement) {

        selectors.totalElement.innerText =
            `₹${subtotal.toLocaleString()}`;

    }

}

function removeItem(index) {

    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    displayCart();
}

function increaseQuantity(index) {

    cart[index].quantity++;

    cart[index].price =
        cart[index].unitPrice *
        cart[index].quantity;

    saveCart();
    displayCart();
}

function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
        cart[index].price =
            cart[index].unitPrice *
            cart[index].quantity;

        saveCart();

        displayCart();
    }
}


const placeOrderBtn = document.getElementById("placeOrderBtn");

if(placeOrderBtn){

    placeOrderBtn.addEventListener("click", () => {

        const firstName = document.querySelector('input[placeholder="First Name"]').value.trim();
        const lastName = document.querySelector('input[placeholder="Last Name"]').value.trim();
        const email = document.querySelector('input[placeholder="example@gmail.com"]').value.trim();
        const phone = document.querySelector('input[placeholder="+91 9876543210"]').value.trim();
        const address = document.querySelector('input[placeholder="Street address"]').value.trim();
        const city = document.querySelector('input[placeholder="City"]').value.trim();
        const pincode = document.querySelector('input[placeholder="Pincode"]').value.trim();

        if(
            firstName === "" ||
            lastName === "" ||
            email === "" ||
            phone === "" ||
            address === "" ||
            city === "" ||
            pincode === ""
        ){
            alert("Please fill all the details completely.");
            return;
        }

        const confirmOrder = confirm("Are you sure you want to place the order?");

        if(confirmOrder){

            const popup = document.getElementById("orderPopup");
            popup.classList.add("show-popup");
            localStorage.removeItem("urbanCart");
            const cartCount = document.querySelector(".cart-count");
            if(cartCount){
                cartCount.innerText = 0;
            }
        }
        else{

            window.location.href = "checkout.html";
        }

    });
}

window.removeItem = removeItem;
window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;

displayCart();

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("home-add-cart")) {
        e.preventDefault();
        const button = e.target;
        const product = {

            name: button.dataset.name || "",
            description: button.dataset.description || "",
            price: Number(button.dataset.price) || 0,
            unitPrice: Number(button.dataset.price) || 0,
            size: "9",
            quantity: 1,
            image: button.dataset.image || ""

        };

        addToCart(product);

        buttonSuccess(
            button,
            "Added Successfully",
            "Add To Cart"
        );

    }

});

if (selectors.checkoutBtn) {

    selectors.checkoutBtn.addEventListener("click", (e) => {

        const total =
            cart.reduce((sum, item) =>
                sum + item.price, 0);
        if (total <= 0 || cart.length === 0) {
            e.preventDefault();
            showMessage(
                "Your cart is empty. Add products before checkout."
            );

        }
    });
}

function displayCheckout() {
    if (!selectors.checkoutItems) return;
    let total = 0;
    selectors.checkoutItems.innerHTML = "";
    cart.forEach((item) => {

        total += item.price;

        selectors.checkoutItems.innerHTML += `
            <div class="checkout-product">
                <img src="${item.image}" alt="shoe">
                <div>
                    <h3>${item.name}</h3>
                    <p>Size: ${item.size}</p>
                    <p>Qty: ${item.quantity}</p>
                </div>
            </div>
        `;

    });

    if (selectors.checkoutTotal) {

        selectors.checkoutTotal.innerText =
            `₹${total.toLocaleString()}`;

    }
}

displayCheckout();

if (selectors.paymentCards.length > 0) {

    selectors.paymentCards.forEach((card) => {
        card.addEventListener("click", () => {
            selectors.paymentCards.forEach((c) => {
                c.classList.remove("active-payment");
            });
            card.classList.add("active-payment");
            selectedPayment =
                card.dataset.payment || "selected";
        });
    });
}

function validateCheckoutForm() {

    if (!selectors.checkoutForm) return false;

    const inputs =
        selectors.checkoutForm.querySelectorAll(
            "input[required], textarea[required]"
        );

    for (let input of inputs) {
        if (input.value.trim() === "") {
            showMessage(
                `Please fill ${input.placeholder || input.name}`
            );
            input.focus();
            return false;
        }
    }

    if (selectedPayment === "") {

        showMessage(
            "Please select a payment method."
        );
        return false;
    }
    return true;
}

if (selectors.placeOrderBtn) {

    selectors.placeOrderBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            showMessage("Your cart is empty.");
            return;
        }

        const valid = validateCheckoutForm();
        if (!valid) return;
        if (selectors.orderPopup) {
            selectors.orderPopup.classList.add("show-popup");
        }

        localStorage.removeItem("urbanCart");
        cart = [];
        updateCartCount();
    });
}

function openProductPage(product) {

    localStorage.setItem(
        "selectedProduct",
        JSON.stringify(product)
    );

    window.location.href = "product.html";
}

allProducts.forEach((card) => {

    const image = card.querySelector("img");
    const title = card.querySelector("h3");

    if (image) {
        image.style.cursor = "pointer";
        image.addEventListener("click", () => {
            const product = {
                name : card.querySelector("h3") ?.innerText || "",
                description : card.querySelector("p")?.innerText || "",
                price: card.querySelector(".product-bottom span")?.innerText || "",
                image:card.querySelector("img")?.src || ""
            };
            openProductPage(product);
        });
    }

    if (title) {
        title.style.cursor = "pointer";
        title.addEventListener("click", () => {

            const product = {
                name: card.querySelector("h3")?.innerText || "",
                description: card.querySelector("p")?.innerText || "",
                price: card.querySelector(".product-bottom span")?.innerText || "",
                image: card.querySelector("img") ?.src || ""
            };

            openProductPage(product);
        });
    }
});

function performSearch() {

    if (!selectors.searchInput || !selectors.searchResults) return;

    const value = selectors.searchInput.value.trim().toLowerCase();
    selectors.searchResults.innerHTML = "";

    if (value === "") {
        selectors.searchResults.style.display = "none";
        return;
    }

    const allSiteProducts = [...websiteProducts];

    document.querySelectorAll(".product-card").forEach((card) => {

        const product = {

            name: card.querySelector("h3")?.innerText || "",
            description: card.querySelector("p")?.innerText || "",
            price: card.querySelector(".product-bottom span")?.i5nnerText || "",
            image: card.querySelector("img")?.src || ""
        };

        allSiteProducts.push(product);

    });

    const uniqueProducts = allSiteProducts.filter((product, index, self) => {

        return index === self.findIndex((p) =>
            p.name === product.name
        );

    });

    const filteredProducts =
        uniqueProducts.filter((product) => {

            return (
                product.name
                .toLowerCase()
                .includes(value)
                ||
                product.description
                .toLowerCase()
                .includes(value)
            );

        });

    if (filteredProducts.length === 0) {

        selectors.searchResults.innerHTML = `
            <div class="search-item">
                No Product Found
            </div>
        `;

        selectors.searchResults.style.display = "block";

        return;
    }

    filteredProducts.forEach((product) => {

        const resultItem =
            document.createElement("div");

        resultItem.classList.add("search-item");

        resultItem.innerHTML = `
            <img src="${product.image}"class="search-image">
            <div class="search-info">
                <h4>${product.name}</h4>
                <p>${product.price}</p>
            </div>
        `;
        resultItem.addEventListener("click", () => {
            openProductPage(product);
        });

        selectors.searchResults.appendChild(resultItem);
    });

    selectors.searchResults.style.display = "block";
}

if (selectors.searchInput) {
    selectors.searchInput.addEventListener(
        "keyup",
        performSearch
    );
}

document.addEventListener("click", (e) => {

    if (!e.target.closest(".search-box")) {
        if (selectors.searchResults) {

            selectors.searchResults.style.display =
                "none";

        }
    }
});

function getPrice(card) {

    const priceText =
        card.querySelector(".product-bottom span")
        ?.innerText || "0";

    return Number(
        priceText.replace(/[^0-9]/g, "")
    );
}

function renderProducts(products) {

    if (!selectors.productsGrid) return;
    selectors.productsGrid.innerHTML = "";

    products.forEach((product) => {
        selectors.productsGrid.appendChild(product);
    });

}

if (selectors.sortSelect) {

    selectors.sortSelect.addEventListener("change", () => {
        let sortedProducts = [...allProducts];
        if (
            selectors.sortSelect.value ===
            "Price Low to High"
        ) {
            sortedProducts.sort((a, b) => {
                return getPrice(a) - getPrice(b);

            });
        }

        else if (
            selectors.sortSelect.value ===
            "Price High to Low"
        ) {
            sortedProducts.sort((a, b) => {
                return getPrice(b) - getPrice(a);
            });
        }

        else if (
            selectors.sortSelect.value ===
            "Newest"
        ) {

            sortedProducts.reverse();

        }
        renderProducts(sortedProducts);

    });

}

if (selectors.filterButtons.length > 0) {

    selectors.filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            selectors.filterButtons.forEach((btn) => {
                btn.classList.remove("active-filter");

            });

            button.classList.add("active-filter");

            const category =
                button.innerText.toLowerCase();

            if (
                category === "all" ||
                category === "latest"
            ) {

                renderProducts(allProducts);

                return;

            }

            const filteredProducts =
                allProducts.filter((card) => {

                    const name =
                        card.querySelector("h3")
                        ?.innerText
                        .toLowerCase() || "";

                    const description =
                        card.querySelector("p")
                        ?.innerText
                        .toLowerCase() || "";

                    return (
                        name.includes(category) ||
                        description.includes(category)
                    );

                });

            renderProducts(filteredProducts);

        });

    });

}

const selectedProduct =
    JSON.parse(
        localStorage.getItem("selectedProduct")
    );

if (
    selectedProduct &&
    selectors.productTitle &&
    selectors.productDescription &&
    selectors.productPrice &&
    selectors.mainImage
) {

    selectors.productTitle.innerText =
        selectedProduct.name;

    selectors.productDescription.innerText =
        selectedProduct.description;

    selectors.productPrice.innerText =
        selectedProduct.price;

    selectors.mainImage.src =
        selectedProduct.image;

    basePrice = Number(
        selectedProduct.price.replace(/[^0-9]/g, "")
    );

    updatePrice();

}

const signupForm =
document.getElementById("signupForm");

if(signupForm){

    signupForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const name = document.getElementById("signupName").value;
        const email = document.getElementById("signupEmail").value;
        const password = document.getElementById("signupPassword").value;

        const user = {
            name,
            email,
            password
        };

        localStorage.setItem(
            "urbanUser",
            JSON.stringify(user)
        );

        alert("Account Created Successfully");

        window.location.href =
        "login.html";

    });

}

const loginForm =
document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit", (e) => {

        e.preventDefault();
        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;
        const savedUser =JSON.parse(localStorage.getItem("urbanUser"));

        if(
            savedUser &&
            email === savedUser.email &&
            password === savedUser.password
        ){
            localStorage.setItem(
                "isLoggedIn",
                "true"
            );
            alert("Login Successful");
            window.location.href =
            "index.html";
        }

        else{
            alert("Invalid Email or Password");
        }
    });

}

const buyNowBtn = document.querySelector(".buy-now-btn");

if (buyNowBtn) {
    buyNowBtn.addEventListener("click", () => {
        const product = {

            name: selectors.productTitle? selectors.productTitle.innerText : "Sneaker",

            price: basePrice * quantity,
            unitPrice: basePrice,
            size: selectedSize,
            quantity: quantity,
            image: selectors.mainImage ? selectors.mainImage.src : ""

        };

        cart = [product];
        saveCart();
        updateCartCount();
        window.location.href = "checkout.html";
    });

}