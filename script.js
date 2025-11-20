document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('product-grid');

    if (!grid) return;

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://placehold.co/400x400/141414/FFF?text=No+Image'">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${product.price}</p>
                <p class="product-description">${product.description}</p>
                <a href="${product.stripeLink}" target="_blank" class="buy-button">
                    Buy Now
                </a>
            </div>
        `;

        grid.appendChild(card);
    });
});
