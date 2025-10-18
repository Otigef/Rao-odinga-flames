// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 27, 68, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 27, 68, 0.3)';
    } else {
        navbar.style.background = 'rgba(0, 27, 68, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Tribute form handling
document.addEventListener('DOMContentLoaded', () => {
    const tributeForm = document.getElementById('tributeForm');
    const tributesList = document.getElementById('tributesList');
    
    if (tributeForm) {
        tributeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(tributeForm);
            const name = formData.get('name');
            const location = formData.get('location');
            const message = formData.get('message');
            
            // Validate form
            if (!name || !message) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            // Create new tribute item
            const tributeItem = createTributeItem(name, location, message);
            
            // Add to the top of the list
            tributesList.insertBefore(tributeItem, tributesList.firstChild);
            
            // Reset form
            tributeForm.reset();
            
            // Show success message
            showNotification('Thank you for your tribute! It has been added to the memorial wall.', 'success');
            
            // Animate the new tribute
            tributeItem.style.opacity = '0';
            tributeItem.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                tributeItem.style.transition = 'all 0.5s ease';
                tributeItem.style.opacity = '1';
                tributeItem.style.transform = 'translateY(0)';
            }, 100);
        });
    }
});

// Create tribute item HTML
function createTributeItem(name, location, message) {
    const tributeItem = document.createElement('div');
    tributeItem.className = 'tribute-item';
    
    const now = new Date();
    const timeAgo = 'Just now';
    const hearts = Math.floor(Math.random() * 50) + 1; // Random heart count
    
    tributeItem.innerHTML = `
        <div class="tribute-header">
            <span class="tribute-name">${escapeHtml(name)}</span>
            <span class="tribute-location">${location ? escapeHtml(location) : ''}</span>
        </div>
        <p class="tribute-message">${escapeHtml(message)}</p>
        <div class="tribute-meta">
            <span class="tribute-date">${timeAgo}</span>
            <span class="tribute-hearts">💕 ${hearts}</span>
        </div>
    `;
    
    return tributeItem;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#bee5eb'};
        border-radius: 10px;
        padding: 1rem;
        max-width: 400px;
        z-index: 10000;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        animation: slideIn 0.3s ease;
    `;
    
    // Add notification styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .notification-close {
            background: none;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            margin-left: auto;
            opacity: 0.7;
        }
        .notification-close:hover {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Share website function
function shareWebsite() {
    const shareData = {
        title: '🕊️ Raila Amolo Odinga: The Flame That Refused to Fade',
        text: 'Join us in honoring the legacy of Raila Amolo Odinga - a global memorial to his courage, vision, and leadership.',
        url: window.location.href
    };
    
    if (navigator.share) {
        navigator.share(shareData).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            showNotification('Website link copied to clipboard!', 'success');
        }).catch(() => {
            showNotification('Please copy this link: ' + window.location.href, 'info');
        });
    }
}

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
        }
    });
}, observerOptions);

// Apply scroll animations to elements
document.addEventListener('DOMContentLoaded', () => {
    // Elements to animate on scroll
    const animatedElements = document.querySelectorAll(
        '.legacy-card, .tribute-item, .gallery-item, .story-block, .about-quote'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});

// Quote carousel (if we add more quotes later)
let currentQuote = 0;
const quotes = [
    {
        text: "Democracy is not a spectator sport. It requires the participation of all citizens.",
        author: "Raila Amolo Odinga"
    },
    {
        text: "You cannot forget the past, but you can forgive it.",
        author: "Raila Amolo Odinga"
    },
    {
        text: "The struggle for democracy is never over. Each generation must fight for it anew.",
        author: "Raila Amolo Odinga"
    }
];

function rotateQuotes() {
    const quoteElements = document.querySelectorAll('.quote-item');
    if (quoteElements.length > 0 && quotes.length > 1) {
        quoteElements.forEach(el => el.classList.remove('active'));
        
        currentQuote = (currentQuote + 1) % quotes.length;
        
        setTimeout(() => {
            const activeQuote = document.querySelector('.quote-item');
            if (activeQuote) {
                activeQuote.innerHTML = `
                    <p>"${quotes[currentQuote].text}"</p>
                    <cite>— ${quotes[currentQuote].author}</cite>
                `;
                activeQuote.classList.add('active');
            }
        }, 300);
    }
}

// Rotate quotes every 5 seconds
setInterval(rotateQuotes, 5000);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals or notifications
        const notification = document.querySelector('.notification');
        if (notification) {
            notification.remove();
        }
    }
});

// Add heart animation to tribute hearts
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('tribute-hearts') || e.target.closest('.tribute-hearts')) {
        const heartsElement = e.target.classList.contains('tribute-hearts') ? e.target : e.target.closest('.tribute-hearts');
        
        // Create floating heart animation
        const heart = document.createElement('span');
        heart.textContent = '💕';
        heart.style.cssText = `
            position: absolute;
            pointer-events: none;
            font-size: 1.5rem;
            animation: floatHeart 1s ease-out forwards;
            z-index: 1000;
        `;
        
        // Position at click location
        const rect = heartsElement.getBoundingClientRect();
        heart.style.left = rect.left + 'px';
        heart.style.top = rect.top + 'px';
        
        document.body.appendChild(heart);
        
        // Add animation styles if not already added
        if (!document.querySelector('#heartAnimation')) {
            const style = document.createElement('style');
            style.id = 'heartAnimation';
            style.textContent = `
                @keyframes floatHeart {
                    0% { transform: translateY(0) scale(1); opacity: 1; }
                    100% { transform: translateY(-50px) scale(1.5); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Remove heart after animation
        setTimeout(() => heart.remove(), 1000);
        
        // Increment heart count
        const currentCount = parseInt(heartsElement.textContent.match(/\d+/)[0]);
        heartsElement.textContent = `💕 ${currentCount + 1}`;
    }
});

// Performance optimization: Lazy load images when they're added
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Add smooth reveal animation for hero elements
document.addEventListener('DOMContentLoaded', () => {
    const heroElements = document.querySelectorAll('.hero-portrait, .hero-title, .hero-subtitle, .hero-dates, .hero-actions');
    
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            el.style.transition = 'all 0.8s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 200 * (index + 1));
    });
});

// Add typing effect for hero title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Uncomment to enable typing effect for hero title
// document.addEventListener('DOMContentLoaded', () => {
//     const heroTitle = document.querySelector('.hero-title');
//     if (heroTitle) {
//         const originalText = heroTitle.textContent;
//         setTimeout(() => typeWriter(heroTitle, originalText, 100), 1000);
//     }
// });