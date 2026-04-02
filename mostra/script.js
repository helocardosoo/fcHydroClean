// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Dropdown Toggle
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
    dropdown.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            dropdown.classList.toggle('active');
        }
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            navMenu.classList.remove('active');
        }
    });
});

// Tabs
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabId = tab.getAttribute('data-tab');

        tabs.forEach(t => t.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        tab.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// Carousel
const carouselItems = document.querySelectorAll('.carousel-item');
const carouselPrev = document.querySelector('.carousel-prev');
const carouselNext = document.querySelector('.carousel-next');
let currentSlide = 0;

function showSlide(index) {
    carouselItems.forEach(item => item.classList.remove('active'));

    if (index < 0) {
        currentSlide = carouselItems.length - 1;
    } else if (index >= carouselItems.length) {
        currentSlide = 0;
    } else {
        currentSlide = index;
    }

    carouselItems[currentSlide].classList.add('active');
}

carouselPrev.addEventListener('click', () => {
    showSlide(currentSlide - 1);
});

carouselNext.addEventListener('click', () => {
    showSlide(currentSlide + 1);
});

// Auto slide
setInterval(() => {
    showSlide(currentSlide + 1);
}, 5000);

// Gallery Modal
const galleryItems = document.querySelectorAll('.gallery-item');
const galleryModal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.getElementById('modalClose');
const openGallery = document.getElementById('openGallery');

// Sample image data (in a real project, these would be actual image URLs)
const imageSources = {
    prototype1: 'data:image/svg+xml;utf8,<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="%2390e0ef"/><circle cx="400" cy="250" r="150" fill="%230077b6"/><rect x="250" y="400" width="300" height="150" fill="%230077b6"/><text x="400" y="480" font-family="Arial" font-size="40" fill="white" text-anchor="middle">Protótipo HydroClean</text></svg>',
    prototype2: 'data:image/svg+xml;utf8,<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="%2390e0ef"/><rect x="150" y="100" width="500" height="400" rx="20" fill="%230077b6"/><circle cx="400" cy="250" r="100" fill="%23caf0f8"/><rect x="300" y="350" width="200" height="100" fill="%23caf0f8"/><text x="400" y="410" font-family="Arial" font-size="30" fill="%230077b6" text-anchor="middle">Sistema de Filtragem</text></svg>',
    prototype3: 'data:image/svg+xml;utf8,<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="%2390e0ef"/><path d="M200,300 Q400,100 600,300 Q400,500 200,300 Z" fill="%230077b6"/><circle cx="400" cy="300" r="100" fill="%23caf0f8"/><text x="400" y="310" font-family="Arial" font-size="30" fill="%230077b6" text-anchor="middle">Filtro Avançado</text></svg>',
    prototype4: 'data:image/svg+xml;utf8,<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="%2390e0ef"/><rect x="200" y="150" width="400" height="300" fill="%230077b6"/><circle cx="300" cy="250" r="50" fill="%23caf0f8"/><circle cx="500" cy="250" r="50" fill="%23caf0f8"/><path d="M300,350 Q400,400 500,350" stroke="%23caf0f8" stroke-width="10" fill="none"/><text x="400" y="500" font-family="Arial" font-size="30" fill="%230077b6" text-anchor="middle">Interface de Controle</text></svg>'
};

function openModal(imageId) {
    modalImage.src = imageSources[imageId];
    galleryModal.classList.add('active');
}

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imageId = item.getAttribute('data-img');
        openModal(imageId);
    });
});

openGallery.addEventListener('click', (e) => {
    e.preventDefault();
    openModal('prototype1');
});

modalClose.addEventListener('click', () => {
    galleryModal.classList.remove('active');
});

galleryModal.addEventListener('click', (e) => {
    if (e.target === galleryModal) {
        galleryModal.classList.remove('active');
    }
});

// Contact Form
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // In a real project, this would send the form data to a server
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    contactForm.reset();
});

// Scroll Animation
function revealOnScroll() {
    const sections = document.querySelectorAll('.section');

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 150) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
}

// Initialize sections with opacity 0 and transform
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Call on load and scroll
window.addEventListener('load', revealOnScroll);
window.addEventListener('scroll', revealOnScroll);

const tabButtons = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.metodologia-content');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Ativar botão
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Alternar conteúdo
        contents.forEach(content => {
            content.classList.remove('active');
        });

        const targetId = btn.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});

// Mostrar "materiais" inicialmente
document.getElementById("materiais").classList.add("active");