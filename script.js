// Translations Dictionary
const translations = {
    en: {
        'America\'s Cleaning Services LLC': 'America\'s Cleaning Services LLC',
        'America\'s Cleaning': 'America\'s Cleaning',
        'Home': 'Home',
        'Services': 'Services',
        'Gallery': 'Gallery',
        'Contact': 'Contact',
        'ES': 'ES',
        'Professional Cleaning Services': 'Professional Cleaning Services',
        'Residential & Commercial': 'Residential & Commercial',
        'Call Now': 'Call Now',
        'Our Services': 'Our Services',
        'House Cleaning': 'House Cleaning',
        'Professional residential cleaning for your home': 'Professional residential cleaning for your home',
        'Office Cleaning': 'Office Cleaning',
        'Expert commercial cleaning solutions': 'Expert commercial cleaning solutions',
        'Deep Cleaning': 'Deep Cleaning',
        'Thorough cleaning for every corner': 'Thorough cleaning for every corner',
        'Maintenance': 'Maintenance',
        'Regular maintenance plans for clean spaces': 'Regular maintenance plans for clean spaces',
        'See Our Work': 'See Our Work',
        'Our Portfolio': 'Our Portfolio',
        'Our Location': 'Our Location',
        'Burlington, NC - United States': 'Burlington, NC - United States',
        'Get in Touch': 'Get in Touch',
        'Phone': 'Phone',
        'Email': 'Email',
        'Follow Us': 'Follow Us',
        '© 2025 America\'s Cleaning Services LLC. All rights reserved.': '© 2025 America\'s Cleaning Services LLC. All rights reserved.',
        'Professional cleaning solutions for your home and business': 'Professional cleaning solutions for your home and business',
        'Cleaning Pro': 'Cleaning Pro',
        'Transform your space with our professional cleaning expertise. We deliver spotless results for homes and businesses, using eco-friendly products and proven techniques. Your satisfaction is our guarantee.': 'Transform your space with our professional cleaning expertise. We deliver spotless results for homes and businesses, using eco-friendly products and proven techniques. Your satisfaction is our guarantee.',
        'Learn More': 'Learn More'
    },
    es: {
        'America\'s Cleaning Services LLC': 'America\'s Cleaning Services LLC',
        'America\'s Cleaning': 'Limpieza de América',
        'Home': 'Inicio',
        'Services': 'Servicios',
        'Gallery': 'Galería',
        'Contact': 'Contacto',
        'ES': 'EN',
        'Professional Cleaning Services': 'Servicios de Limpieza Profesional',
        'Residential & Commercial': 'Residencial & Comercial',
        'Call Now': 'Llamar Ahora',
        'Our Services': 'Nuestros Servicios',
        'House Cleaning': 'Limpieza de Casas',
        'Professional residential cleaning for your home': 'Limpieza residencial profesional para su hogar',
        'Office Cleaning': 'Limpieza de Oficinas',
        'Expert commercial cleaning solutions': 'Soluciones profesionales de limpieza comercial',
        'Deep Cleaning': 'Limpieza Profunda',
        'Thorough cleaning for every corner': 'Limpieza exhaustiva para cada rincón',
        'Maintenance': 'Mantenimiento',
        'Regular maintenance plans for clean spaces': 'Planes de mantenimiento regular para espacios limpios',
        'See Our Work': 'Vea Nuestro Trabajo',
        'Our Portfolio': 'Nuestro Portafolio',
        'Our Location': 'Nuestra Ubicación',
        'Burlington, NC - United States': 'Burlington, NC - Estados Unidos',
        'Get in Touch': 'Contáctenos',
        'Phone': 'Teléfono',
        'Email': 'Correo',
        'Follow Us': 'Síguenos',
        '© 2025 America\'s Cleaning Services LLC. All rights reserved.': '© 2025 America\'s Cleaning Services LLC. Todos los derechos reservados.',
        'Professional cleaning solutions for your home and business': 'Soluciones profesionales de limpieza para su hogar y negocio',
        'Cleaning Pro': 'Limpieza Pro',
        'Transform your space with our professional cleaning expertise. We deliver spotless results for homes and businesses, using eco-friendly products and proven techniques. Your satisfaction is our guarantee.': 'Transforma tu espacio con nuestra experiencia profesional en limpieza. Entregamos resultados impecables para hogares y negocios, utilizando productos ecológicos y técnicas probadas. Tu satisfacción es nuestra garantía.',
        'Learn More': 'Saber Más'
    }
};

// Current Language
let currentLanguage = 'en';

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initializeCarousel();
    initializeGallery();
    initializeNavigation();
    initializeLanguageToggle();
    setLanguage('en');
});

// ======================
// Carousel Functionality
// ======================
function initializeCarousel() {
    const carouselImage = document.getElementById('carouselImage');
    let currentImageIndex = getRandomImageNumber();
    const usedImages = new Set();

    function getNextRandomImage() {
        // Get a random image that hasn't been shown recently
        let randomIndex;
        do {
            randomIndex = getRandomImageNumber();
        } while (usedImages.has(randomIndex) && usedImages.size < 20);
        
        // Reset the set if all images have been shown
        if (usedImages.size >= 20) {
            usedImages.clear();
        }
        
        usedImages.add(randomIndex);
        return randomIndex;
    }

    function changeImage() {
        currentImageIndex = getNextRandomImage();
        carouselImage.style.opacity = '0';
        carouselImage.style.transition = 'opacity 0.5s ease-in-out';
        
        setTimeout(() => {
            carouselImage.src = `./images/${currentImageIndex}.jpg`;
            carouselImage.style.opacity = '1';
        }, 250);
    }

    // Change image every 5 seconds
    setInterval(changeImage, 5000);

    // Fallback for missing images - create placeholder
    carouselImage.onerror = function() {
        createPlaceholderImage(this, `./images/${currentImageIndex}.jpg`);
    };
}

function getRandomImageNumber() {
    return Math.floor(Math.random() * 20) + 1; // 1-20 images
}

function createPlaceholderImage(imgElement, src) {
    const canvas = document.createElement('canvas');
    canvas.width = 1920;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    
    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#15468c');
    gradient.addColorStop(1, '#0893da');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Professional Cleaning Services', canvas.width / 2, canvas.height / 2 - 50);
    ctx.font = '32px Arial';
    ctx.fillText('America\'s Cleaning Services LLC', canvas.width / 2, canvas.height / 2 + 50);
    
    imgElement.src = canvas.toDataURL();
}

// ======================
// Gallery Functionality
// ======================
function initializeGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    
    // Create 12 gallery items with random images
    for (let i = 0; i < 12; i++) {
        const imageNumber = (i % 20) + 1;
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = `./images/${imageNumber}.jpg`;
        img.alt = `Portfolio image ${imageNumber}`;
        img.loading = 'lazy';
        
        img.onerror = function() {
            createPlaceholderGalleryImage(this, imageNumber);
        };
        
        galleryItem.appendChild(img);
        galleryGrid.appendChild(galleryItem);
    }
}

function createPlaceholderGalleryImage(imgElement, index) {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    
    // Create gradient background with color variation
    const colors = ['#15468c', '#0893da', '#5ca4e8', '#290c8c', '#e24544'];
    const color1 = colors[index % colors.length];
    const color2 = colors[(index + 1) % colors.length];
    
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add decorative elements
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.fillRect(50, 50, 200, 200);
    ctx.fillRect(350, 300, 200, 200);
    
    // Add text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Professional', canvas.width / 2, canvas.height / 2 - 40);
    ctx.fillText('Cleaning Service', canvas.width / 2, canvas.height / 2 + 40);
    ctx.font = '18px Arial';
    ctx.fillText(`Project ${index}`, canvas.width / 2, canvas.height - 60);
    
    imgElement.src = canvas.toDataURL();
}

// ======================
// Navigation Functionality
// ======================
function initializeNavigation() {
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Hamburger menu toggle
    hamburgerMenu.addEventListener('click', () => {
        hamburgerMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
        if (!event.target.closest('.navbar-container')) {
            hamburgerMenu.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ======================
// Language Toggle Functionality
// ======================
function initializeLanguageToggle() {
    const langToggle = document.getElementById('langToggle');
    
    langToggle.addEventListener('click', () => {
        currentLanguage = currentLanguage === 'en' ? 'es' : 'en';
        setLanguage(currentLanguage);
        localStorage.setItem('preferredLanguage', currentLanguage);
    });

    // Load saved language preference
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage) {
        currentLanguage = savedLanguage;
        setLanguage(currentLanguage);
    }
}

function setLanguage(lang) {
    const elements = document.querySelectorAll('[data-en]');
    
    elements.forEach(element => {
        const text = element.getAttribute(`data-${lang}`);
        if (text) {
            if (element.tagName === 'BUTTON' || element.tagName === 'A') {
                element.textContent = text;
            } else if (element.tagName === 'INPUT') {
                element.placeholder = text;
            } else {
                element.textContent = text;
            }
        }
    });

    // Update page title
    const pageTitle = document.querySelector('title');
    if (pageTitle) {
        pageTitle.textContent = translations[lang]['America\'s Cleaning Services LLC'];
    }

    // Update html lang attribute
    document.documentElement.lang = lang;
    
    currentLanguage = lang;
}

// ======================
// Smooth Scroll Enhancement
// ======================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ======================
// Performance Optimization
// ======================

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Scroll animations for service cards
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .gallery-item').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Run after gallery is populated
setTimeout(observeElements, 100);

// ======================
// Accessibility Features
// ======================

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const hamburgerMenu = document.getElementById('hamburgerMenu');
        const navMenu = document.getElementById('navMenu');
        hamburgerMenu.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Add focus trap for navigation
const navbar = document.querySelector('.navbar');
if (navbar) {
    navbar.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            const focusableElements = navbar.querySelectorAll('a, button');
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey && document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    });
}

console.log('✨ America\'s Cleaning Services website initialized successfully!');
