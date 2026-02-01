// Product data - 20 products across 4 categories(used ai to generate this )
const products = [
    { id: 1, name: "Wireless Bluetooth Headphones", price: 89.99, rating: 4.5, category: "electronics", description: "Noise-cancelling over-ear headphones with 30hr battery" },
    { id: 2, name: "Smartphone X", price: 699.99, rating: 4.7, category: "electronics", description: "Latest model with triple camera and 5G support" },
    { id: 3, name: "Gaming Laptop", price: 1299.99, rating: 4.6, category: "electronics", description: "High-performance laptop with RTX graphics" },
    { id: 4, name: "Smart Watch", price: 249.99, rating: 4.3, category: "electronics", description: "Fitness tracking and smartphone notifications" },
    { id: 5, name: "Tablet Pro", price: 449.99, rating: 4.4, category: "electronics", description: "10.5-inch display with stylus support" },
    { id: 6, name: "Men's Casual Shirt", price: 39.99, rating: 4.2, category: "clothing", description: "100% cotton button-down shirt" },
    { id: 7, name: "Women's Running Shoes", price: 79.99, rating: 4.8, category: "clothing", description: "Lightweight athletic shoes with cushioning" },
    { id: 8, name: "Winter Jacket", price: 129.99, rating: 4.5, category: "clothing", description: "Water-resistant insulated jacket" },
    { id: 9, name: "Jeans", price: 59.99, rating: 4.3, category: "clothing", description: "Slim fit denim jeans" },
    { id: 10, name: "Summer Dress", price: 49.99, rating: 4.6, category: "clothing", description: "Lightweight floral print dress" },
    { id: 11, name: "Coffee Maker", price: 89.99, rating: 4.4, category: "home", description: "Programmable 12-cup coffee maker" },
    { id: 12, name: "Air Fryer", price: 119.99, rating: 4.7, category: "home", description: "Digital air fryer with multiple presets" },
    { id: 13, name: "Blender", price: 69.99, rating: 4.3, category: "home", description: "High-speed blender for smoothies" },
    { id: 14, name: "Cookware Set", price: 199.99, rating: 4.5, category: "home", description: "10-piece non-stick cookware set" },
    { id: 15, name: "Robot Vacuum", price: 299.99, rating: 4.2, category: "home", description: "Smart mapping and self-charging" },
    { id: 16, name: "Mystery Novel", price: 14.99, rating: 4.8, category: "books", description: "Bestselling thriller by award-winning author" },
    { id: 17, name: "Science Fiction Epic", price: 19.99, rating: 4.6, category: "books", description: "Space opera trilogy in one volume" },
    { id: 18, name: "Cookbook", price: 24.99, rating: 4.4, category: "books", description: "100 healthy recipes with photos" },
    { id: 19, name: "Self-Help Guide", price: 12.99, rating: 4.1, category: "books", description: "Practical advice for personal growth" },
    { id: 20, name: "History Book", price: 29.99, rating: 4.7, category: "books", description: "Comprehensive world history volume" }
];

const productsContainer = document.getElementById('products-container');
const categoryFilter = document.getElementById('category-filter');
const sortOption = document.getElementById('sort-option');
const productCount = document.getElementById('count');

// display category
const categoryNames = {
    electronics: "Electronics",
    clothing: "Clothing",
    home: "Home & Kitchen",
    books: "Books"
};

function init() {
    displayProducts(products);
    
    //event-listner
    categoryFilter.addEventListener('change', filterAndSortProducts);
    sortOption.addEventListener('change', filterAndSortProducts);
}

// grid work
function displayProducts(productsArray) {
    productsContainer.innerHTML = '';
    
    if (productsArray.length === 0) {
        productsContainer.innerHTML = '<p class="no-products">No products found.</p>';
        productCount.textContent = '0';
        return;
    }
    
    productsArray.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.appendChild(productCard);
    });
    
    productCount.textContent = productsArray.length;
}

// cards in grid
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // star rating
    const ratingText = `Rating: ${product.rating}/5`;
    
    card.innerHTML = `
        <h3 class="product-name">${product.name}</h3>
        <div class="product-category">${categoryNames[product.category]}</div>
        <p class="product-description">${product.description}</p>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <div class="rating">${ratingText}</div>
    `;
    
    return card;
}

// filter 
function filterAndSortProducts() {
    const selectedCategory = categoryFilter.value;
    const sortValue = sortOption.value;
    
    // Filter by category
    let filteredProducts = products;
    if (selectedCategory !== 'all') {
        filteredProducts = products.filter(product => product.category === selectedCategory);
    }
    
    // Abc and price sorting
    let sortedProducts = [...filteredProducts];
    
    switch(sortValue) {
        case 'price-asc':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        default:
            sortedProducts.sort((a, b) => a.id - b.id);
    }
    
    displayProducts(sortedProducts);
}

document.addEventListener('DOMContentLoaded', init);
