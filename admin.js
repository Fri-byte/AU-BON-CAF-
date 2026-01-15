const ADMIN_USER = "admin";
const ADMIN_PASS = "1234";

let products = JSON.parse(localStorage.getItem("products")) || [];


if (products.length === 0) {
  products = [
    {
      name: "Caramel Swirl",
      price: 5.2,
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
      visible: true
    },
    {
      name: "Mocha Bliss",
      price: 5.5,
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
      visible: true
    },
    {
      name: "Vanilla Frost",
      price: 4.9,
      image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
      visible: true
    }
  ];
  save();
}

function login() {
  const u = document.getElementById("user").value;
  const p = document.getElementById("pass").value;

  if (u === ADMIN_USER && p === ADMIN_PASS) {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("panel").style.display = "block";
    render();
  } else {
    alert("Wrong login");
  }
}

function logout() {
  document.getElementById("loginBox").style.display = "block";
  document.getElementById("panel").style.display = "none";
  document.getElementById("user").value = "";
  document.getElementById("pass").value = "";
}

function addProduct() {
  const name = document.getElementById("pname").value;
  const price = parseFloat(document.getElementById("pprice").value);
  const image = document.getElementById("pimg").value;

  if (!name || !price || !image) {
    alert("Please fill in all fields");
    return;
  }

  products.push({
    name: name,
    price: price,
    image: image,
    visible: true
  });

  save();
  render();
  
  // Clear form
  document.getElementById("pname").value = "";
  document.getElementById("pprice").value = "";
  document.getElementById("pimg").value = "";
  
  alert("Product added successfully!");
}

function toggle(i) {
  products[i].visible = !products[i].visible;
  save();
  render();
}

function deleteProduct(i) {
  if (confirm("Are you sure you want to delete this product?")) {
    products.splice(i, 1);
    save();
    render();
  }
}

function render() {
  const productList = document.getElementById("productList");
  if (!productList) return;
  
  productList.innerHTML = "";
  products.forEach((p, i) => {
    const li = document.createElement("li");
    li.className = "list-group-item product-list-item";
    li.innerHTML = `
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <strong>${p.name}</strong> - $${p.price.toFixed(2)}<br>
          <small class="text-muted">${p.image.substring(0, 50)}...</small>
        </div>
        <div>
          <button class="btn btn-sm ${p.visible ? "btn-danger" : "btn-success"} me-2"
            onclick="toggle(${i})">
            ${p.visible ? "Hide" : "Show"}
          </button>
          <button class="btn btn-sm btn-danger" onclick="deleteProduct(${i})">
            Delete
          </button>
        </div>
      </div>
    `;
    productList.appendChild(li);
  });
}

function save() {
  localStorage.setItem("products", JSON.stringify(products));
  // Trigger storage event for live updates (works across tabs)
  window.dispatchEvent(new Event('storage'));
  // Trigger custom event for same-tab updates
  window.dispatchEvent(new CustomEvent('productUpdated'));
}

// Auto-render on page load if logged in
if (document.getElementById("panel").style.display === "block") {
  render();
}

