let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  const item = cart.find(i => i.name === name);
  if(item) item.qty++;
  else cart.push({name, price, qty: 1});
  
  saveCart();
  updateCartCount();
  showNotification(`${name} added to cart!`);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartCountEl = document.getElementById("cartCount");
  if(cartCountEl) {
    cartCountEl.innerText = count;
  }
}

function showNotification(message) {

  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: #4b2e2e;
    color: white;
    padding: 15px 25px;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    z-index: 9999;
    animation: slideIn 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}


const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', function() {
  const cartBtn = document.getElementById("cartBtn");
  if(cartBtn) {
    cartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      updateCartModal();
      const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
      cartModal.show();
    });
  }
  
  updateCartCount();
});

function updateCartModal() {
  const list = document.getElementById("cartItems");
  if(!list) return;
  
  list.innerHTML = "";
  let total = 0;
  
  if(cart.length === 0) {
    list.innerHTML = '<li class="list-group-item text-center">Your cart is empty</li>';
    document.getElementById("total").innerText = "0.00";
    return;
  }
  
  cart.forEach((item, index) => {
    total += item.price * item.qty;
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <div>
        <strong>${item.name}</strong><br>
        <small>$${item.price.toFixed(2)} x ${item.qty}</small>
      </div>
      <div>
        <button class="btn btn-sm btn-outline-success me-1" onclick="changeQty(${index},1)">+</button>
        <span class="mx-2">${item.qty}</span>
        <button class="btn btn-sm btn-outline-danger" onclick="changeQty(${index},-1)">-</button>
      </div>
    `;
    list.appendChild(li);
  });
  
  document.getElementById("total").innerText = total.toFixed(2);
}

function changeQty(index, change) {
  cart[index].qty += change;
  if(cart[index].qty <= 0) cart.splice(index, 1);
  saveCart();
  updateCartModal();
}

function checkout() {
  if(cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  alert("✅ Order placed successfully!");
  cart = [];
  saveCart();
  updateCartModal();
  const cartModal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
  if(cartModal) cartModal.hide();
}

function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if(element) {
    element.scrollIntoView({behavior: "smooth", block: "start"});
  }
}

function changeFeatured(imgSrc) {
  const featuredImg = document.getElementById("featuredImg");
  if(featuredImg) {
    featuredImg.src = imgSrc;
  }
}


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if(href !== '#' && href !== '#cartBtn') {
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});


document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById("contactForm");
  if(contactForm) {
    contactForm.addEventListener("submit", function(e) {
      e.preventDefault();
      alert("Thank you for contacting us! We'll get back to you soon.");
      contactForm.reset();
    });
  }
});


updateCartCount();


function loadProducts() {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const container = document.getElementById("productsContainer");
  
  if (!container) return;
  
  
  const visibleProducts = products.filter(p => p.visible !== false);
  
  if (visibleProducts.length === 0) {
    container.innerHTML = '<div class="col-12 text-center"><p>No products available at the moment.</p></div>';
    return;
  }
  
  container.innerHTML = visibleProducts.map((product, index) => `
    <div class="col-md-4">
      <div class="product-card">
        <div class="product-image-wrapper">
          <img src="${product.image}" 
               class="product-img" 
               alt="${product.name}"
               onerror="this.src='https://images.unsplash.com/photo-1509042239860-f550ce710b93'">
          <div class="product-logo">AU BON CAFÉ</div>
        </div>
        <div class="product-label">${product.name.toUpperCase()}</div>
        <p class="product-price">$${product.price.toFixed(2)}</p>
        <button class="btn btn-brown btn-sm rounded-pill" onclick="addToCart('${product.name.replace(/'/g, "\\'")}', ${product.price})">Add to Cart</button>
      </div>
    </div>
  `).join('');
  
  
  updateFeaturedProduct(visibleProducts[0]);
  
  
  updateThumbnails(visibleProducts.slice(0, 3));
}

function updateFeaturedProduct(product) {
  if (!product) return;
  
  const featuredImg = document.getElementById("featuredImg");
  const featuredLabel = document.getElementById("featuredLabel");
  const featuredPrice = document.getElementById("featuredPrice");
  const featuredAddToCart = document.getElementById("featuredAddToCart");
  
  if (featuredImg) featuredImg.src = product.image;
  if (featuredLabel) featuredLabel.textContent = product.name;
  if (featuredPrice) featuredPrice.textContent = `$${product.price.toFixed(2)}`;
  if (featuredAddToCart) {
    featuredAddToCart.setAttribute('onclick', `addToCart('${product.name.replace(/'/g, "\\'")}', ${product.price})`);
  }
}

function updateThumbnails(products) {
  const container = document.getElementById("thumbnailsContainer");
  if (!container) return;
  
  if (products.length === 0) {
    container.innerHTML = '';
    return;
  }
  
  container.innerHTML = products.map(product => `
    <img src="${product.image}" 
         class="thumb-img" 
         onclick="changeFeatured('${product.image}')"
         onerror="this.src='https://images.unsplash.com/photo-1509042239860-f550ce710b93'">
  `).join('');
}


window.addEventListener('storage', function(e) {
  if (e.key === 'products') {
    loadProducts();
  }
});


window.addEventListener('productUpdated', function() {
  loadProducts();
});


document.addEventListener('DOMContentLoaded', function() {
  loadProducts();
  
  setInterval(loadProducts, 2000);
});