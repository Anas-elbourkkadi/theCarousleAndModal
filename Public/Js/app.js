const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let index = 0;

function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
}

nextBtn.onclick = () => {
    index = (index + 1) % slides.length;
    updateCarousel();
};

prevBtn.onclick = () => {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
};

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        index = dot.dataset.slide;
        updateCarousel();
    });
});


const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const closeModal = document.getElementById('closeModal');

document.querySelectorAll('.open-modal').forEach(el => {
    el.addEventListener('click', () => {
        modalImg.src = el.dataset.image;
        modalTitle.textContent = el.dataset.title;
        modalDesc.textContent = el.dataset.description;
        modal.classList.add('active');
    });
});

closeModal.onclick = () => modal.classList.remove('active');

modal.onclick = (e) => {
    if (e.target === modal) modal.classList.remove('active');
};