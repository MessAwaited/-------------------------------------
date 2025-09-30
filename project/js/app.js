// Product data
const products = [
    {
        id: 1,
        name: 'Подвесной светильник Modern Gold',
        price: 15999,
        image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'ceiling',
        brand: 'LuxeLight',
        description: 'Элегантный подвесной светильник с золотистым покрытием. Идеально подходит для современных интерьеров.',
        specifications: {
            material: 'Металл, стекло',
            color: 'Золотистый',
            size: '30 x 40 см',
            power: '60W E27',
            warranty: '2 года'
        },
        inStock: true,
        isPopular: true
    },
    {
        id: 2,
        name: 'Настенный светильник Crystal Wave',
        price: 12500,
        image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'wall',
        brand: 'Crystal Design',
        description: 'Стильный настенный светильник с хрустальными элементами для создания уютной атмосферы.',
        specifications: {
            material: 'Хрусталь, металл',
            color: 'Прозрачный',
            size: '25 x 35 см',
            power: '40W E14',
            warranty: '3 года'
        },
        inStock: true,
        isPopular: true
    },
    {
        id: 3,
        name: 'Торшер Minimalist Black',
        price: 18900,
        image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'floor',
        brand: 'Nordic Style',
        description: 'Минималистичный торшер в черном цвете с регулируемой высотой.',
        specifications: {
            material: 'Металл, ткань',
            color: 'Черный',
            size: '160 см высота',
            power: '100W E27',
            warranty: '2 года'
        },
        inStock: true,
        isPopular: true
    },
    {
        id: 4,
        name: 'Уличный фонарь Garden Pro',
        price: 22000,
        image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'outdoor',
        brand: 'OutdoorLight',
        description: 'Водонепроницаемый уличный фонарь с LED-технологией и датчиком движения.',
        specifications: {
            material: 'Алюминий, стекло',
            color: 'Черный',
            size: '120 см высота',
            power: '20W LED',
            warranty: '5 лет'
        },
        inStock: true,
        isPopular: true
    },
    {
        id: 5,
        name: 'Люстра Classic Gold',
        price: 35999,
        image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'ceiling',
        brand: 'Classique',
        description: 'Роскошная люстра в классическом стиле с золотистыми деталями.',
        specifications: {
            material: 'Бронза, хрусталь',
            color: 'Золотистый',
            size: '80 x 60 см',
            power: '8x40W E14',
            warranty: '3 года'
        },
        inStock: true,
        isPopular: false
    },
    {
        id: 6,
        name: 'Бра Modern Steel',
        price: 8900,
        image: 'https://images.pexels.com/photos/1539581/pexels-photo-1539581.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'wall',
        brand: 'Industrial',
        description: 'Современное настенное бра из нержавеющей стали.',
        specifications: {
            material: 'Нержавеющая сталь',
            color: 'Серебристый',
            size: '20 x 15 см',
            power: '25W G9',
            warranty: '2 года'
        },
        inStock: false,
        isPopular: false
    }
];

// Cart functionality
let cart = [];

// Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId + '-page').classList.add('active');
    
    // Update navigation active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('text-yellow-600', 'border-b-2', 'border-yellow-600');
        link.classList.add('text-gray-700');
    });
    
    // If catalog page, render products
    if (pageId === 'catalog') {
        renderProducts();
    }
    
    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    
    mobileMenu.classList.toggle('active');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
}

// Cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product && product.inStock) {
        const existingItem = cart.find(item => item.product.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ product, quantity: 1 });
        }
        
        updateCartCount();
        
        // Show success message
        showNotification(`${product.name} добавлен в корзину!`);
    }
}

function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    
    if (cartCount > 0) {
        cartCountElement.textContent = cartCount;
        cartCountElement.classList.remove('hidden');
    } else {
        cartCountElement.classList.add('hidden');
    }
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Product modal
function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalImage = document.getElementById('modal-image');
    const modalBrand = document.getElementById('modal-brand');
    const modalPrice = document.getElementById('modal-price');
    const modalDescription = document.getElementById('modal-description');
    const modalSpecs = document.getElementById('modal-specs');
    const modalAddToCart = document.getElementById('modal-add-to-cart');
    
    modalTitle.textContent = product.name;
    modalImage.src = product.image;
    modalImage.alt = product.name;
    modalBrand.textContent = product.brand;
    modalPrice.textContent = product.price.toLocaleString() + ' ₽';
    modalDescription.textContent = product.description;
    
    // Populate specifications
    modalSpecs.innerHTML = '';
    Object.entries(product.specifications).forEach(([key, value]) => {
        const specDiv = document.createElement('div');
        specDiv.className = 'flex justify-between py-2 border-b';
        specDiv.innerHTML = `
            <span class="text-gray-600">${getSpecLabel(key)}:</span>
            <span class="font-medium">${value}</span>
        `;
        modalSpecs.appendChild(specDiv);
    });
    
    // Set up add to cart button
    modalAddToCart.onclick = () => {
        addToCart(productId);
    };
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('product-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function getSpecLabel(key) {
    const labels = {
        material: 'Материал',
        color: 'Цвет',
        size: 'Размер',
        power: 'Мощность',
        warranty: 'Гарантия'
    };
    return labels[key] || key;
}

// Catalog functionality
let filteredProducts = [...products];
let currentViewMode = 'grid';

function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    const noProducts = document.getElementById('no-products');
    const productsCount = document.getElementById('products-count');
    
    productsCount.textContent = filteredProducts.length;
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '';
        noProducts.classList.remove('hidden');
        return;
    }
    
    noProducts.classList.add('hidden');
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden card-hover cursor-pointer" onclick="showProductModal(${product.id})">
            <div class="relative">
                <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover">
                <div class="absolute top-3 right-3">
                    <button class="p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                        <svg class="h-4 w-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                        </svg>
                    </button>
                </div>
                ${!product.inStock ? `
                    <div class="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span class="text-white font-semibold bg-red-600 px-3 py-1 rounded">
                            Нет в наличии
                        </span>
                    </div>
                ` : ''}
            </div>
            <div class="p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">${product.name}</h3>
                <p class="text-gray-600 text-sm mb-3">${product.brand}</p>
                <div class="flex items-center justify-between">
                    <span class="text-2xl font-bold text-gray-900">${product.price.toLocaleString()} ₽</span>
                    ${product.inStock ? `
                        <button onclick="addToCart(${product.id}); event.stopPropagation()" class="bg-yellow-600 hover:bg-yellow-700 text-white p-2 rounded-lg transition-colors">
                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"></path>
                            </svg>
                        </button>
                    ` : ''}
                </div>
                <button class="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-900 py-2 px-4 rounded-lg font-medium transition-colors">
                    Подробнее
                </button>
            </div>
        </div>
    `).join('');
}

function applyFilters() {
    const categoryFilter = document.querySelector('input[name="category"]:checked').value;
    const brandFilter = document.getElementById('brand-filter').value;
    const priceFilter = parseInt(document.getElementById('price-range').value);
    const inStockFilter = document.getElementById('in-stock').checked;
    const sortBy = document.getElementById('sort-select').value;
    
    filteredProducts = products.filter(product => {
        if (categoryFilter && product.category !== categoryFilter) return false;
        if (brandFilter && product.brand !== brandFilter) return false;
        if (product.price > priceFilter) return false;
        if (inStockFilter && !product.inStock) return false;
        return true;
    });
    
    // Apply sorting
    filteredProducts.sort((a, b) => {
        switch (sortBy) {
            case 'price-asc':
                return a.price - b.price;
            case 'price-desc':
                return b.price - a.price;
            case 'name':
                return a.name.localeCompare(b.name);
            case 'popular':
                return b.isPopular ? 1 : -1;
            default:
                return 0;
        }
    });
    
    renderProducts();
}

function clearFilters() {
    document.querySelector('input[name="category"][value=""]').checked = true;
    document.getElementById('brand-filter').value = '';
    document.getElementById('price-range').value = '50000';
    document.getElementById('price-value').textContent = '50 000 ₽';
    document.getElementById('in-stock').checked = false;
    document.getElementById('sort-select').value = 'name';
    
    applyFilters();
}

function toggleFilters() {
    const filtersPanel = document.getElementById('filters-panel');
    filtersPanel.classList.toggle('hidden');
}

function setViewMode(mode) {
    currentViewMode = mode;
    const gridView = document.getElementById('grid-view');
    const listView = document.getElementById('list-view');
    const productsGrid = document.getElementById('products-grid');
    
    if (mode === 'grid') {
        gridView.classList.add('bg-yellow-100', 'text-yellow-600');
        gridView.classList.remove('text-gray-600');
        listView.classList.remove('bg-yellow-100', 'text-yellow-600');
        listView.classList.add('text-gray-600');
        productsGrid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6';
    } else {
        listView.classList.add('bg-yellow-100', 'text-yellow-600');
        listView.classList.remove('text-gray-600');
        gridView.classList.remove('bg-yellow-100', 'text-yellow-600');
        gridView.classList.add('text-gray-600');
        productsGrid.className = 'grid grid-cols-1 gap-6';
    }
}

// Contact form
function handleContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    console.log('Form submitted:', data);
    
    // Reset form
    event.target.reset();
    
    // Show success message
    showNotification('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Set up price range slider
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    
    if (priceRange && priceValue) {
        priceRange.addEventListener('input', function() {
            priceValue.textContent = parseInt(this.value).toLocaleString() + ' ₽';
            applyFilters();
        });
    }
    
    // Set up filter event listeners
    document.querySelectorAll('input[name="category"]').forEach(radio => {
        radio.addEventListener('change', applyFilters);
    });
    
    const brandFilter = document.getElementById('brand-filter');
    if (brandFilter) {
        brandFilter.addEventListener('change', applyFilters);
    }
    
    const inStockFilter = document.getElementById('in-stock');
    if (inStockFilter) {
        inStockFilter.addEventListener('change', applyFilters);
    }
    
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', applyFilters);
    }
    
    // Set up contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Close modal when clicking outside
    const productModal = document.getElementById('product-modal');
    if (productModal) {
        productModal.addEventListener('click', function(event) {
            if (event.target === productModal) {
                closeProductModal();
            }
        });
    }
    
    // Initialize catalog if on catalog page
    if (document.getElementById('catalog-page').classList.contains('active')) {
        renderProducts();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeProductModal();
    }
});