// ==========================================
// SHOPPING CART FUNCTIONALITY
// ==========================================

// Cart management
class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
        this.init();
    }

    // Load cart from localStorage
    loadCart() {
        const saved = localStorage.getItem('ramstore_cart');
        return saved ? JSON.parse(saved) : [];
    }

    // Save cart to localStorage
    saveCart() {
        localStorage.setItem('ramstore_cart', JSON.stringify(this.items));
        this.updateCartCount();
    }

    // Add item to cart
    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: parseFloat(product.price),
                specs: product.specs,
                image: product.image,
                quantity: 1
            });
        }
        
        this.saveCart();
        this.showAddedNotification(product.name);
    }

    // Remove item from cart
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.renderCart();
    }

    // Update item quantity
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = parseInt(quantity);
            if (item.quantity <= 0) {
                this.removeItem(productId);
            } else {
                this.saveCart();
                this.renderCart();
            }
        }
    }

    // Get cart total
    getTotal() {
        return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    // Get cart count
    getCount() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }

    // Update cart count badge
    updateCartCount() {
        const countElements = document.querySelectorAll('.cart-count');
        const count = this.getCount();
        countElements.forEach(el => {
            el.textContent = count;
            el.style.display = count > 0 ? 'flex' : 'none';
        });
    }

    // Show "Added to cart" notification
    showAddedNotification(productName) {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `
            <div class="notification-content glass-effect">
                <span class="notification-icon">✓</span>
                <span class="notification-text">${productName} додано в кошик!</span>
            </div>
        `;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Render cart page
    renderCart() {
        const cartItems = document.getElementById('cart-items');
        const cartEmpty = document.getElementById('cart-empty');
        const cartSummary = document.getElementById('cart-summary');
        const cartTotal = document.getElementById('cart-total');

        if (!cartItems) return;

        if (this.items.length === 0) {
            cartItems.innerHTML = '';
            cartEmpty.style.display = 'block';
            cartSummary.style.display = 'none';
        } else {
            cartEmpty.style.display = 'none';
            cartSummary.style.display = 'block';
            
            cartItems.innerHTML = this.items.map(item => `
                <div class="cart-item glass-effect" data-id="${item.id}">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h3 class="cart-item-title">${item.name}</h3>
                        <p class="cart-item-specs">${item.specs}</p>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                        <input type="number" value="${item.quantity}" min="1" 
                               onchange="cart.updateQuantity('${item.id}', this.value)" 
                               class="quantity-input">
                        <button class="quantity-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                    </div>
                    <div class="cart-item-price">
                        ${(item.price * item.quantity).toLocaleString('uk-UA')} грн
                    </div>
                    <button class="cart-item-remove" onclick="cart.removeItem('${item.id}')" title="Видалити">✕</button>
                </div>
            `).join('');

            const total = this.getTotal();
            cartTotal.textContent = `${total.toLocaleString('uk-UA')} грн`;
        }
    }

    // Initialize cart
    init() {
        this.updateCartCount();
        
        // Add event listeners to "Add to cart" buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart') || 
                e.target.closest('.add-to-cart')) {
                const button = e.target.classList.contains('add-to-cart') ? 
                              e.target : e.target.closest('.add-to-cart');
                
                const card = button.closest('[data-id]');
                if (card) {
                    const product = {
                        id: card.dataset.id,
                        name: card.dataset.name,
                        price: card.dataset.price,
                        specs: card.dataset.specs,
                        image: card.dataset.image
                    };
                    this.addItem(product);
                    
                    // Visual feedback
                    button.textContent = 'Додано! ✓';
                    button.style.background = 'var(--primary-color)';
                    setTimeout(() => {
                        button.textContent = 'Додати в кошик';
                        button.style.background = '';
                    }, 2000);
                }
            }
        });

        // Render cart if on cart page
        if (document.getElementById('cart-items')) {
            this.renderCart();
        }
    }
}

// Initialize cart
const cart = new ShoppingCart();

// Checkout function
function checkout() {
    if (cart.getCount() === 0) {
        alert('Ваш кошик порожній!');
        return;
    }
    
    alert(`Дякуємо за замовлення!\n\nВсього товарів: ${cart.getCount()}\nСума: ${cart.getTotal().toLocaleString('uk-UA')} грн\n\nНаш менеджер зв'яжеться з вами найближчим часом.`);
    
    // Clear cart after checkout
    cart.items = [];
    cart.saveCart();
    cart.renderCart();
}

// Add cart notification styles
if (!document.getElementById('cart-notification-style')) {
    const style = document.createElement('style');
    style.id = 'cart-notification-style';
    style.textContent = `
        .cart-notification {
            position: fixed;
            top: 100px;
            right: -400px;
            z-index: 10000;
            transition: right 0.3s ease;
        }
        
        .cart-notification.show {
            right: 20px;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 20px 30px;
            border-radius: 12px;
            background: rgba(15, 23, 42, 0.95);
            border: 1px solid rgba(0, 255, 135, 0.3);
            box-shadow: 0 10px 40px rgba(0, 255, 135, 0.2);
        }
        
        .notification-icon {
            font-size: 24px;
            color: var(--primary-color);
        }
        
        .notification-text {
            font-size: 16px;
            font-weight: 600;
            color: white;
        }
        
        .cart-icon-wrapper {
            position: relative;
            display: flex;
            align-items: center;
        }
        
        .cart-icon {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 50px;
            height: 50px;
            font-size: 24px;
            text-decoration: none;
            border-radius: 12px;
            transition: all 0.3s ease;
        }
        
        .cart-icon:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 20px rgba(0, 255, 135, 0.3);
        }
        
        .cart-count {
            position: absolute;
            top: -5px;
            right: -5px;
            background: var(--primary-color);
            color: var(--dark-bg);
            font-size: 12px;
            font-weight: bold;
            width: 22px;
            height: 22px;
            border-radius: 50%;
            display: none;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(0, 255, 135, 0.5);
        }
        
        .cart-item {
            display: grid;
            grid-template-columns: 100px 1fr auto auto auto;
            gap: 20px;
            align-items: center;
            padding: 25px;
            margin-bottom: 20px;
            border-radius: 16px;
            position: relative;
        }
        
        .cart-item-image {
            width: 100px;
            height: 100px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(0, 255, 135, 0.05);
            border-radius: 12px;
            padding: 15px;
        }
        
        .cart-item-image img {
            width: 100%;
            height: 100%;
            object-fit: contain;
        }
        
        .cart-item-title {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 8px;
            color: white;
        }
        
        .cart-item-specs {
            font-size: 14px;
            color: var(--text-color);
            opacity: 0.7;
        }
        
        .cart-item-quantity {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .quantity-btn {
            width: 35px;
            height: 35px;
            border: 1px solid rgba(0, 255, 135, 0.3);
            background: rgba(0, 255, 135, 0.1);
            color: var(--primary-color);
            border-radius: 8px;
            font-size: 18px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        
        .quantity-btn:hover {
            background: var(--primary-color);
            color: var(--dark-bg);
        }
        
        .quantity-input {
            width: 60px;
            height: 35px;
            text-align: center;
            border: 1px solid rgba(0, 255, 135, 0.3);
            background: rgba(15, 23, 42, 0.5);
            color: white;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
        }
        
        .quantity-input::-webkit-inner-spin-button,
        .quantity-input::-webkit-outer-spin-button {
            opacity: 1;
        }
        
        .cart-item-price {
            font-size: 22px;
            font-weight: bold;
            color: var(--primary-color);
            min-width: 150px;
            text-align: right;
        }
        
        .cart-item-remove {
            width: 40px;
            height: 40px;
            border: none;
            background: rgba(255, 0, 0, 0.1);
            color: #ff4444;
            border-radius: 50%;
            font-size: 20px;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        
        .cart-item-remove:hover {
            background: #ff4444;
            color: white;
            transform: rotate(90deg);
        }
        
        @media (max-width: 768px) {
            .cart-item {
                grid-template-columns: 60px 1fr;
                gap: 15px;
            }
            
            .cart-item-quantity {
                grid-column: 1 / -1;
                justify-content: center;
            }
            
            .cart-item-price {
                grid-column: 1 / -1;
                text-align: center;
            }
            
            .cart-item-remove {
                position: absolute;
                top: 10px;
                right: 10px;
            }
        }
    `;
    document.head.appendChild(style);
}

console.log('🛒 Shopping Cart initialized!');
