// c:/JAJOKI/tokousn/script.js

// Cart State
let cart = JSON.parse(localStorage.getItem('bukber_cart')) || [];

// DOM Elements
const cartBtn = document.getElementById('cartBtn');
const cartBadge = document.getElementById('cartBadge');
const cartOverlay = document.getElementById('cartOverlay');
const cartDrawer = document.getElementById('cartDrawer');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const toastItem = document.getElementById('toast');

function saveCart() {
    localStorage.setItem('bukber_cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update badge count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) {
        cartBadge.innerText = totalItems;
        if (totalItems > 0) {
            cartBadge.classList.remove('hidden');
        } else {
            cartBadge.classList.add('hidden');
        }
    }

    // Update cart drawer items
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="flex flex-col items-center justify-center h-full text-zinc-500 py-10"><i class="ph ph-shopping-bag-open text-5xl mb-4 text-zinc-700"></i><p>Keranjang kamu masih kosong.</p></div>';
        } else {
            cart.forEach((item, index) => {
                total += item.price * item.quantity;
                const itemEl = document.createElement('div');
                itemEl.className = 'flex gap-4 items-center bg-zinc-900 border border-zinc-800 p-3 rounded-xl mb-3';
                itemEl.innerHTML = `
                    <div class="w-16 h-16 bg-zinc-800 rounded-lg flex-shrink-0 overflow-hidden">
                        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                    </div>
                    <div class="flex-1">
                        <h4 class="font-medium text-sm text-zinc-100">${item.name}</h4>
                        <p class="text-maroon-400 font-semibold text-sm">Rp ${item.price.toLocaleString('id-ID')}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="changeQuantity(${index}, -1)" class="w-7 h-7 rounded-md bg-zinc-800 flex items-center justify-center text-zinc-300 hover:bg-zinc-700 transition"><i class="ph ph-minus"></i></button>
                        <span class="text-sm w-4 text-center font-medium">${item.quantity}</span>
                        <button onclick="changeQuantity(${index}, 1)" class="w-7 h-7 rounded-md bg-zinc-800 flex items-center justify-center text-zinc-300 hover:bg-zinc-700 transition"><i class="ph ph-plus"></i></button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        if (cartTotalEl) {
            cartTotalEl.innerText = `Rp ${total.toLocaleString('id-ID')}`;
        }
    }
}

function showToast() {
    if (toastItem) {
        toastItem.classList.remove('translate-y-20', 'opacity-0');
        setTimeout(() => {
            toastItem.classList.add('translate-y-20', 'opacity-0');
        }, 3000);
    }
}

function addToCart(id, name, price, image) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
    }
    saveCart();
    updateCartUI();
    showToast();
}

function directlyBuy(id, name, price, image) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
    }
    saveCart();
    updateCartUI();
    openCart();
}

function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartUI();
}

function openCart() {
    if (cartOverlay && cartDrawer) {
        cartOverlay.classList.add('active');
        cartDrawer.classList.add('active');
    }
}

function closeCart() {
    if (cartOverlay && cartDrawer) {
        cartOverlay.classList.remove('active');
        cartDrawer.classList.remove('active');
    }
}

function checkoutWhatsApp() {
    if (cart.length === 0) return;

    let text = "Halo *BUKBER USN*, saya ingin memesan:\n\n";
    let total = 0;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        text += `${index + 1}. *${item.name}* (x${item.quantity}) - Rp ${subtotal.toLocaleString('id-ID')}\n`;
    });

    text += `\n*Total Pesanan: Rp ${total.toLocaleString('id-ID')}*\n\n`;
    text += "Apakah pesanan ini bisa segera diproses?";

    const encodedText = encodeURIComponent(text);
    const waNumber = "6281356327655"; // Ganti dengan nomor asli
    const waURL = `https://wa.me/${waNumber}?text=${encodedText}`;

    window.open(waURL, '_blank');
}

// Event Listeners
if (cartBtn) cartBtn.addEventListener('click', openCart);
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
if (checkoutBtn) checkoutBtn.addEventListener('click', checkoutWhatsApp);

// Initial Load & Animations
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.fade-up').forEach((el) => {
        observer.observe(el);
    });
});
