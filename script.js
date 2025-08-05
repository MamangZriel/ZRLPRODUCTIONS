// Dapatkan elemen-elemen yang dibutuhkan
const modal = document.getElementById('product-modal');
const closeBtn = document.querySelector('.close-btn');
const detailBtns = document.querySelectorAll('.btn-detail');

// Fungsi untuk membuka modal
function openModal(name, desc, price, img) {
    document.getElementById('modal-name').textContent = name;
    document.getElementById('modal-desc').textContent = desc;
    document.getElementById('modal-price').textContent = price;
    document.getElementById('modal-img').src = img;
    modal.style.display = 'flex';
}

// Fungsi untuk menutup modal
function closeModal() {
    modal.style.display = 'none';
}

// Event listener untuk tombol detail
detailBtns.forEach(button => {
    button.addEventListener('click', () => {
        const name = button.dataset.name;
        const desc = button.dataset.desc;
        const price = button.dataset.price;
        const img = button.dataset.img;
        openModal(name, desc, price, img);
    });
});

// Event listener untuk tombol close
closeBtn.addEventListener('click', closeModal);

// Event listener untuk menutup modal ketika klik di luar modal
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});