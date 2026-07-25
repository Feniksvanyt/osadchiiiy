/* ============================================
   OSADCHIIY — Логіка кошика (спільна для всіх сторінок)
   Підключати на кожній сторінці: <script src="cart.js"></script>
   ============================================ */

const CART_KEY = 'osadchiiy_cart';

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
}

function addToCart(item) {
    // item: {id, title, price, size, image}
    const cart = getCart();
    const existing = cart.find(i => i.id === item.id && i.size === item.size);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    saveCart(cart);
}

function removeFromCart(id, size) {
    let cart = getCart();
    cart = cart.filter(i => !(i.id === id && i.size === size));
    saveCart(cart);
}

function updateQty(id, size, qty) {
    const cart = getCart();
    const item = cart.find(i => i.id === id && i.size === size);
    if (item) {
        item.qty = Math.max(1, parseInt(qty) || 1);
    }
    saveCart(cart);
}

function cartCount() {
    return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function cartTotal() {
    return getCart().reduce((sum, i) => sum + i.qty * i.price, 0);
}

function clearCart() {
    localStorage.removeItem(CART_KEY);
    updateCartBadge();
}

/* Оновлення бейджа-лічильника біля іконки кошика в шапці сайту */
function updateCartBadge() {
    const badge = document.getElementById('cartCount');
    if (!badge) return;
    const count = cartCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
}

/* Спливаюче повідомлення "Додано в кошик" */
function showCartToast(text) {
    text = text || 'Додано в кошик';
    let toast = document.getElementById('cartToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'cartToast';
        toast.style.cssText = [
            'position:fixed', 'bottom:30px', 'left:50%',
            'transform:translateX(-50%) translateY(20px)',
            'background:#111111', 'color:#ffffff', 'padding:14px 26px',
            'border-radius:8px', "font-family:'Plus Jakarta Sans',sans-serif",
            'font-size:0.9rem', 'font-weight:600', 'letter-spacing:0.3px',
            'z-index:2000', 'opacity:0', 'transition:all 0.3s ease',
            'pointer-events:none', 'box-shadow:0 8px 24px rgba(0,0,0,0.2)'
        ].join(';');
        document.body.appendChild(toast);
    }
    toast.textContent = text;
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    clearTimeout(toast._hideTimeout);
    toast._hideTimeout = setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
    }, 2000);
}

document.addEventListener('DOMContentLoaded', updateCartBadge);
