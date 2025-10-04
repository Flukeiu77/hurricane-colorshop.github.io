let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Function เพิ่มสินค้าลงตะกร้า
function addToCart(name, price) {
    const product = {
        id: Date.now(), // สร้าง ID จาก timestamp
        name: name,
        price: price,
        quantity: 1
    };
    
    cart.push(product);
    updateLocalStorage();
    updateCartCount();
    alert(`เพิ่ม "${name}" ลงตะกร้าเรียบร้อย!`);
}

// อัพเดท localStorage
function updateLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// อัพเดทตัวเลขบนตะกร้า
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// โหลดจำนวนสินค้าในตะกร้าเมื่อหน้าเว็บโหลดเสร็จ
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});
