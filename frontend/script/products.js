document.addEventListener("DOMContentLoaded", async () => {
  const productList = document.getElementById("product-list");

  const paginationContainer = document.createElement("div");
  paginationContainer.className = "d-flex justify-content-center align-items-center mt-4 flex-wrap gap-2";
  productList.after(paginationContainer);

  const PRODUCTS_PER_PAGE = 12;
  let allProducts = [];
  let currentPage = 1;

  productList.innerHTML = `
    <div class="text-center w-100 py-5">
      <div class="spinner-border text-light" role="status"></div>
      <p class="mt-3">Loading products...</p>
    </div>
  `;

  async function loadProducts() {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      if (!res.ok) throw new Error("Failed to fetch products");

      const data = await res.json();
      allProducts = data.products || [];

      if (allProducts.length === 0) {
        productList.innerHTML = `<div class="text-center py-5"><p class="text-white-50">No products available right now.</p></div>`;
        return;
      }

      renderProducts();
      renderPagination();
    } catch (err) {
      console.error("Error fetching products:", err);
      productList.innerHTML = `<div class="text-center text-danger py-5"><p>Failed to load products.</p></div>`;
    }
  }

  function renderProducts() {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const end = start + PRODUCTS_PER_PAGE;
    const productsToShow = allProducts.slice(start, end);

    productList.innerHTML = "";

    productsToShow.forEach(product => {
      const price = Number(product.price) || 0;
      const imgSrc = product.image_url
        ? `http://localhost:5000${product.image_url}`
        : "https://via.placeholder.com/300x300?text=No+Image";

      const card = `
  <div class="col-12 col-sm-6 col-lg-3 mb-4" data-aos="fade-up">
    <div class="card border-0 shadow-sm h-100 product-card position-relative overflow-hidden rounded-4">

      <!-- Mini Carousel -->
      <div id="carousel-${product.id}" 
           class="carousel slide position-relative"
           data-bs-ride="carousel" 
           data-bs-interval="2500" 
           data-bs-pause="hover">

        <!-- ✅ Carousel Indicators -->
        <div class="carousel-indicators">
          ${(() => {
          const images = [product.image_url, product.side_view, product.back_view].filter(Boolean);
          return images
            .map(
              (_, i) => `
                  <button type="button"
                          data-bs-target="#carousel-${product.id}"
                          data-bs-slide-to="${i}"
                          ${i === 0 ? 'class="active" aria-current="true"' : ""}
                          aria-label="Slide ${i + 1}">
                  </button>`
            )
            .join("");
        })()}
        </div>

        <!-- ✅ Carousel Images -->
        <div class="carousel-inner rounded-4">
          ${(() => {
          const images = [product.image_url, product.side_view, product.back_view].filter(Boolean);
          if (images.length === 0) {
            images.push("https://via.placeholder.com/300x300?text=No+Image");
          }

          return images
            .map(
              (img, i) => `
                  <div class="carousel-item ${i === 0 ? "active" : ""}">
                    <img src="http://localhost:5000${img}" class="d-block w-100 product-img" alt="${product.name} view ${i + 1}">
                  </div>`
            )
            .join("");
        })()}
        </div>

        <!-- ✅ Carousel Controls -->
        <button class="carousel-control-prev" type="button" data-bs-target="#carousel-${product.id}" data-bs-slide="prev">
          <span class="carousel-control-prev-icon bg-dark bg-opacity-50 p-2 rounded-circle"></span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carousel-${product.id}" data-bs-slide="next">
          <span class="carousel-control-next-icon bg-dark bg-opacity-50 p-2 rounded-circle"></span>
        </button>

        <!-- ✅ Hover Overlay (on top of carousel) -->
        <div class="card-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center p-3 bg-dark bg-opacity-50 opacity-0 transition"
             style="z-index: 10;">
          <p class="mb-2 text-white small">${product.description || "Beautiful handcrafted item"}</p>
          <p class="mb-0 text-white fw-semibold"><strong>Price:</strong> $ ${price.toFixed(2)}</p>
        </div>

      </div>

      <!-- Card Body -->
      <div class="card-body text-center bg-light rounded-bottom-4">
        <h6 class="fw-semibold text-dark mb-2 text-truncate">${product.name}</h6>
        <p class="text-muted mb-2 small">FCFA ${price.toFixed(2)}</p>
        <button class="btn btn-primary btn-sm px-3">Acheter Maintenant</button>
      </div>

    </div>
  </div>
`;

      // ✅ Initialize carousel after rendering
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

        // ✅ Handle hover overlay animation
        const cardEl = carouselEl.closest('.product-card');
        const overlay = cardEl.querySelector('.card-overlay');
        cardEl.addEventListener('mouseenter', () => overlay.classList.add('opacity-100'));
        cardEl.addEventListener('mouseleave', () => overlay.classList.remove('opacity-100'));
      }, 100);


      // ✅ Initialize carousel immediately after adding it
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



      productList.insertAdjacentHTML("beforeend", card);

      // Attach Buy Now click events
      document.querySelectorAll(".product-card .btn").forEach((btn, index) => {
        btn.addEventListener("click", () => {
          const product = productsToShow[index];
          // Save product ID in URL query param
          window.location.href = `prodetails.html?id=${product.id}`;
        });
      });

    });
  }

  function renderPagination() {
    paginationContainer.innerHTML = "";

    const totalPages = Math.ceil(allProducts.length / PRODUCTS_PER_PAGE);
    if (totalPages <= 1) return;

    // Previous button
    const prevBtn = document.createElement("button");
    prevBtn.textContent = "← Précédent";
    prevBtn.className = "btn btn-outline-light btn-sm";
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        renderProducts();
        renderPagination();
      }
    });
    paginationContainer.appendChild(prevBtn);

    // Numbered page buttons
    for (let i = 1; i <= totalPages; i++) {
      const pageBtn = document.createElement("button");
      pageBtn.textContent = i;
      pageBtn.className = `btn btn-sm ${i === currentPage ? "btn-primary" : "btn-outline-light"}`;
      pageBtn.addEventListener("click", () => {
        currentPage = i;
        renderProducts();
        renderPagination();
      });
      paginationContainer.appendChild(pageBtn);
    }

    // Next button
    const nextBtn = document.createElement("button");
    nextBtn.textContent = "Suivant →";
    nextBtn.className = "btn btn-outline-light btn-sm";
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener("click", () => {
      if (currentPage < totalPages) {
        currentPage++;
        renderProducts();
        renderPagination();
      }
    });
    paginationContainer.appendChild(nextBtn);
  }

  loadProducts();
});
