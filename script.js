// =======================
// ORGANIC FARMING WEBSITE
// Complete JavaScript File
// =======================

// 1. SMOOTH SCROLLING NAVIGATION
// ==============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// 2. ENHANCED CONTACT FORM HANDLER
// ================================
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const interest = formData.get('interest');
            const message = formData.get('message');
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            // Form validation
            if (!name || name.length < 2) {
                showAlert('Please enter a valid name (at least 2 characters).');
                return;
            }
            
            if (!email || !emailRegex.test(email)) {
                showAlert('Please enter a valid email address.');
                return;
            }
            
            if (!message || message.length < 10) {
                showAlert('Please enter a message with at least 10 characters.');
                return;
            }
            
            // Success animation and message
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            // Button loading state
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Simulate form submission delay
            setTimeout(() => {
                showSuccessAlert(`🌱 Thank you, ${name}!\n\nWe've received your message about "${interest}".\nWe'll contact you soon at ${email}.\n\nTogether, we're growing a sustainable future!`);
                
                // Reset form and button
                this.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }
});

// 3. DYNAMIC HEADER EFFECTS
// ==========================
let lastScrollTop = 0;
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    const scrollPosition = window.scrollY;
    const st = window.pageYOffset || document.documentElement.scrollTop;
    
    // Header background and blur effect
    if (scrollPosition > 100) {
        header.style.background = 'linear-gradient(135deg, rgba(45, 74, 34, 0.95), rgba(74, 124, 89, 0.95))';
        header.style.backdropFilter = 'blur(15px)';
        header.style.boxShadow = '0 8px 32px rgba(0,0,0,0.15)';
        header.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
    } else {
        header.style.background = 'linear-gradient(135deg, #4a7c59, #6b8e54)';
        header.style.backdropFilter = 'none';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        header.style.borderBottom = 'none';
    }
    
    // Hide/show header on scroll (optional)
    if (st > lastScrollTop && st > 200) {
        // Scrolling down
        header.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        header.style.transform = 'translateY(0)';
    }
    lastScrollTop = st <= 0 ? 0 : st;
});

// 4. ENHANCED VIDEO CARDS INTERACTION
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const videoCards = document.querySelectorAll('.video-card');
    
    const videoData = [
        {
            title: "Introduction to Organic Farming",
            duration: "15:30",
            description: "Learn the fundamental principles of organic farming, including soil health, natural pest control, and sustainable practices that benefit both farmers and the environment.",
            features: ["Soil Health Basics", "Natural Pest Control", "Crop Rotation", "Composting Methods"]
        },
        {
            title: "Success Stories from Organic Farmers",
            duration: "22:45",
            description: "Discover inspiring transformation stories from farmers who switched to organic methods and saw improvements in soil quality, crop yields, and farm profitability.",
            features: ["Real Farmer Stories", "Before & After Results", "Financial Benefits", "Community Impact"]
        },
        {
            title: "Making Organic Compost at Home",
            duration: "18:20",
            description: "Follow our step-by-step tutorial on creating nutrient-rich compost using kitchen scraps, yard waste, and proper composting techniques.",
            features: ["Step-by-Step Guide", "Materials Needed", "Troubleshooting Tips", "Timeline & Results"]
        }
    ];
    
    videoCards.forEach((card, index) => {
        const video = videoData[index];
        
        // Click handler
        card.addEventListener('click', function() {
            showVideoModal(video);
        });
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.03)';
            this.style.boxShadow = '0 20px 60px rgba(74, 124, 89, 0.25)';
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            
            const placeholder = this.querySelector('.video-placeholder');
            placeholder.style.transform = 'scale(1.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 8px 32px rgba(74, 124, 89, 0.1)';
            
            const placeholder = this.querySelector('.video-placeholder');
            placeholder.style.transform = 'scale(1)';
        });
    });
});

// 5. MOBILE MENU WITH SMOOTH ANIMATIONS
// =====================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    let menuOpen = false;
    
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', function() {
            menuOpen = !menuOpen;
            
            // Animate hamburger menu
            const spans = this.querySelectorAll('span');
            if (menuOpen) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
                
                // Show menu
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'fixed';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.height = 'calc(100vh - 80px)';
                navLinks.style.background = 'linear-gradient(135deg, rgba(74, 124, 89, 0.98), rgba(107, 142, 84, 0.98))';
                navLinks.style.backdropFilter = 'blur(20px)';
                navLinks.style.padding = '2rem 0';
                navLinks.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
                navLinks.style.justifyContent = 'center';
                navLinks.style.alignItems = 'center';
                navLinks.style.gap = '2rem';
                navLinks.style.zIndex = '999';
                navLinks.style.animation = 'slideInDown 0.3s ease-out';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
                
                // Hide menu
                navLinks.style.display = 'none';
            }
        });
        
        // Close menu when clicking on links
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuOpen = false;
                navLinks.style.display = 'none';
                const spans = mobileMenu.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
});

// 6. ADVANCED PARALLAX EFFECTS
// ============================
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const impactSection = document.querySelector('.impact-section');
    const contactSection = document.querySelector('.contact-section');
    
    if (window.innerWidth > 768) {
        // Hero parallax
        if (hero) {
            const rate = scrolled * -0.4;
            hero.style.backgroundPositionY = `${rate}px`;
        }
        
        // Impact section parallax
        if (impactSection) {
            const rect = impactSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const rate = (window.innerHeight - rect.top) * 0.1;
                impactSection.style.backgroundPositionY = `${rate}px`;
            }
        }
        
        // Contact section parallax
        if (contactSection) {
            const rect = contactSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const rate = (window.innerHeight - rect.top) * 0.2;
                contactSection.style.backgroundPositionY = `${rate}px`;
            }
        }
    }
});

// 7. INTERSECTION OBSERVER FOR ANIMATIONS
// =======================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.classList.add('animate-in');
            
            // Stagger animation for multiple elements
            const siblings = entry.target.parentElement.children;
            Array.from(siblings).forEach((sibling, index) => {
                if (sibling.classList.contains('feature-card') || sibling.classList.contains('fertilizer-item')) {
                    setTimeout(() => {
                        sibling.style.opacity = '1';
                        sibling.style.transform = 'translateY(0)';
                    }, index * 150);
                }
            });
        }
    });
}, observerOptions);

// 8. ANIMATED COUNTERS FOR STATISTICS
// ===================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        let current = 0;
        const increment = target / 60; // 60 frames for 1 second at 60fps
        const suffix = counter.textContent.includes('%') ? '%' : '';
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + suffix;
                // Add pulse effect when complete
                counter.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    counter.style.transform = 'scale(1)';
                }, 200);
            }
        };
        
        // Start animation when element is visible
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(updateCounter, Math.random() * 500); // Random delay for stagger effect
                    counterObserver.disconnect();
                }
            });
        });
        
        counterObserver.observe(counter);
    });
}

// 9. FEATURE CARDS INTERACTIONS
// =============================
document.addEventListener('DOMContentLoaded', function() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    const cardDetails = {
        'Health Benefits': {
            facts: ['No harmful pesticides', 'Higher antioxidant levels', '30% more nutrients', 'Better taste profile'],
            tip: 'Look for certified organic labels when shopping!'
        },
        'Soil Health': {
            facts: ['Improved soil structure', 'Better water retention', 'Increased microbial activity', 'Reduced erosion'],
            tip: 'Healthy soil is the foundation of sustainable farming!'
        },
        'Biodiversity': {
            facts: ['30% more species supported', 'Pollinator protection', 'Natural pest control', 'Ecosystem balance'],
            tip: 'Organic farms are havens for wildlife!'
        },
        'Sustainability': {
            facts: ['45% less energy use', '30% less water consumption', 'Reduced carbon footprint', 'Long-term viability'],
            tip: 'Sustainable farming ensures food security for future generations!'
        }
    };
    
    featureCards.forEach(card => {
        const title = card.querySelector('h3').textContent;
        
        card.addEventListener('click', function() {
            const details = cardDetails[title];
            if (details) {
                showInfoModal(title, details);
            }
        });
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.03)';
            this.style.boxShadow = '0 20px 60px rgba(74, 124, 89, 0.2)';
            this.style.borderLeftWidth = '8px';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 8px 32px rgba(74, 124, 89, 0.1)';
            this.style.borderLeftWidth = '5px';
        });
    });
});

// 10. FERTILIZER ITEMS DETAILED INFO
// ==================================
document.addEventListener('DOMContentLoaded', function() {
    const fertilizerItems = document.querySelectorAll('.fertilizer-item');
    
    const fertilizerDetails = {
        'Manure': {
            benefits: ['Rich in NPK nutrients', 'Improves soil structure', 'Slow-release nutrition', 'Adds beneficial microbes'],
            usage: 'Apply aged manure in fall or early spring, 2-4 inches deep',
            tips: 'Always use well-aged manure to avoid burning plants'
        },
        'Compost': {
            benefits: ['Balances soil pH', 'Retains moisture', 'Provides micronutrients', 'Improves soil texture'],
            usage: 'Mix 2-4 inches into soil before planting',
            tips: 'Turn compost pile regularly for faster decomposition'
        },
        'Vermicompost': {
            benefits: ['High in plant growth hormones', 'Excellent water retention', 'Disease suppression', 'Rich in beneficial bacteria'],
            usage: 'Use as top dressing or mix into potting soil',
            tips: 'Red worms are best for vermicomposting'
        },
        'Green Manure': {
            benefits: ['Fixes nitrogen naturally', 'Prevents soil erosion', 'Breaks pest cycles', 'Adds organic matter'],
            usage: 'Plant cover crops in fall, till under in spring',
            tips: 'Legumes are excellent for nitrogen fixation'
        }
    };
    
    fertilizerItems.forEach(item => {
        const title = item.querySelector('h4').textContent;
        
        item.addEventListener('click', function() {
            const details = fertilizerDetails[title];
            if (details) {
                showFertilizerModal(title, details);
            }
        });
        
        // Hover effects with rotation
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) rotateY(5deg)';
            this.style.boxShadow = '0 15px 40px rgba(74, 124, 89, 0.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateY(0deg)';
            this.style.boxShadow = '0 8px 32px rgba(74, 124, 89, 0.1)';
        });
    });
});

// 11. MODAL FUNCTIONS
// ===================
function showVideoModal(video) {
    const modal = `
        <div class="custom-modal" onclick="closeModal()">
            <div class="modal-content" onclick="event.stopPropagation()">
                <span class="modal-close" onclick="closeModal()">&times;</span>
                <h3>🎥 ${video.title}</h3>
                <p><strong>Duration:</strong> ${video.duration}</p>
                <p>${video.description}</p>
                <h4>What you'll learn:</h4>
                <ul>
                    ${video.features.map(feature => `<li>✓ ${feature}</li>`).join('')}
                </ul>
                <p><em>In a real implementation, the video would play here using YouTube, Vimeo, or self-hosted videos.</em></p>
            </div>
        </div>
    `;
    showModal(modal);
}

function showInfoModal(title, details) {
    const modal = `
        <div class="custom-modal" onclick="closeModal()">
            <div class="modal-content" onclick="event.stopPropagation()">
                <span class="modal-close" onclick="closeModal()">&times;</span>
                <h3>🌿 ${title}</h3>
                <h4>Key Facts:</h4>
                <ul>
                    ${details.facts.map(fact => `<li>✓ ${fact}</li>`).join('')}
                </ul>
                <div class="tip-box">
                    <strong>💡 Pro Tip:</strong> ${details.tip}
                </div>
            </div>
        </div>
    `;
    showModal(modal);
}

function showFertilizerModal(title, details) {
    const modal = `
        <div class="custom-modal" onclick="closeModal()">
            <div class="modal-content" onclick="event.stopPropagation()">
                <span class="modal-close" onclick="closeModal()">&times;</span>
                <h3>🌱 ${title}</h3>
                <h4>Benefits:</h4>
                <ul>
                    ${details.benefits.map(benefit => `<li>✓ ${benefit}</li>`).join('')}
                </ul>
                <h4>Usage:</h4>
                <p>${details.usage}</p>
                <div class="tip-box">
                    <strong>💡 Pro Tip:</strong> ${details.tips}
                </div>
            </div>
        </div>
    `;
    showModal(modal);
}

function showModal(modalHTML) {
    // Add modal styles if not already added
    if (!document.getElementById('modal-styles')) {
        const styles = `
            <style id="modal-styles">
                .custom-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    animation: modalFadeIn 0.3s ease-out;
                }
                .modal-content {
                    background: linear-gradient(135deg, #ffffff 0%, #f8faf6 100%);
                    padding: 2rem;
                    border-radius: 20px;
                    max-width: 500px;
                    max-height: 80vh;
                    overflow-y: auto;
                    position: relative;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                    border: 1px solid rgba(255,255,255,0.3);
                    backdrop-filter: blur(10px);
                }
                .modal-close {
                    position: absolute;
                    top: 10px;
                    right: 20px;
                    font-size: 2rem;
                    cursor: pointer;
                    color: #4a7c59;
                    transition: color 0.3s;
                }
                .modal-close:hover {
                    color: #2d4a22;
                }
                .modal-content h3 {
                    color: #4a7c59;
                    margin-bottom: 1rem;
                }
                .modal-content h4 {
                    color: #6b8e54;
                    margin: 1rem 0 0.5rem 0;
                }
                .modal-content ul {
                    margin-bottom: 1rem;
                }
                .modal-content li {
                    margin-bottom: 0.5rem;
                    color: #2d4a22;
                }
                .tip-box {
                    background: linear-gradient(135deg, #e8f5e8, #f0f8f0);
                    padding: 1rem;
                    border-radius: 10px;
                    margin-top: 1rem;
                    border-left: 4px solid #6b8e54;
                }
                @keyframes modalFadeIn {
                    from { opacity: 0; transform: scale(0.9); }
                    to { opacity: 1; transform: scale(1); }
                }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', styles);
    }
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function closeModal() {
    const modal = document.querySelector('.custom-modal');
    if (modal) {
        modal.style.animation = 'modalFadeOut 0.3s ease-out';
        setTimeout(() => modal.remove(), 300);
    }
}

// 12. ALERT FUNCTIONS
// ===================
function showAlert(message) {
    const alertBox = document.createElement('div');
    alertBox.className = 'custom-alert error';
    alertBox.innerHTML = `
        <div class="alert-content">
            <span class="alert-icon">⚠️</span>
            <span class="alert-message">${message}</span>
            <button class="alert-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add alert styles
    if (!document.getElementById('alert-styles')) {
        const styles = `
            <style id="alert-styles">
                .custom-alert {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    z-index: 10001;
                    max-width: 400px;
                    animation: slideInRight 0.3s ease-out;
                }
                .alert-content {
                    background: linear-gradient(135deg, #fff, #f8faf6);
                    padding: 1rem;
                    border-radius: 10px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    border-left: 4px solid #e74c3c;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .custom-alert.success .alert-content {
                    border-left-color: #27ae60;
                }
                .alert-close {
                    background: none;
                    border: none;
                    font-size: 1.2rem;
                    cursor: pointer;
                    color: #666;
                }
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', styles);
    }
    
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.remove(), 5000);
}

function showSuccessAlert(message) {
    const alertBox = document.createElement('div');
    alertBox.className = 'custom-alert success';
    alertBox.innerHTML = `
        <div class="alert-content">
            <span class="alert-icon">✅</span>
            <span class="alert-message">${message.replace(/\n/g, '<br>')}</span>
            <button class="alert-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.remove(), 7000);
}

// 13. KEYBOARD ACCESSIBILITY
// ==========================
document.addEventListener('keydown', function(e) {
    // ESC key closes modals
    if (e.key === 'Escape') {
        closeModal();
    }
    
    // Tab navigation highlighting
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// 14. LOADING AND INITIALIZATION
// ==============================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌱 Organic Farming Awareness Website Loaded!');
    
    // Initialize animations
    const animatedElements = document.querySelectorAll('.feature-card, .fertilizer-item, .video-card, .team-member, .stat-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        fadeInObserver.observe(el);
    });
    
    // Initialize counters
    animateCounters();
    
    // Add loading complete class
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 1000);
});

// 15. PERFORMANCE OPTIMIZATION
// ============================
let ticking = false;
function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
    }
}

function updateScrollEffects() {
    // Throttled scroll effects go here
    ticking = false;
}

// 16. IMAGE & VIDEO GALLERY
// ========================
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const videoModal = document.getElementById('videoModal');
    const videoFrame = document.getElementById('videoFrame');
    const modalClose = videoModal ? videoModal.querySelector('.close') : null;

    if (!galleryItems.length || !videoModal || !videoFrame) return;

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const type = item.dataset.type; // "image" or "video"
            const src = item.dataset.src;

            if (type === 'video') {
                videoFrame.src = src;
                videoModal.style.display = 'flex';
            } else if (type === 'image') {
                showModal(`
                    <div class="custom-modal" onclick="closeModal()">
                        <div class="modal-content" onclick="event.stopPropagation()">
                            <span class="modal-close" onclick="closeModal()">&times;</span>
                            <img src="${src}" style="width:100%; border-radius:15px;" />
                        </div>
                    </div>
                `);
            }
        });
    });
    

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            videoFrame.src = '';
            videoModal.style.display = 'none';
        });
    }

    // Close video modal on clicking outside
    videoModal.addEventListener('click', () => {
        videoFrame.src = '';
        videoModal.style.display = 'none';
    });
});


// Lazy loading for background images
const lazyBackgrounds = document.querySelectorAll('[data-bg]');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bg = entry.target;
            bg.style.backgroundImage = `url(${bg.dataset.bg})`;
            bg.removeAttribute('data-bg');
            imageObserver.unobserve(bg);
        }
    });
});

lazyBackgrounds.forEach(bg => imageObserver.observe(bg));

// Final initialization message
window.addEventListener('load', function() {
    console.log('🌿 All resources loaded! Website ready for interaction.');
    
    // Add any final animations or setup here
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.classList.add('loaded');
    }
});