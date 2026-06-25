// ========== GALLERY DATA (60 IMAGES - 15 PER CATEGORY) ==========
const galleryData = [
    {
        id: 1,
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1000&h=750&fit=crop&q=85',
        title: 'Mountain Majesty',
        category: 'nature',
        featured: true
    },
    {
        id: 2,
        src: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1000&h=750&fit=crop&q=85',
        title: 'Emerald Waterfall',
        category: 'nature'
    },
    {
        id: 3,
        src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&h=750&fit=crop&q=85',
        title: 'Tropical Paradise',
        category: 'nature',
        featured: true
    },
    {
        id: 4,
        src: 'https://images.unsplash.com/photo-1444080748397-f442aa95c3e5?w=1000&h=750&fit=crop&q=85',
        title: 'Starry Night',
        category: 'nature'
    },
    {
        id: 5,
        src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000&h=750&fit=crop&q=85',
        title: 'Misty Forest',
        category: 'nature'
    },
    {
        id: 6,
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1000&h=900&fit=crop&q=85',
        title: 'Alpine Heights',
        category: 'nature'
    },
    {
        id: 7,
        src: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1000&h=750&fit=crop&q=85',
        title: 'Ocean Serenity',
        category: 'nature'
    },
    {
        id: 8,
        src: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=1000&h=750&fit=crop&q=85',
        title: 'Desert Dreams',
        category: 'nature'
    },
    {
        id: 9,
        src: 'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=1000&h=850',
        title: 'Sunset Valley',
        category: 'nature'
    },
    {
        id: 10,
        src: 'https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=1000&h=750',
        title: 'Snowy Peaks',
        category: 'nature'
    },
    {
        id: 11,
        src: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=1000&h=750',
        title: 'Golden Hour',
        category: 'nature'
    },
    {
        id: 12,
        src: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=1000&h=750&fit=crop&q=85',
        title: 'Forest Mist',
        category: 'nature'
    },
    {
        id: 13,
        src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000&h=750&fit=crop&q=85',
        title: 'Crystal Lake',
        category: 'nature'
    },
    {
        id: 14,
        src: 'https://images.pexels.com/photos/1535139/pexels-photo-1535139.jpeg?auto=compress&cs=tinysrgb&w=1000&h=750',
        title: 'Coastal Beauty',
        category: 'nature'
    },
    {
        id: 15,
        src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1000&h=750&fit=crop&q=85',
        title: 'Foggy Mountains',
        category: 'nature'
    },
    {
        id: 16,
        src: 'https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=1000&h=750&fit=crop&q=85',
        title: 'Deep Woods',
        category: 'nature'
    },
    {
        id: 17,
        src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1000&h=750&fit=crop&q=85',
        title: 'Mountain Lake',
        category: 'nature'
    },
    {
        id: 18,
        src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1000&h=750&fit=crop&q=85',
        title: 'Green Valley',
        category: 'nature'
    },
    {
        id: 19,
        src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1000&h=750&fit=crop&q=85',
        title: 'Aerial Nature',
        category: 'nature'
    },
    {
        id: 20,
        src: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=1000&h=750&fit=crop&q=85',
        title: 'Midnight Drive',
        category: 'cars'
    },
    {
        id: 21,
        src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000&h=750&fit=crop&q=85',
        title: 'Speed Demon',
        category: 'cars',
        featured: true
    },
    {
        id: 22,
        src: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1000&h=750&fit=crop&q=85',
        title: 'Classic Beauty',
        category: 'cars'
    },
    {
        id: 23,
        src: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000&h=750&fit=crop&q=85',
        title: 'Supercar Red',
        category: 'cars'
    },
    {
        id: 24,
        src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1000&h=750&fit=crop&q=85',
        title: 'Electric Future',
        category: 'cars'
    },
    {
        id: 25,
        src: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=1000&h=900&fit=crop&q=85',
        title: 'Luxury Ride',
        category: 'cars'
    },
    {
        id: 26,
        src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1000&h=750&fit=crop&q=85',
        title: 'Night Cruiser',
        category: 'cars'
    },
    {
        id: 27,
        src: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=1000&h=750&fit=crop&q=85',
        title: 'Modern Sedan',
        category: 'cars'
    },
    {
        id: 28,
        src: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=1000&h=750&fit=crop&q=85',
        title: 'Racing Spirit',
        category: 'cars'
    },
    {
        id: 29,
        src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1000&h=750&fit=crop&q=85',
        title: 'Street Legend',
        category: 'cars'
    },
    {
        id: 30,
        src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000&h=750&fit=crop&q=85',
        title: 'Night Drive',
        category: 'cars'
    },
    {
        id: 31,
        src: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1000&h=750&fit=crop&q=85',
        title: 'Muscle Car',
        category: 'cars'
    },
    {
        id: 32,
        src: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1000&h=750&fit=crop&q=85',
        title: 'Supercar Orange',
        category: 'cars'
    },
    {
        id: 33,
        src: 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?w=1000&h=750&fit=crop&q=85',
        title: 'BMW Beauty',
        category: 'cars'
    },
    {
        id: 34,
        src: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1000&h=750&fit=crop&q=85',
        title: 'Speed Lines',
        category: 'cars'
    },
    {
        id: 35,
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&h=750&fit=crop&q=85',
        title: 'Circuit Dreams',
        category: 'technology'
    },
    {
        id: 36,
        src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000&h=750&fit=crop&q=85',
        title: 'Code Matrix',
        category: 'technology',
        featured: true
    },
    {
        id: 37,
        src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1000&h=750&fit=crop&q=85',
        title: 'Cyber Security',
        category: 'technology'
    },
    {
        id: 38,
        src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000&h=750&fit=crop&q=85',
        title: 'Digital Globe',
        category: 'technology'
    },
    {
        id: 39,
        src: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1000&h=750&fit=crop&q=85',
        title: 'Tech Workspace',
        category: 'technology'
    },
    {
        id: 40,
        src: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1000&h=750&fit=crop&q=85',
        title: 'AI Innovation',
        category: 'technology'
    },
    {
        id: 41,
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&h=750&fit=crop&q=85',
        title: 'Data Science',
        category: 'technology'
    },
    {
        id: 42,
        src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000&h=750&fit=crop&q=85',
        title: 'Cloud Computing',
        category: 'technology'
    },
    {
        id: 43,
        src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1000&h=750&fit=crop&q=85',
        title: 'Server Tech',
        category: 'technology'
    },
    {
        id: 44,
        src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&h=750&fit=crop&q=85',
        title: 'Future Tech',
        category: 'technology'
    },
    {
        id: 45,
        src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&h=750&fit=crop&q=85',
        title: 'Chip Architecture',
        category: 'technology'
    },
    {
        id: 46,
        src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&h=750&fit=crop&q=85',
        title: 'Digital World',
        category: 'technology'
    },
    {
        id: 47,
        src: 'https://images.unsplash.com/photo-1597733336794-12d05021d510?w=1000&h=750&fit=crop&q=85',
        title: 'Hacker Screen',
        category: 'technology'
    },
    {
        id: 48,
        src: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1000&h=750&fit=crop&q=85',
        title: 'Team Coding',
        category: 'technology'
    },
    {
        id: 49,
        src: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=1000&h=750&fit=crop&q=85',
        title: 'VR Experience',
        category: 'technology'
    },
    {
        id: 50,
        src: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=1000&h=750&fit=crop&q=85',
        title: 'Wild Fox',
        category: 'animals'
    },
    {
        id: 51,
        src: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1000&h=750&fit=crop&q=85',
        title: 'Sea Turtle',
        category: 'animals',
        featured: true
    },
    {
        id: 52,
        src: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=1000&h=750&fit=crop&q=85',
        title: 'Cute Hamster',
        category: 'animals'
    },
    {
        id: 53,
        src: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=1000&h=750&fit=crop&q=85',
        title: 'Majestic Lion',
        category: 'animals'
    },
    {
        id: 54,
        src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1000&h=750&fit=crop&q=85',
        title: 'Neon Jellyfish',
        category: 'animals'
    },
    {
        id: 55,
        src: 'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=1000&h=750&fit=crop&q=85',
        title: 'Peacock Glory',
        category: 'animals'
    },
    {
        id: 56,
        src: 'https://images.unsplash.com/photo-1551009175-8a68da93d5f9?w=1000&h=750&fit=crop&q=85',
        title: 'Eagle Vision',
        category: 'animals'
    },
    {
        id: 57,
        src: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1000&h=750&fit=crop&q=85',
        title: 'Panda Spirit',
        category: 'animals'
    },
    {
        id: 58,
        src: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1000&h=750&fit=crop&q=85',
        title: 'Wolf Dreams',
        category: 'animals'
    },
    {
        id: 59,
        src: 'https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=1000&h=750&fit=crop&q=85',
        title: 'Tiger Stripes',
        category: 'animals'
    },
    {
        id: 60,
        src: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=1000&h=750&fit=crop&q=85',
        title: 'Majestic Lion',
        category: 'animals'
    },
    {
        id: 61,
        src: 'https://images.unsplash.com/photo-1555169062-013468b47731?w=1000&h=750&fit=crop&q=85',
        title: 'Colorful Parrot',
        category: 'animals'
    },
    {
        id: 62,
        src: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=1000&h=750&fit=crop&q=85',
        title: 'Cute Puppy',
        category: 'animals'
    },
    {
        id: 63,
        src: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=1000&h=750&fit=crop&q=85',
        title: 'Curious Cat',
        category: 'animals'
    },
    {
        id: 64,
        src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1000&h=750&fit=crop&q=85',
        title: 'Running Dog',
        category: 'animals'
    }
];

// ========== DOM ELEMENTS ==========
const galleryGrid = document.getElementById('galleryGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxThumbnails = document.getElementById('lightboxThumbnails');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const imageLoader = document.getElementById('imageLoader');
const header = document.getElementById('header');
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const toast = document.getElementById('toast');

// ========== STATE ==========
let currentImageIndex = 0;
let filteredImages = [...galleryData];
let currentFilter = 'all';
let isLightboxOpen = false;

// ========== CUSTOM CURSOR ==========
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
    
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: 'forwards' });
});

// ========== PARTICLES ==========
function initParticles() {
    const canvas = document.getElementById('particlesCanvas');
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const particleCount = 50;
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resize();
    window.addEventListener('resize', resize);
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 245, 255, ${this.opacity})`;
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Draw connections
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(0, 245, 255, ${0.1 * (1 - distance / 150)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ========== RENDER GALLERY ==========
function renderGallery(images) {
    galleryGrid.innerHTML = '';
    
    images.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.dataset.category = image.category;
        item.dataset.index = index;
        
        item.innerHTML = `
            <img src="${image.src}" alt="${image.title}" loading="lazy">
            <span class="gallery-category-tag">${image.category}</span>
            <div class="gallery-overlay">
                <div class="gallery-view-btn">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="M21 21l-4.35-4.35"/>
                        <path d="M11 8v6M8 11h6"/>
                    </svg>
                </div>
                <h3>${image.title}</h3>
                <p>${image.category.charAt(0).toUpperCase() + image.category.slice(1)}</p>
            </div>
        `;
        
        item.addEventListener('click', () => openLightbox(index));
        
        // 3D Tilt Effect
        item.addEventListener('mousemove', (e) => handleTilt(e, item));
        item.addEventListener('mouseleave', () => resetTilt(item));
        
        galleryGrid.appendChild(item);
    });
    
    // Staggered animation
    const items = galleryGrid.querySelectorAll('.gallery-item');
    items.forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(40px)';
        setTimeout(() => {
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, i * 80);
    });
}

// ========== 3D TILT EFFECT ==========
function handleTilt(e, element) {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
}

function resetTilt(element) {
    element.style.transform = '';
}

// ========== FILTER FUNCTIONALITY ==========
function filterGallery(category) {
    currentFilter = category;
    
    // Update active button
    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });
    
    // Filter images
    if (category === 'all') {
        filteredImages = [...galleryData];
    } else {
        filteredImages = galleryData.filter(img => img.category === category);
    }
    
    // Animate out
    const items = galleryGrid.querySelectorAll('.gallery-item');
    items.forEach((item, i) => {
        setTimeout(() => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px) scale(0.95)';
        }, i * 30);
    });
    
    // Re-render after animation
    setTimeout(() => {
        renderGallery(filteredImages);
    }, items.length * 30 + 300);
}

// ========== LIGHTBOX ==========
function openLightbox(index) {
    currentImageIndex = index;
    isLightboxOpen = true;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderThumbnails();
}

function closeLightbox() {
    isLightboxOpen = false;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxContent() {
    const image = filteredImages[currentImageIndex];
    
    // Show loader
    imageLoader.classList.remove('hidden');
    
    // Preload image
    const img = new Image();
    img.onload = () => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.title;
        imageLoader.classList.add('hidden');
    };
    img.src = image.src;
    
    lightboxTitle.textContent = image.title;
    lightboxCategory.textContent = image.category;
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${filteredImages.length}`;
    
    updateActiveThumbnail();
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    updateLightboxContent();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightboxContent();
}

// ========== THUMBNAILS ==========
function renderThumbnails() {
    lightboxThumbnails.innerHTML = '';
    
    filteredImages.forEach((image, index) => {
        const thumb = document.createElement('div');
        thumb.className = 'thumb-item';
        thumb.dataset.index = index;
        thumb.innerHTML = `<img src="${image.src}" alt="${image.title}">`;
        thumb.addEventListener('click', () => {
            currentImageIndex = index;
            updateLightboxContent();
        });
        lightboxThumbnails.appendChild(thumb);
    });
    
    updateActiveThumbnail();
}

function updateActiveThumbnail() {
    const thumbs = lightboxThumbnails.querySelectorAll('.thumb-item');
    thumbs.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === currentImageIndex);
    });
    
    // Scroll active thumbnail into view
    const activeThumb = thumbs[currentImageIndex];
    if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
}

// ========== STATS COUNTER ==========
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const counter = setInterval(() => {
            current += step;
            if (current >= target) {
                stat.textContent = target + (target === 100 ? '%' : '+');
                clearInterval(counter);
            } else {
                stat.textContent = Math.floor(current) + (target === 100 ? '%' : '');
            }
        }, 16);
    });
}

// ========== SCROLL EFFECTS ==========
function initScrollEffects() {
    // Header scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Trigger stats animation
                if (entry.target.classList.contains('stats-bar')) {
                    animateStats();
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.section-header, .about-grid, .stat-card, .cta-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
    
    observer.observe(document.querySelector('.stats-bar'));
}

// ========== TOAST ==========
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========== EVENT LISTENERS ==========
function initEventListeners() {
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterGallery(btn.dataset.filter);
        });
    });
    
    // Lightbox controls
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        nextImage();
    });
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        prevImage();
    });
    
    // Close on backdrop click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-backdrop')) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!isLightboxOpen) return;
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowRight':
                nextImage();
                break;
            case 'ArrowLeft':
                prevImage();
                break;
        }
    });
    
    // Mobile menu
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu on link click
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Footer filter links
    document.querySelectorAll('.footer-links a[data-filter]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.dataset.filter;
            filterGallery(filter);
            document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Newsletter form
    document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thanks for subscribing! 🎉');
        e.target.reset();
    });
    
    // Touch swipe for lightbox
    let touchStartX = 0;
    let touchEndX = 0;
    
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextImage();
            } else {
                prevImage();
            }
        }
    }
}

// ========== INITIALIZATION ==========
function init() {
    initParticles();
    renderGallery(galleryData);
    initEventListeners();
    initScrollEffects();
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}