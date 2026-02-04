document.addEventListener("DOMContentLoaded", () => {
    const uploadForm = document.getElementById("product-upload-form");
    const productCards = document.getElementById("product-cards");
    const token = localStorage.getItem("adminToken");

    if (!token) {
        window.location.href = "./login.html";
        return;
    }

    // Fetch and display products
    // Fetch and display products
    const loadProducts = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/products", {
                headers: { "Authorization": `Bearer ${token}` }
            });
            const data = await res.json();
            const products = data.products || [];

            productCards.innerHTML = "";
            if (products.length === 0) {
                productCards.innerHTML = `<p class="text-white text-center">No products available.</p>`;
                return;
            }

            products.forEach(product => {
                const images = [product.image_url, product.side_view, product.back_view].filter(Boolean);
                const imgFallback = "https://via.placeholder.com/300x300?text=No+Image";

                const card = document.createElement("div");
                card.className = "col-12 col-sm-6 col-lg-4 mb-4";

                card.innerHTML = `
        <div class="card border-0 shadow-lg h-100 product-card overflow-hidden rounded-4">
          
          <!-- 🔹 Carousel Container -->
          <div class="carousel-wrapper position-relative rounded-4 overflow-hidden">

            <!-- Mini Carousel -->
            <div id="carousel-${product.id}" 
                class="carousel slide" 
                data-bs-ride="carousel" 
                data-bs-interval="2500" 
                data-bs-pause="hover">

              <!-- Indicators -->
              <div class="carousel-indicators">
                ${images.map((_, i) => `
                  <button type="button" data-bs-target="#carousel-${product.id}" data-bs-slide-to="${i}"
                    ${i === 0 ? 'class="active" aria-current="true"' : ""} aria-label="Slide ${i + 1}"></button>
                `).join("")}
              </div>

              <!-- Carousel Images -->
              <div class="carousel-inner rounded-4" style="height: 260px;">
                ${images.length
                        ? images.map((img, i) => `
                      <div class="carousel-item ${i === 0 ? "active" : ""}">
                        <img src="http://localhost:5000${img}" 
                             class="d-block w-100 product-img" 
                             style="object-fit: cover; height: 260px;" 
                             alt="${product.name} view ${i + 1}">
                      </div>`
                        ).join("")
                        : `<div class="carousel-item active">
                      <img src="${imgFallback}" class="d-block w-100 product-img" 
                           style="object-fit: cover; height: 260px;" 
                           alt="${product.name}">
                    </div>`
                    }
              </div>

              <!-- Carousel Controls -->
              <button class="carousel-control-prev" type="button" data-bs-target="#carousel-${product.id}" data-bs-slide="prev">
                <span class="carousel-control-prev-icon bg-dark bg-opacity-50 p-2 rounded-circle"></span>
              </button>
              <button class="carousel-control-next" type="button" data-bs-target="#carousel-${product.id}" data-bs-slide="next">
                <span class="carousel-control-next-icon bg-dark bg-opacity-50 p-2 rounded-circle"></span>
              </button>
            </div>

            <!-- 🔥 Overlay (only on image area) -->
            <div class="carousel-overlay position-absolute top-0 start-0 w-100 h-100 
                        d-flex flex-column justify-content-center align-items-center text-center 
                        p-3 bg-dark bg-opacity-75 rounded-4">
              <p class="mb-2 text-white small">${product.description || "No description available"}</p>
              <p class="mb-0 text-white fw-semibold"><strong>Price:</strong> FCFA ${product.price}</p>
            </div>
          </div>

          <!-- Card Body -->
          <div class="card-body text-center bg-light rounded-bottom-4">
            <h5 class="fw-semibold text-dark mb-2 text-truncate">${product.name}</h5>
            <p class="text-muted mb-2 small">FCFA ${product.price}</p>
            <div class="d-flex justify-content-center gap-2">
              <button class="btn btn-sm btn-outline-warning edit-btn" data-id="${product.id}">Edit</button>
              <button class="btn btn-sm btn-outline-danger delete-btn" data-id="${product.id}">Delete</button>
            </div>
          </div>
        </div>
      `;

                productCards.appendChild(card);

                // ✅ Initialize carousel
                setTimeout(() => {
                    const carouselEl = document.querySelector(`#carousel-${product.id}`);
                    if (carouselEl) {
                        new bootstrap.Carousel(carouselEl, {
                            interval: 2500,
                            ride: 'carousel',
                            pause: 'hover',
                            wrap: true
                        });
                    }
                }, 100);
            });
        } catch (err) {
            console.error("Error loading products:", err);
            productCards.innerHTML = `<p class="text-white text-center">Failed to load products.</p>`;
        }
    };



    loadProducts();

    // Upload product
    uploadForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const formData = new FormData(uploadForm);
        try {
            const res = await fetch("http://localhost:5000/api/products", {
                method: "POST",
                headers: { "Authorization": `Bearer ${token}` },
                body: formData
            });
            const data = await res.json();
            if (res.ok) {
                alert("✅ Product uploaded successfully!");
                uploadForm.reset();
                loadProducts();
            } else {
                alert(data.message || "Failed to upload product");
            }
        } catch (err) {
            console.error("Error uploading product:", err);
            alert("Server error while uploading product");
        }
    });

    // Delete/Edit
    productCards.addEventListener("click", async (e) => {
        const id = e.target.dataset.id;
        if (!id) return;

        if (e.target.classList.contains("delete-btn")) {
            if (!confirm("Are you sure?")) return;
            try {
                const res = await fetch(`http://localhost:5000/api/products/${id}`, {
                    method: "DELETE",
                    headers: { "Authorization": `Bearer ${token}` }
                });
                if (res.ok) {
                    alert("🗑️ Product deleted!");
                    loadProducts();
                }
            } catch (err) { console.error(err); }
        }

        if (e.target.classList.contains("edit-btn")) {
            alert("Edit coming soon!");
        }
    });
});
