// --- CART SYSTEM USING LOCALSTORAGE ---

const CART_KEY = "shopyou_cart";

function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(product, quantity) {
    let cart = getCart();

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            nombre: product.nombre,
            precio: product.precio,
            imagen: product.imagen,
            quantity: quantity
        });
    }

    saveCart(cart);
}

function removeFromCart(id) {
    let cart = getCart().filter(item => item.id !== id);
    saveCart(cart);
}

function updateQuantity(id, quantity) {
    let cart = getCart();
    let item = cart.find(i => i.id === id);
    if (!item) return;

    if (quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    } else {
        item.quantity = quantity;
    }

    saveCart(cart);
}

function clearCart() {
    localStorage.removeItem(CART_KEY);
}
