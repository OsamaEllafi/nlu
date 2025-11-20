// ============================================
// Initialize AOS (Animate On Scroll)
// ============================================
AOS.init({
    duration: 1000,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// ============================================
// Global Variables
// ============================================
let currentLang = 'ar';
let currentTheme = 'light';
let currentTestimonial = 0;
let currentGalleryIndex = 0;

// ============================================
// DOM Elements
// ============================================
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const langToggle = document.getElementById('langToggle');
const themeToggle = document.getElementById('themeToggle');
const scrollTopBtn = document.getElementById('scrollTop');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const newsletterForm = document.getElementById('newsletterForm');

// Lightbox Elements
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const galleryItems = document.querySelectorAll('.gallery-item');

// Testimonials Elements
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevTestimonialBtn = document.getElementById('prevTestimonial');
const nextTestimonialBtn = document.getElementById('nextTestimonial');
const sliderDots = document.getElementById('sliderDots');

// ============================================
// Navbar Scroll Effect
// ============================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Show/Hide Scroll to Top Button
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

// ============================================
// Mobile Menu Toggle
// ============================================
mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ============================================
// Smooth Scroll & Active Link
// ============================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        
        // Update active link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Update active link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// Language Toggle
// ============================================
langToggle.addEventListener('click', () => {
    if (currentLang === 'ar') {
        currentLang = 'en';
        document.documentElement.setAttribute('lang', 'en');
        document.documentElement.setAttribute('dir', 'ltr');
        langToggle.querySelector('.lang-text').textContent = 'ع';
    } else {
        currentLang = 'ar';
        document.documentElement.setAttribute('lang', 'ar');
        document.documentElement.setAttribute('dir', 'rtl');
        langToggle.querySelector('.lang-text').textContent = 'EN';
    }
    
    // Update lightbox caption if lightbox is open
    if (lightbox.classList.contains('active')) {
        const currentItem = galleryData[currentGalleryIndex];
        const caption = currentLang === 'ar' ? currentItem.captionAr : currentItem.captionEn;
        lightboxCaption.textContent = caption;
    }
    
    // Re-initialize AOS for direction change
    AOS.refresh();
});

// ============================================
// Theme Toggle (Dark/Light Mode)
// ============================================
// Check for saved theme preference or default to 'light'
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(currentTheme);
});

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ============================================
// Gallery Lightbox
// ============================================
const galleryData = Array.from(galleryItems).map(item => ({
    src: item.querySelector('img').src,
    captionAr: item.dataset.captionAr || '',
    captionEn: item.dataset.captionEn || ''
}));

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        openLightbox(index);
    });
});

function openLightbox(index) {
    currentGalleryIndex = index;
    const currentItem = galleryData[index];
    lightboxImage.src = currentItem.src;
    lightboxImage.alt = `Gallery Image ${index + 1}`;
    
    // Display caption based on current language
    const caption = currentLang === 'ar' ? currentItem.captionAr : currentItem.captionEn;
    lightboxCaption.textContent = caption;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function updateLightboxContent() {
    const currentItem = galleryData[currentGalleryIndex];
    lightboxImage.src = currentItem.src;
    
    // Update caption based on current language
    const caption = currentLang === 'ar' ? currentItem.captionAr : currentItem.captionEn;
    lightboxCaption.textContent = caption;
}

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

lightboxPrev.addEventListener('click', () => {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryData.length) % galleryData.length;
    updateLightboxContent();
});

lightboxNext.addEventListener('click', () => {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryData.length;
    updateLightboxContent();
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowLeft') {
        if (currentLang === 'ar') {
            lightboxNext.click();
        } else {
            lightboxPrev.click();
        }
    } else if (e.key === 'ArrowRight') {
        if (currentLang === 'ar') {
            lightboxPrev.click();
        } else {
            lightboxNext.click();
        }
    }
});

// ============================================
// Testimonials Slider
// ============================================
// Create dots dynamically
testimonialCards.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => showTestimonial(index));
    sliderDots.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    // Remove active class from all cards and dots
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Add active class to current card and dot
    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
    
    currentTestimonial = index;
}

prevTestimonialBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
});

nextTestimonialBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
});

// Auto-play testimonials
let testimonialInterval = setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Pause auto-play on hover
const testimonialsSlider = document.getElementById('testimonialsSlider');
testimonialsSlider.addEventListener('mouseenter', () => {
    clearInterval(testimonialInterval);
});

testimonialsSlider.addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }, 5000);
});

// Initialize first testimonial
showTestimonial(0);

// ============================================
// Contact Form Handling
// ============================================
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission (in production, send to backend)
    console.log('Form submitted:', data);
    
    // Show success message
    contactForm.style.display = 'none';
    formSuccess.classList.add('show');
    
    // Reset form after 5 seconds
    setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'block';
        formSuccess.classList.remove('show');
    }, 5000);
});

// ============================================
// Newsletter Form Handling
// ============================================
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = newsletterForm.querySelector('input[type="email"]').value;
    
    // Simulate newsletter subscription
    console.log('Newsletter subscription:', email);
    
    // Show alert
    alert(currentLang === 'ar' 
        ? 'شكراً لاشتراكك في النشرة الإخبارية!' 
        : 'Thank you for subscribing to our newsletter!');
    
    newsletterForm.reset();
});

// ============================================
// Scroll to Top Button
// ============================================
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// Parallax Effect for Hero Background
// ============================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const scrolled = window.scrollY;
    const heroHeight = hero.offsetHeight;
    
    if (scrolled < heroHeight) {
        const heroBackground = hero.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    }
});

// ============================================
// Number Counter Animation
// ============================================
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '') + 
                                 (element.textContent.includes('%') ? '%' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (element.textContent.includes('+') ? '+' : '') + 
                                 (element.textContent.includes('%') ? '%' : '');
        }
    }, 16);
};

// Trigger counter animation when stats section is in view
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const target = parseInt(text.replace(/\D/g, ''));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ============================================
// Typing Effect for Hero Title (Optional Enhancement)
// ============================================
function typeWriter(element, text, speed = 100, callback) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    
    type();
}

// ============================================
// Form Input Animations
// ============================================
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
        if (input.value === '') {
            input.parentElement.classList.remove('focused');
        }
    });
});

// ============================================
// Lazy Loading Images (Performance Enhancement)
// ============================================
const lazyImages = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// ============================================
// Smooth Reveal Animation for Sections
// ============================================
const revealSections = document.querySelectorAll('section');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
        }
    });
}, {
    threshold: 0.15
});

revealSections.forEach(section => {
    sectionObserver.observe(section);
});

// ============================================
// Prevent Right-Click on Images (Optional)
// ============================================
// Uncomment if you want to protect images
/*
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });
});
*/

// ============================================
// Loading Animation (Optional)
// ============================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Remove any loading overlay if you add one
    const loader = document.querySelector('.loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }, 500);
    }
});

// ============================================
// Console Art (Easter Egg)
// ============================================
console.log(`
%c
    ╔═══════════════════════════════════════════════╗
    ║   جامعة النخبة الليبية                       ║
    ║   Alnukhba Libiya University                 ║
    ║                                              ║
    ║   Building Libya's Future Through            ║
    ║   Excellence in Education                    ║
    ╚═══════════════════════════════════════════════╝
`, 'color: #1e3a8a; font-size: 14px; font-weight: bold;');

console.log('%cInterested in working with us? Contact: info@alnukhba.edu.ly', 
    'color: #d4af37; font-size: 12px;');

// ============================================
// Performance Monitoring (Development Only)
// ============================================
if (window.performance) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`%cPage Load Time: ${pageLoadTime}ms`, 'color: #10b981; font-weight: bold;');
        }, 0);
    });
}

// ============================================
// Utility Functions
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Get viewport dimensions
function getViewport() {
    return {
        width: window.innerWidth || document.documentElement.clientWidth,
        height: window.innerHeight || document.documentElement.clientHeight
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ============================================
// Google Analytics (Add your tracking ID)
// ============================================
/*
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'YOUR-GA-TRACKING-ID');
*/

// ============================================
// Service Worker Registration (PWA Support)
// ============================================
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered:', registration);
            })
            .catch(error => {
                console.log('SW registration failed:', error);
            });
    });
}
*/

// ============================================
// Biography Modal (Mock)
// ============================================
const bioModal = document.getElementById('bioModal');
const bioClose = document.getElementById('bioClose');
const bioName = document.getElementById('bioName');
const bioPosition = document.getElementById('bioPosition');
const bioBio = document.getElementById('bioBio');
const bioBtns = document.querySelectorAll('.bio-btn');

// Mock biography data (bilingual)
const bioData = {
    '1': {
        nameAr: 'د. أحمد محمد الفيتوري',
        nameEn: 'Dr. Ahmed Mohamed Alfitori',
        positionAr: 'رئيس الجامعة',
        positionEn: 'University President',
        bioAr: `
            <p>الدكتور أحمد محمد الفيتوري هو رئيس جامعة النخبة الليبية، ويحمل درجة الدكتوراه في الإدارة التربوية من جامعة أكسفورد، المملكة المتحدة. يتمتع بخبرة تزيد عن 25 عامًا في مجال التعليم العالي والإدارة الأكاديمية.</p>
            <p>قاد الدكتور الفيتوري العديد من المبادرات الاستراتيجية لتطوير التعليم العالي في ليبيا، وساهم في تأسيس شراكات دولية مع جامعات مرموقة حول العالم. يؤمن بأهمية التعليم الجامعي في بناء مستقبل مشرق للأجيال القادمة.</p>
            <p>حصل على العديد من الجوائز والتكريمات الوطنية والدولية تقديرًا لإسهاماته في مجال التعليم والبحث العلمي.</p>
        `,
        bioEn: `
            <p>Dr. Ahmed Mohamed Alfitori is the President of Alnukhba Libiya University, holding a Ph.D. in Educational Management from Oxford University, United Kingdom. He has over 25 years of experience in higher education and academic administration.</p>
            <p>Dr. Alfitori has led numerous strategic initiatives to develop higher education in Libya and has contributed to establishing international partnerships with prestigious universities worldwide. He believes in the importance of university education in building a bright future for coming generations.</p>
            <p>He has received numerous national and international awards and honors in recognition of his contributions to education and scientific research.</p>
        `
    },
    '2': {
        nameAr: 'د. فاطمة سالم المبروك',
        nameEn: 'Dr. Fatima Salem Almabrouk',
        positionAr: 'نائب رئيس الجامعة للشؤون الأكاديمية',
        positionEn: 'Vice President for Academic Affairs',
        bioAr: `
            <p>الدكتورة فاطمة سالم المبروك تشغل منصب نائب رئيس الجامعة للشؤون الأكاديمية، وهي حاصلة على درجة الدكتوراه في التربية من جامعة كامبريدج. تتمتع بخبرة واسعة في تطوير المناهج الدراسية وضمان الجودة الأكاديمية.</p>
            <p>قادت الدكتورة المبروك مشاريع عديدة لتحديث البرامج الأكاديمية وتطبيق أفضل الممارسات الدولية في التعليم العالي. تؤمن بأهمية التعلم المستمر والابتكار في العملية التعليمية.</p>
            <p>نشرت العديد من الأبحاث في مجلات علمية محكمة وشاركت في مؤتمرات دولية حول التعليم العالي.</p>
        `,
        bioEn: `
            <p>Dr. Fatima Salem Almabrouk serves as Vice President for Academic Affairs. She holds a Ph.D. in Education from Cambridge University and has extensive experience in curriculum development and academic quality assurance.</p>
            <p>Dr. Almabrouk has led numerous projects to modernize academic programs and implement international best practices in higher education. She believes in the importance of continuous learning and innovation in the educational process.</p>
            <p>She has published numerous research papers in peer-reviewed journals and participated in international conferences on higher education.</p>
        `
    },
    '3': {
        nameAr: 'د. خالد عبدالله الزروق',
        nameEn: 'Dr. Khalid Abdullah Alzaroug',
        positionAr: 'عميد البحث العلمي',
        positionEn: 'Dean of Scientific Research',
        bioAr: `
            <p>الدكتور خالد عبدالله الزروق هو عميد البحث العلمي بجامعة النخبة الليبية، حاصل على درجة الدكتوراه في الفيزياء التطبيقية من معهد ماساتشوستس للتكنولوجيا (MIT). يتمتع بخبرة تزيد عن 20 عامًا في البحث العلمي والابتكار.</p>
            <p>أشرف الدكتور الزروق على العديد من المشاريع البحثية الممولة دوليًا، وساهم في نشر أكثر من 50 بحثًا علميًا في مجلات عالمية مرموقة. يركز على تطوير ثقافة البحث العلمي بين الطلاب وأعضاء هيئة التدريس.</p>
            <p>يعمل على تعزيز التعاون بين الجامعة ومراكز البحث الدولية لتبادل الخبرات والمعرفة.</p>
        `,
        bioEn: `
            <p>Dr. Khalid Abdullah Alzaroug is the Dean of Scientific Research at Alnukhba University, holding a Ph.D. in Applied Physics from the Massachusetts Institute of Technology (MIT). He has over 20 years of experience in scientific research and innovation.</p>
            <p>Dr. Alzaroug has supervised numerous internationally funded research projects and contributed to publishing over 50 research papers in prestigious international journals. He focuses on developing a research culture among students and faculty members.</p>
            <p>He works on enhancing collaboration between the university and international research centers for knowledge and expertise exchange.</p>
        `
    },
    '4': {
        nameAr: 'د. مريم يوسف الشريف',
        nameEn: 'Dr. Mariam Youssef Alsharif',
        positionAr: 'مدير الشؤون الإدارية',
        positionEn: 'Director of Administrative Affairs',
        bioAr: `
            <p>الدكتورة مريم يوسف الشريف تشغل منصب مدير الشؤون الإدارية، وهي حاصلة على درجة الدكتوراه في إدارة الأعمال من كلية لندن للأعمال. تتمتع بخبرة واسعة في الإدارة الاستراتيجية وتطوير المؤسسات.</p>
            <p>قادت الدكتورة الشريف عمليات التحول الرقمي في الجامعة وطورت أنظمة إدارية حديثة لتحسين الكفاءة التشغيلية. تؤمن بأهمية التخطيط الاستراتيجي والإدارة الفعالة في تحقيق أهداف المؤسسة.</p>
            <p>حصلت على جائزة التميز الإداري من منظمة التعليم العالي العربية تقديرًا لإنجازاتها المتميزة.</p>
        `,
        bioEn: `
            <p>Dr. Mariam Youssef Alsharif serves as Director of Administrative Affairs, holding a Ph.D. in Business Administration from London Business School. She has extensive experience in strategic management and institutional development.</p>
            <p>Dr. Alsharif has led digital transformation initiatives at the university and developed modern administrative systems to improve operational efficiency. She believes in the importance of strategic planning and effective management in achieving institutional goals.</p>
            <p>She received the Administrative Excellence Award from the Arab Higher Education Organization in recognition of her outstanding achievements.</p>
        `
    },
    '5': {
        nameAr: 'د. سامي عبدالرحمن القاضي',
        nameEn: 'Dr. Sami Abdelrahman Algadi',
        positionAr: 'عميد كلية تقنية المعلومات',
        positionEn: 'Dean of Information Technology',
        bioAr: `
            <p>الدكتور سامي عبدالرحمن القاضي هو عميد كلية تقنية المعلومات، حاصل على درجة الدكتوراه في علوم الحاسوب من جامعة ستانفورد. يتمتع بخبرة تزيد عن 18 عامًا في مجال التكنولوجيا والتعليم.</p>
            <p>قاد العديد من المشاريع المبتكرة في مجال الذكاء الاصطناعي وعلوم البيانات، ويسعى لتطوير مناهج حديثة تواكب التطورات التكنولوجية العالمية.</p>
            <p>نشر أكثر من 30 بحثًا علميًا في مجلات محكمة وحصل على جوائز عديدة في مجال الابتكار التقني.</p>
        `,
        bioEn: `
            <p>Dr. Sami Abdelrahman Algadi is the Dean of Information Technology, holding a Ph.D. in Computer Science from Stanford University. He has over 18 years of experience in technology and education.</p>
            <p>He has led numerous innovative projects in artificial intelligence and data science, striving to develop modern curricula that keep pace with global technological developments.</p>
            <p>He has published over 30 research papers in peer-reviewed journals and received numerous awards in the field of technological innovation.</p>
        `
    },
    '6': {
        nameAr: 'د. ليلى أحمد الصيد',
        nameEn: 'Dr. Laila Ahmed Alsaid',
        positionAr: 'عميدة كلية الاقتصاد',
        positionEn: 'Dean of Economics',
        bioAr: `
            <p>الدكتورة ليلى أحمد الصيد هي عميدة كلية الاقتصاد، حاصلة على درجة الدكتوراه في الاقتصاد من كلية لندن للاقتصاد. تتخصص في الاقتصاد الكلي والتنمية الاقتصادية.</p>
            <p>شاركت في العديد من المؤتمرات الدولية وقدمت استشارات لمنظمات دولية حول السياسات الاقتصادية. تؤمن بدور التعليم الاقتصادي في بناء مستقبل مستدام.</p>
            <p>حاصلة على جائزة التميز البحثي من الجمعية الاقتصادية العربية.</p>
        `,
        bioEn: `
            <p>Dr. Laila Ahmed Alsaid is the Dean of Economics, holding a Ph.D. in Economics from the London School of Economics. She specializes in macroeconomics and economic development.</p>
            <p>She has participated in numerous international conferences and provided consultations to international organizations on economic policies. She believes in the role of economic education in building a sustainable future.</p>
            <p>She received the Research Excellence Award from the Arab Economic Society.</p>
        `
    },
    '7': {
        nameAr: 'د. عمر حسن الترهوني',
        nameEn: 'Dr. Omar Hassan Altarhouni',
        positionAr: 'عميد كلية القانون',
        positionEn: 'Dean of Law',
        bioAr: `
            <p>الدكتور عمر حسن الترهوني هو عميد كلية القانون، حاصل على درجة الدكتوراه في القانون الدولي من جامعة السوربون. يتمتع بخبرة واسعة في القانون الدستوري وحقوق الإنسان.</p>
            <p>عمل كمستشار قانوني للعديد من المؤسسات الحكومية والدولية، وشارك في صياغة عدد من التشريعات المهمة. يركز على تطوير التعليم القانوني وربطه بالواقع العملي.</p>
            <p>حصل على وسام التميز القانوني من نقابة المحامين الليبية.</p>
        `,
        bioEn: `
            <p>Dr. Omar Hassan Altarhouni is the Dean of Law, holding a Ph.D. in International Law from Sorbonne University. He has extensive experience in constitutional law and human rights.</p>
            <p>He has worked as a legal advisor to numerous governmental and international institutions and participated in drafting several important legislations. He focuses on developing legal education and connecting it to practical reality.</p>
            <p>He received the Legal Excellence Medal from the Libyan Bar Association.</p>
        `
    },
    '8': {
        nameAr: 'أ. نادية محمود الشريف',
        nameEn: 'Ms. Nadia Mahmoud Alsharif',
        positionAr: 'مدير شؤون الطلاب',
        positionEn: 'Director of Student Affairs',
        bioAr: `
            <p>الأستاذة نادية محمود الشريف تشغل منصب مدير شؤون الطلاب، وهي حاصلة على ماجستير في الإدارة التربوية. تتمتع بخبرة تزيد عن 15 عامًا في مجال خدمات الطلاب.</p>
            <p>تعمل على تطوير برامج دعم الطلاب وتحسين تجربتهم الجامعية، وتشرف على الأنشطة الطلابية والخدمات الإرشادية. تؤمن بأهمية الحياة الجامعية المتوازنة.</p>
        `,
        bioEn: `
            <p>Ms. Nadia Mahmoud Alsharif serves as Director of Student Affairs, holding a Master's degree in Educational Administration. She has over 15 years of experience in student services.</p>
            <p>She works on developing student support programs and improving their university experience, overseeing student activities and counseling services. She believes in the importance of a balanced university life.</p>
        `
    },
    '9': {
        nameAr: 'أ. طارق علي الكيلاني',
        nameEn: 'Mr. Tarek Ali Alkilani',
        positionAr: 'مدير الموارد البشرية',
        positionEn: 'Director of Human Resources',
        bioAr: `
            <p>الأستاذ طارق علي الكيلاني هو مدير الموارد البشرية، حاصل على ماجستير في إدارة الموارد البشرية. يتمتع بخبرة واسعة في تطوير السياسات الإدارية.</p>
            <p>يشرف على جميع عمليات التوظيف والتطوير المهني لأعضاء هيئة التدريس والموظفين، ويعمل على خلق بيئة عمل محفزة ومنتجة.</p>
        `,
        bioEn: `
            <p>Mr. Tarek Ali Alkilani is the Director of Human Resources, holding a Master's degree in Human Resource Management. He has extensive experience in developing administrative policies.</p>
            <p>He oversees all recruitment and professional development processes for faculty and staff, working to create a motivating and productive work environment.</p>
        `
    },
    '10': {
        nameAr: 'أ. هدى خليفة الزوي',
        nameEn: 'Ms. Huda Khalifa Alzawi',
        positionAr: 'مدير الشؤون المالية',
        positionEn: 'Director of Financial Affairs',
        bioAr: `
            <p>الأستاذة هدى خليفة الزوي تشغل منصب مدير الشؤون المالية، وهي حاصلة على ماجستير في المحاسبة والإدارة المالية. تتمتع بخبرة تزيد عن 20 عامًا في الإدارة المالية.</p>
            <p>تشرف على جميع العمليات المالية والميزانية، وتعمل على تحسين الكفاءة المالية وضمان الشفافية في جميع المعاملات المالية.</p>
        `,
        bioEn: `
            <p>Ms. Huda Khalifa Alzawi serves as Director of Financial Affairs, holding a Master's degree in Accounting and Financial Management. She has over 20 years of experience in financial management.</p>
            <p>She oversees all financial operations and budgeting, working to improve financial efficiency and ensure transparency in all financial transactions.</p>
        `
    },
    '11': {
        nameAr: 'أ. محمد سعيد الهوني',
        nameEn: 'Mr. Mohamed Said Alhuni',
        positionAr: 'مدير تقنية المعلومات',
        positionEn: 'IT Director',
        bioAr: `
            <p>الأستاذ محمد سعيد الهوني هو مدير تقنية المعلومات، حاصل على ماجستير في هندسة البرمجيات. يتمتع بخبرة واسعة في إدارة البنية التحتية التقنية.</p>
            <p>يشرف على جميع الأنظمة التقنية في الجامعة ويقود مشاريع التحول الرقمي. يعمل على ضمان أمن المعلومات وتطوير الخدمات الرقمية للطلاب والموظفين.</p>
        `,
        bioEn: `
            <p>Mr. Mohamed Said Alhuni is the IT Director, holding a Master's degree in Software Engineering. He has extensive experience in managing technical infrastructure.</p>
            <p>He oversees all technical systems at the university and leads digital transformation projects. He works to ensure information security and develop digital services for students and staff.</p>
        `
    }
};

// Open biography modal
bioBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const leaderId = btn.dataset.leader;
        const leader = bioData[leaderId];
        
        if (leader) {
            const isArabic = document.documentElement.lang === 'ar';
            
            bioName.textContent = isArabic ? leader.nameAr : leader.nameEn;
            bioPosition.textContent = isArabic ? leader.positionAr : leader.positionEn;
            bioBio.innerHTML = isArabic ? leader.bioAr : leader.bioEn;
            
            bioModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close biography modal
bioClose.addEventListener('click', () => {
    bioModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Close modal on outside click
bioModal.addEventListener('click', (e) => {
    if (e.target === bioModal) {
        bioModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bioModal.classList.contains('active')) {
        bioModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Update modal content on language change
const originalLangToggleClick = langToggle.onclick;
langToggle.addEventListener('click', () => {
    if (bioModal.classList.contains('active')) {
        // Find which leader is currently shown
        const currentName = bioName.textContent;
        let currentLeaderId = null;
        
        for (const [id, leader] of Object.entries(bioData)) {
            if (leader.nameAr === currentName || leader.nameEn === currentName) {
                currentLeaderId = id;
                break;
            }
        }
        
        if (currentLeaderId) {
            const leader = bioData[currentLeaderId];
            const isArabic = document.documentElement.lang === 'en'; // Will switch to this after toggle
            
            setTimeout(() => {
                bioName.textContent = isArabic ? leader.nameAr : leader.nameEn;
                bioPosition.textContent = isArabic ? leader.positionAr : leader.positionEn;
                bioBio.innerHTML = isArabic ? leader.bioAr : leader.bioEn;
            }, 50);
        }
    }
});

