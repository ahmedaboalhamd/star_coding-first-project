let itemIndexToDelete = null;

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast-card`;
    
    const icon = type === 'success' ? 
        '<i class="fa-solid fa-circle-check text-green-400"></i>' : 
        '<i class="fa-solid fa-trash-can text-red-400"></i>';
    
    toast.innerHTML = `${icon} <span class="text-sm font-medium">${message}</span>`;
    
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

window.removeItem = function (index) {
    itemIndexToDelete = index;
    const modal = document.getElementById('confirm-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
};

function closeConfirmModal() {
    const modal = document.getElementById('confirm-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
    itemIndexToDelete = null;
}

document.addEventListener("DOMContentLoaded", () => {
    const btnYes = document.getElementById('confirm-yes');
    const btnCancel = document.getElementById('confirm-cancel');

    if (btnYes) {
        btnYes.onclick = () => {
            if (itemIndexToDelete !== null) {
                let cart = JSON.parse(localStorage.getItem("cart")) || [];
                const itemName = cart[itemIndexToDelete].name;

                cart.splice(itemIndexToDelete, 1);
                localStorage.setItem("cart", JSON.stringify(cart));

                if (typeof displayCart === "function") displayCart();
                window.updateCartBadge();
                
                showToast(`"${itemName}" removed successfully.`, 'remove');
                
                closeConfirmModal();
            }
        };
    }

    if (btnCancel) {
        btnCancel.onclick = closeConfirmModal;
    }
});

window.updateCartBadge = function() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById("cart-badge");
    if (badge) {
        badge.innerText = totalItems;
    }
};

window.addToCart = function (name, price, img) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cleanPrice = typeof price === 'string' ? parseFloat(price.replace(/,/g, '')) : price;

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: name, price: cleanPrice, img: img, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    
    window.updateCartBadge();
    showToast(`Done! "${name}" added to cart.`, 'success');
};

window.displayCart = function () {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotalElement = document.getElementById("cart-total");
    const finalTotalElement = document.getElementById("final-total");

    if (!cartItemsContainer) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <tr>
                <td colspan="5" class="py-20 text-center text-xl text-slate-500 italic">
                    Your cart is empty 🛒
                </td>
            </tr>
        `;
        if (cartTotalElement) cartTotalElement.innerText = "0";
        if (finalTotalElement) finalTotalElement.innerText = "0";
        return;
    }

    cartItemsContainer.innerHTML = "";

    cart.forEach((item, index) => {
        const itemPrice = parseFloat(item.price) || 0;
        const itemQty = parseInt(item.quantity) || 0;
        const subtotal = itemPrice * itemQty;
        total += subtotal;

        cartItemsContainer.innerHTML += `
            <tr class="border-b border-white/5 hover:bg-white/5 transition-colors group">
                <td class="py-6 px-4 flex items-center gap-4">
                    <img src="${item.img}" class="w-16 h-16 rounded-xl object-cover border border-white/10 shadow-lg" onerror="this.src='https://via.placeholder.com/150'">
                    <span class="font-bold text-slate-200">${item.name}</span>
                </td>
                <td class="py-6 px-4 text-slate-400">${itemPrice.toLocaleString()} EGP</td>
                <td class="py-6 px-4">
                    <div class="flex items-center justify-center gap-4 bg-slate-900/50 w-fit mx-auto p-2 rounded-xl border border-white/5">
                        <button onclick="updateQuantity(${index}, -1)" class="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 hover:bg-violet-600 transition-all font-bold">-</button>
                        <span class="font-black text-violet-400 w-5 text-center">${itemQty}</span>
                        <button onclick="updateQuantity(${index}, 1)" class="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 hover:bg-violet-600 transition-all font-bold">+</button>
                    </div>
                </td>
                <td class="py-6 px-4 font-black text-green-400">${subtotal.toLocaleString()} EGP</td>
                <td class="py-6 px-4 text-center">
                    <button onclick="removeItem(${index})" class="text-slate-500 hover:text-red-500 transition-colors text-xl">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    if (cartTotalElement) cartTotalElement.innerText = total.toLocaleString();
    if (finalTotalElement) finalTotalElement.innerText = total.toLocaleString();
};

window.updateQuantity = function (index, change) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    if (cart[index].quantity + change <= 0) {
        window.removeItem(index);
    } else {
        cart[index].quantity += change;
        localStorage.setItem("cart", JSON.stringify(cart));
        if (typeof displayCart === "function") displayCart();
        window.updateCartBadge();
    }
};